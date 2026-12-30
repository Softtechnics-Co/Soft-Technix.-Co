const jwt = require("jsonwebtoken");
const config = require("../config");

function signToken(user) {
  return jwt.sign({ sub: user._id, email: user.email, role: user.role }, config.jwtSecret, {
    expiresIn: config.jwtExpires,
  });
}

// Token ho to req.user set karta hai, warna req.user = null (public request).
function optionalAuth(req, _res, next) {
  req.user = null;
  const h = req.headers.authorization || "";
  if (h.startsWith("Bearer ")) {
    try {
      const p = jwt.verify(h.slice(7), config.jwtSecret);
      req.user = { id: p.sub, email: String(p.email || "").toLowerCase(), role: p.role };
    } catch {
      // invalid / expired token — public maan lo
    }
  }
  next();
}

function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: "Login required", code: "auth/unauthenticated" });
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin only", code: "auth/forbidden" });
  }
  next();
}

const publicUser = (u) => ({ uid: u._id, email: u.email, role: u.role, name: u.name || "" });

module.exports = { signToken, optionalAuth, requireAuth, requireAdmin, publicUser };
