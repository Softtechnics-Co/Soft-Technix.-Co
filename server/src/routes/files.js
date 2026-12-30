// Client project files (Firebase Storage ki jagah) — server ki disk par save.
const express = require("express");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const db = require("../db");
const config = require("../config");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const ROOT = path.resolve(config.uploadDir);
fs.mkdirSync(ROOT, { recursive: true });

const ALLOWED_EXT = new Set([
  ".pdf", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".txt", ".csv", ".doc", ".docx", ".xls", ".xlsx",
  ".ppt", ".pptx", ".zip", ".rar", ".7z", ".mp4", ".mov", ".mp3", ".json", ".fig",
]);
const safeName = (n) => n.replace(/[^A-Za-z0-9._-]+/g, "_").slice(-120) || "file";
const sign = (rel) => crypto.createHmac("sha256", config.jwtSecret).update(rel).digest("hex").slice(0, 40);
const urlFor = (rel) => `${config.publicServerUrl}/api/files/get/${rel.split("/").map(encodeURIComponent).join("/")}?sig=${sign(rel)}`;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
});

async function canAccessProject(user, projectId) {
  if (user.role === "admin") return true;
  const proj = await db.get("clientProjects", projectId);
  return !!proj && String(proj.clientEmail || "").toLowerCase() === user.email;
}

// POST /api/files  (multipart: file, projectId)
router.post("/", requireAuth, upload.single("file"), async (req, res) => {
  try {
    const projectId = String(req.body?.projectId || "");
    if (!/^[A-Za-z0-9_-]{1,100}$/.test(projectId)) return res.status(400).json({ error: "Bad projectId" });
    if (!req.file) return res.status(400).json({ error: "No file" });
    if (!(await canAccessProject(req.user, projectId))) return res.status(403).json({ error: "Not allowed" });
    const ext = path.extname(req.file.originalname).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) return res.status(400).json({ error: `File type ${ext || "(none)"} not allowed` });

    const rel = `clientFiles/${projectId}/${Date.now()}_${safeName(req.file.originalname)}`;
    const abs = path.join(ROOT, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, req.file.buffer);
    res.status(201).json({ path: rel, url: urlFor(rel) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Upload failed" });
  }
});

// GET /api/files/get/clientFiles/:projectId/:name?sig=...   (signed link, login ki zaroorat nahi)
router.get("/get/*", (req, res) => {
  const rel = decodeURIComponent(req.params[0] || "");
  const sig = String(req.query.sig || "");
  const expected = sign(rel);
  const okSig =
    sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  const abs = path.resolve(ROOT, rel);
  if (!okSig || !abs.startsWith(ROOT + path.sep) || !fs.existsSync(abs)) {
    return res.status(404).json({ error: "Not found" });
  }
  res.setHeader("Content-Disposition", `attachment; filename="${path.basename(abs).replace(/^\d+_/, "")}"`);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.sendFile(abs);
});

// DELETE /api/files?path=clientFiles/..   (sirf admin)
router.delete("/", requireAuth, (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Admin only" });
  const rel = String(req.query.path || "");
  const abs = path.resolve(ROOT, rel);
  if (!abs.startsWith(ROOT + path.sep)) return res.status(400).json({ error: "Bad path" });
  try {
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Delete failed" });
  }
});

module.exports = router;
