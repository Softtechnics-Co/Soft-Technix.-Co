const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const config = require("./config");
const db = require("./db");
const { optionalAuth } = require("./middleware/auth");

function createApp() {
  const app = express();
  app.set("trust proxy", 1); // Render / Railway / Nginx ke peeche sahi IP ke liye
  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(
    cors({
      origin(origin, cb) {
        // no-origin (curl, server-to-server) allowed; browsers ke liye sirf CLIENT_URL
        if (!origin || config.clientUrls.includes(origin)) return cb(null, true);
        return cb(new Error("Not allowed by CORS"));
      },
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(
    "/api",
    rateLimit({ windowMs: 60 * 1000, max: 600, standardHeaders: true, legacyHeaders: false })
  );
  app.use("/api", optionalAuth);

  app.get("/api/health", (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));
  app.use("/api/auth", require("./routes/auth"));
  app.use("/api/db", require("./routes/collections"));
  app.use("/api/files", require("./routes/files"));
  app.use("/api/notify", require("./routes/notify"));

  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err && err.message === "Not allowed by CORS") return res.status(403).json({ error: "CORS blocked" });
    if (err && err.type === "entity.too.large") return res.status(413).json({ error: "Payload too large" });
    console.error(err);
    res.status(500).json({ error: "Server error" });
  });
  return app;
}

async function start() {
  await db.connect();
  const app = createApp();
  app.listen(config.port, () => console.log(`Softtechnix API listening on :${config.port}`));
}

if (require.main === module) {
  start().catch((e) => {
    console.error("Failed to start:", e.message);
    process.exit(1);
  });
}

module.exports = { createApp };
