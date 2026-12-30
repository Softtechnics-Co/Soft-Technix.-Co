process.env.DB_DRIVER = "memory";
process.env.JWT_SECRET = "test-secret-test-secret-test-secret-123";
process.env.UPLOAD_DIR = require("path").join(require("os").tmpdir(), "st-uploads-test");
process.env.CLIENT_URL = "http://localhost:3000";

const test = require("node:test");
const assert = require("node:assert");
const bcrypt = require("bcryptjs");
const mail = require("../src/services/mail");
const db = require("../src/db");
const { createApp } = require("../src/index");

const sent = [];
mail.sendMail = async (m) => { sent.push(m); return true; };

let base;
let server;
const call = async (method, path, { body, token, raw } = {}) => {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body && !raw) headers["Content-Type"] = "application/json";
  const r = await fetch(base + path, { method, headers, body: raw ? body : body ? JSON.stringify(body) : undefined });
  let json = null;
  try { json = await r.json(); } catch {}
  return { status: r.status, json };
};
const login = async (email, password) => (await call("POST", "/api/auth/login", { body: { email, password } })).json?.token;

test.before(async () => {
  await db.connect();
  await db.create("users", null, { email: "admin@test.com", passwordHash: await bcrypt.hash("adminpass1", 4), role: "admin" });
  server = createApp().listen(0);
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server.close());

test("health", async () => {
  assert.equal((await call("GET", "/api/health")).json.ok, true);
});

test("admin login + bad login", async () => {
  assert.equal((await call("POST", "/api/auth/login", { body: { email: "admin@test.com", password: "nope" } })).status, 401);
  assert.ok(await login("admin@test.com", "adminpass1"));
});

test("contacts: public create, validation, admin-only read", async () => {
  const ok = await call("POST", "/api/db/contacts", { body: { data: { name: "Ali", email: "ali@x.com", message: "hi", createdAt: 5 } } });
  assert.equal(ok.status, 201);
  assert.equal((await call("POST", "/api/db/contacts", { body: { data: { name: "Ali", email: "bad" } } })).status, 401);
  assert.equal((await call("GET", "/api/db/contacts")).status, 401);
  const admin = await login("admin@test.com", "adminpass1");
  const list = await call("GET", "/api/db/contacts?orderBy=" + encodeURIComponent('[{"field":"createdAt","dir":"desc"}]'), { token: admin });
  assert.equal(list.json.docs.length, 1);
  assert.match(list.json.docs[0].data.createdAt, /^\d{4}-/); // server time, client ka 5 nahi
  // honeypot: fake success, kuch save nahi
  await call("POST", "/api/db/contacts", { body: { data: { name: "Bot", email: "b@x.com", company_website: "spam.com" } } });
  assert.equal((await call("GET", "/api/db/contacts", { token: admin })).json.docs.length, 1);
});

test("public content: read open, write admin-only, queries", async () => {
  const admin = await login("admin@test.com", "adminpass1");
  assert.equal((await call("POST", "/api/db/posts", { body: { data: { slug: "a", title: "A" } } })).status, 401);
  await call("POST", "/api/db/posts", { token: admin, body: { data: { slug: "a", title: "A", date: "2026-01-01" } } });
  await call("POST", "/api/db/posts", { token: admin, body: { data: { slug: "b", title: "B", date: "2026-02-01" } } });
  const all = await call("GET", "/api/db/posts?orderBy=" + encodeURIComponent('[{"field":"date","dir":"desc"}]'));
  assert.deepEqual(all.json.docs.map((d) => d.data.slug), ["b", "a"]);
  const one = await call("GET", "/api/db/posts?where=" + encodeURIComponent('[{"field":"slug","op":"==","value":"a"}]'));
  assert.equal(one.json.docs.length, 1);
  const id = one.json.docs[0].id;
  assert.equal((await call("PATCH", `/api/db/posts/${id}`, { token: admin, body: { data: { title: "A2" } } })).status, 200);
  assert.equal((await call("GET", `/api/db/posts/${id}`)).json.data.title, "A2");
  assert.equal((await call("DELETE", `/api/db/posts/${id}`)).status, 401);
  assert.equal((await call("DELETE", `/api/db/posts/${id}`, { token: admin })).status, 200);
});

test("injection attempts are blocked", async () => {
  const bad = await call("GET", "/api/db/posts?where=" + encodeURIComponent('[{"field":"$where","op":"==","value":1}]'));
  assert.equal(bad.status, 400);
  const admin = await login("admin@test.com", "adminpass1");
  const r = await call("POST", "/api/db/faqs", { token: admin, body: { data: { q: "x", $set: { evil: 1 }, "a.b": 2 } } });
  const doc = (await call("GET", "/api/db/faqs")).json.docs[0];
  assert.equal(r.status, 201);
  assert.equal(doc.data.$set, undefined);
  assert.equal(doc.data["a.b"], undefined);
  assert.equal((await call("GET", "/api/db/users")).status, 404); // users collection exposed nahi
});

test("signup OTP flow, client login, reset password", async () => {
  sent.length = 0;
  assert.equal((await call("POST", "/api/auth/register/start", { body: { email: "c@x.com", password: "12345" } })).status, 400);
  assert.equal((await call("POST", "/api/auth/register/start", { body: { email: "c@x.com", password: "secret1", phone: "0300" } })).status, 200);
  const code = sent.at(-1).text.match(/\b(\d{6})\b/)[1];
  assert.equal((await call("POST", "/api/auth/register/verify", { body: { email: "c@x.com", code: "000000" } })).json.code, "otp/incorrect");
  const v = await call("POST", "/api/auth/register/verify", { body: { email: "c@x.com", code } });
  assert.equal(v.status, 200);
  assert.equal(v.json.user.role, "client");
  assert.equal((await call("POST", "/api/auth/register/start", { body: { email: "c@x.com", password: "secret1" } })).status, 409);
  assert.equal((await call("POST", "/api/auth/register/start", { body: { email: "admin@test.com", password: "secret1" } })).status, 409);

  await call("POST", "/api/auth/forgot", { body: { email: "c@x.com" } });
  const token = sent.at(-1).text.match(/reset=([a-f0-9]{64})/)[1];
  assert.equal((await call("POST", "/api/auth/reset", { body: { token, password: "newpass1" } })).status, 200);
  assert.equal((await call("POST", "/api/auth/reset", { body: { token, password: "newpass2" } })).status, 400); // ek hi baar
  assert.ok(await login("c@x.com", "newpass1"));
});

test("client portal: sirf apne projects, testimonial pending, profile", async () => {
  const admin = await login("admin@test.com", "adminpass1");
  const client = await login("c@x.com", "newpass1");
  const p1 = (await call("POST", "/api/db/clientProjects", { token: admin, body: { data: { clientEmail: "C@x.com", title: "Mine", updatedAt: "2026-01-01" } } })).json.id;
  await call("POST", "/api/db/clientProjects", { token: admin, body: { data: { clientEmail: "other@x.com", title: "Theirs" } } });
  assert.equal((await call("GET", "/api/db/clientProjects", { token: client })).json.docs.length, 1);
  assert.equal((await call("GET", "/api/db/clientProjects")).status, 401);
  assert.equal((await call("POST", "/api/db/clientProjects", { token: client, body: { data: { clientEmail: "c@x.com" } } })).status, 403);

  // testimonials
  assert.equal((await call("POST", "/api/db/testimonials", { body: { data: { name: "n", approved: false } } })).status, 401);
  assert.equal((await call("POST", "/api/db/testimonials", { token: client, body: { data: { name: "n", approved: true } } })).status, 403);
  assert.equal((await call("POST", "/api/db/testimonials", { token: client, body: { data: { name: "n", approved: false } } })).status, 201);
  assert.equal((await call("GET", "/api/db/testimonials")).json.docs.length, 0); // pending public ko nahi dikhta
  assert.equal((await call("GET", "/api/db/testimonials", { token: admin })).json.docs.length, 1);

  // profile: sirf apna
  const me = (await call("GET", "/api/auth/me", { token: client })).json.user;
  assert.equal((await call("PUT", `/api/db/clientProfiles/${me.uid}`, { token: client, body: { data: { name: "Cee" }, merge: true } })).status, 200);
  assert.equal((await call("PUT", `/api/db/clientProfiles/someoneelse`, { token: client, body: { data: { name: "x" }, merge: true } })).status, 403);

  // files
  const fd = new FormData();
  fd.append("projectId", p1);
  fd.append("file", new Blob(["hello"], { type: "text/plain" }), "note.txt");
  const up = await fetch(base + "/api/files", { method: "POST", headers: { Authorization: `Bearer ${client}` }, body: fd });
  assert.equal(up.status, 201);
  const { url, path } = await up.json();
  const dl = await fetch(url.replace(/^https?:\/\/[^/]+/, base));
  assert.equal(dl.status, 200);
  assert.equal(await dl.text(), "hello");
  assert.equal((await fetch(url.replace(/^https?:\/\/[^/]+/, base).replace(/sig=./, "sig=0"))).status, 404);
  const meta = await call("POST", `/api/db/clientProjects/${p1}/files`, { token: client, body: { data: { name: "note.txt", url, path, uploadedBy: "client" } } });
  assert.equal(meta.status, 201);
  assert.equal((await call("GET", `/api/db/clientProjects/${p1}/files`, { token: client })).json.docs.length, 1);
  // doosra client dusre ka project/files nahi dekh sakta
  const fd2 = new FormData(); fd2.append("projectId", p1); fd2.append("file", new Blob(["x"]), "a.exe");
  assert.equal((await fetch(base + "/api/files", { method: "POST", headers: { Authorization: `Bearer ${client}` }, body: fd2 })).status, 400); // .exe block
});

test("live chat: visitor flow, sender spoof blocked, admin-only list", async () => {
  const admin = await login("admin@test.com", "adminpass1");
  const cid = "visitor_abc123";
  assert.equal((await call("PUT", `/api/db/chats/${cid}`, { body: { data: { name: "V", updatedAt: { __sv: "timestamp" } }, merge: true } })).status, 200);
  const m = await call("POST", `/api/db/chats/${cid}/messages`, { body: { data: { text: "hello", sender: "admin", createdAt: { __sv: "timestamp" } } } });
  assert.equal(m.status, 201);
  const msgs = (await call("GET", `/api/db/chats/${cid}/messages?orderBy=` + encodeURIComponent('[{"field":"createdAt","dir":"asc"}]'))).json.docs;
  assert.equal(msgs.length, 1);
  assert.equal(msgs[0].data.sender, "visitor");
  assert.equal((await call("GET", "/api/db/chats")).status, 401);
  assert.equal((await call("GET", "/api/db/chats", { token: admin })).json.docs.length, 1);
  assert.equal((await call("GET", `/api/db/chats/${cid}`)).json.data.name, "V");
  assert.equal((await call("GET", `/api/db/chats/nope`)).status, 404);
});
