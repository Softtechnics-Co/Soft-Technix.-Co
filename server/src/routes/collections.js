// Generic, rules-protected document API (Firestore ki jagah).
//   GET    /api/db/:coll                    list   (?where=[..]&orderBy=[..]&limit=n)
//   POST   /api/db/:coll                    create {data}
//   GET    /api/db/:coll/:id                get
//   PUT    /api/db/:coll/:id                set    {data, merge}
//   PATCH  /api/db/:coll/:id                update {data}
//   DELETE /api/db/:coll/:id                delete
//   ...same, for subcollections: /api/db/chats/:id/messages , /api/db/clientProjects/:id/files
const express = require("express");
const rateLimit = require("express-rate-limit");
const db = require("../db");
const { rules, subcollections } = require("../access");
const mail = require("../services/mail");

const router = express.Router();

const ID_RE = /^[A-Za-z0-9_.\-]{1,200}$/;
const FIELD_RE = /^[A-Za-z0-9_]{1,60}$/;
const WHERE_OPS = ["==", "!=", "<", "<=", ">", ">=", "in"];

const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });
const isAdmin = (req) => req.user?.role === "admin";

// ---------- helpers ----------
function parse(req) {
  const segs = req.path.split("/").filter(Boolean);
  if (!segs.length || segs.length > 4) return null;
  let decoded;
  try {
    decoded = segs.map(decodeURIComponent);
  } catch {
    return null;
  }
  const [c, id, sub, subId] = decoded;
  if (!Object.prototype.hasOwnProperty.call(rules, c) || c.includes("/")) return null;
  const isSub = decoded.length >= 3;
  if (isSub && !(subcollections[c] || []).includes(sub)) return null;
  for (const s of [id, subId]) if (s !== undefined && !ID_RE.test(s)) return null;
  return {
    coll: isSub ? `${c}__${sub}` : c,
    ruleKey: isSub ? `${c}/${sub}` : c,
    parentColl: c,
    parentId: isSub ? id : null,
    id: decoded.length === 2 ? id : decoded.length === 4 ? subId : null,
    isDoc: decoded.length % 2 === 0,
  };
}

const isPrim = (v) => v === null || ["string", "number", "boolean"].includes(typeof v);

function parseQuery(q) {
  let where = [];
  let orderBy = [];
  try {
    if (q.where) where = JSON.parse(q.where);
    if (q.orderBy) orderBy = JSON.parse(q.orderBy);
  } catch {
    throw new Error("Bad query JSON");
  }
  if (!Array.isArray(where) || where.length > 5) throw new Error("Bad where");
  for (const w of where) {
    if (!w || !FIELD_RE.test(w.field) || !WHERE_OPS.includes(w.op)) throw new Error("Bad where");
    const okVal = w.op === "in" ? Array.isArray(w.value) && w.value.every(isPrim) : isPrim(w.value);
    if (!okVal) throw new Error("Bad where value");
  }
  if (!Array.isArray(orderBy) || orderBy.length > 2) throw new Error("Bad orderBy");
  for (const o of orderBy) {
    if (!o || !FIELD_RE.test(o.field)) throw new Error("Bad orderBy");
    o.dir = o.dir === "desc" ? "desc" : "asc";
  }
  const limit = Math.min(Number(q.limit) || 500, 500);
  return { where, orderBy, limit };
}

const nowIso = () => new Date().toISOString();
const DATE_KEYS = new Set(["createdAt", "updatedAt"]);

// Data ko saaf karta hai: $operators / dotted keys block, serverTimestamp resolve,
// numeric createdAt/updatedAt -> ISO string (taake sorting hamesha consistent rahe).
function sanitize(value, admin, depth = 0, key = "") {
  if (depth > 6) throw new Error("Data too deep");
  if (value && typeof value === "object" && value.__sv === "timestamp") return nowIso();
  if (Array.isArray(value)) {
    if (value.length > 500) throw new Error("Array too long");
    return value.map((v) => sanitize(v, admin, depth + 1));
  }
  if (value && typeof value === "object") {
    const out = {};
    const keys = Object.keys(value);
    if (keys.length > 80) throw new Error("Too many fields");
    for (const k of keys) {
      if (k.startsWith("$") || k.includes(".") || k === "__proto__" || k === "_id" || k === "_parent") continue;
      out[k] = sanitize(value[k], admin, depth + 1, k);
    }
    return out;
  }
  if (typeof value === "string") {
    if (value.length > (admin ? 500000 : 5000)) throw new Error(`Field "${key}" too long`);
    return value;
  }
  if (typeof value === "number" && DATE_KEYS.has(key)) return new Date(value).toISOString();
  return value;
}

const out = (doc) => {
  if (!doc) return null;
  const { _id, _parent, ...data } = doc;
  return { id: _id, data };
};

// ---------- rate limits for public writes ----------
const mk = (windowMs, max) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => req.user?.role === "admin",
    message: { error: "Too many requests, please try again later." },
  });
const HOUR = 60 * 60 * 1000;
const limiters = {
  contacts: mk(HOUR, 10),
  quoteRequests: mk(HOUR, 10),
  newsletterSubscribers: mk(HOUR, 10),
  testimonials: mk(HOUR, 10),
  clientProfiles: mk(HOUR, 60),
  chats: mk(10 * 60 * 1000, 200),
  chats__messages: mk(10 * 60 * 1000, 150),
};

router.use((req, res, next) => {
  if (req.method === "GET") return next();
  const p = parse(req);
  const lim = p && limiters[p.coll];
  return lim ? lim(req, res, next) : next();
});

// ---------- one handler for everything ----------
router.all("*", async (req, res) => {
  try {
    const p = parse(req);
    if (!p) return bad(res, "Unknown path", 404);
    const rule = rules[p.ruleKey];
    const base = { user: req.user };

    // Parent document (subcollections ke rules/notifications ke liye)
    let parent = null;
    if (p.parentId) {
      parent = await db.get(p.parentColl, p.parentId);
      if (!parent && p.parentColl === "clientProjects") return bad(res, "Project not found", 404);
    }
    const ctx = (extra) => ({ ...base, id: p.id, parent, ...extra });

    // ----- LIST -----
    if (req.method === "GET" && !p.isDoc) {
      if (!rule.list(ctx({}))) return bad(res, "Not allowed", req.user ? 403 : 401);
      let q;
      try {
        q = parseQuery(req.query);
      } catch (e) {
        return bad(res, e.message);
      }
      if (p.parentId) q.where.push({ field: "_parent", op: "==", value: p.parentId });
      const admin = isAdmin(req);
      if (p.coll === "clientProjects" && !admin) {
        // client ko sirf apne projects (case-insensitive) — DB filter hata kar JS mein check
        q.where = q.where.filter((w) => w.field !== "clientEmail");
      }
      let docs = await db.list(p.coll, q);
      if (p.coll === "clientProjects" && !admin) {
        docs = docs.filter((d) => String(d.clientEmail || "").toLowerCase() === req.user.email);
      }
      if (p.coll === "testimonials" && !admin) docs = docs.filter((d) => d.approved !== false);
      return res.json({ docs: docs.map(out) });
    }

    // ----- GET doc -----
    if (req.method === "GET" && p.isDoc) {
      const existing = await db.get(p.coll, p.id);
      if (!existing) return res.status(404).json({ error: "Not found" });
      if (!rule.get(ctx({ existing }))) return bad(res, "Not allowed", req.user ? 403 : 401);
      return res.json(out(existing));
    }

    // ----- writes -----
    const admin = isAdmin(req);

    if (req.method === "POST" && !p.isDoc) {
      let data = (req.body && req.body.data) || {};
      if (!admin && data.company_website) return res.json({ id: "ok" }); // honeypot: bot ko fake success
      try {
        data = sanitize(data, admin);
      } catch (e) {
        return bad(res, e.message);
      }
      if (!admin && ["contacts", "quoteRequests", "newsletterSubscribers", "testimonials", "chats__messages"].includes(p.coll)) {
        data.createdAt = nowIso(); // client ke bheje time par bharosa nahi
      }
      if (p.coll === "chats__messages" && !admin) data.sender = "visitor"; // admin ban kar message nahi bhej sakte
      if (!rule.create(ctx({ data }))) return bad(res, "Not allowed", req.user ? 403 : 401);
      if (p.parentId) data._parent = p.parentId;
      const id = await db.create(p.coll, null, data);
      mail.onCreated(p.coll, data, parent); // background mein
      return res.status(201).json({ id });
    }

    if (req.method === "PUT" && p.isDoc) {
      let data = (req.body && req.body.data) || {};
      const merge = !!(req.body && req.body.merge);
      try {
        data = sanitize(data, admin);
      } catch (e) {
        return bad(res, e.message);
      }
      const existing = await db.get(p.coll, p.id);
      const action = existing ? "update" : "create";
      if (!rule[action](ctx({ data, existing }))) return bad(res, "Not allowed", req.user ? 403 : 401);
      if (p.parentId) data._parent = p.parentId;
      await db.set(p.coll, p.id, data, merge);
      return res.json({ ok: true });
    }

    if (req.method === "PATCH" && p.isDoc) {
      let data = (req.body && req.body.data) || {};
      try {
        data = sanitize(data, admin);
      } catch (e) {
        return bad(res, e.message);
      }
      const existing = await db.get(p.coll, p.id);
      if (!existing) return res.status(404).json({ error: "Not found" });
      if (!rule.update(ctx({ data, existing }))) return bad(res, "Not allowed", req.user ? 403 : 401);
      await db.update(p.coll, p.id, data);
      return res.json({ ok: true });
    }

    if (req.method === "DELETE" && p.isDoc) {
      const existing = await db.get(p.coll, p.id);
      if (!rule.delete(ctx({ existing }))) return bad(res, "Not allowed", req.user ? 403 : 401);
      if (p.coll === "clientProjects") {
        // project ke saath uski files ka metadata bhi hata do
        const files = await db.list("clientProjects__files", { where: [{ field: "_parent", op: "==", value: p.id }] });
        for (const f of files) await db.remove("clientProjects__files", f._id);
      }
      await db.remove(p.coll, p.id);
      return res.json({ ok: true });
    }

    return bad(res, "Method not allowed", 405);
  } catch (err) {
    console.error("[db]", err);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
