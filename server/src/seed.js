// Admin account banata/update karta hai:  npm run seed:admin
const bcrypt = require("bcryptjs");
const config = require("./config");
const db = require("./db");

(async () => {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || password.length < 8 || password.startsWith("CHANGE_ME")) {
    console.error("ADMIN_EMAIL aur ADMIN_PASSWORD (kam az kam 8 chars) .env mein set karo.");
    process.exit(1);
  }
  await db.connect();
  const passwordHash = await bcrypt.hash(password, 12);
  const existing = await db.findOne("users", [{ field: "email", op: "==", value: email }]);
  if (existing) {
    await db.update("users", existing._id, { passwordHash, role: "admin" });
    console.log(`Admin updated: ${email}`);
  } else {
    await db.create("users", null, { email, passwordHash, role: "admin", createdAt: new Date().toISOString() });
    console.log(`Admin created: ${email}`);
  }
  await db.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
