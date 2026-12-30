const crypto = require("crypto");
const { MongoClient } = require("mongodb");
const config = require("../config");

let client;
let db;

const OPS = { "==": "$eq", "!=": "$ne", "<": "$lt", "<=": "$lte", ">": "$gt", ">=": "$gte", in: "$in" };

function buildFilter(where = []) {
  const f = {};
  for (const w of where) {
    const op = OPS[w.op];
    if (!op) continue;
    f[w.field] = { ...(f[w.field] || {}), [op]: w.value };
  }
  return f;
}

module.exports = {
  async connect() {
    client = new MongoClient(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
    await client.connect();
    db = client.db(config.dbName);
    // Useful indexes
    await Promise.all([
      db.collection("users").createIndex({ email: 1 }, { unique: true }),
      db.collection("posts").createIndex({ slug: 1 }),
      db.collection("caseStudies").createIndex({ slug: 1 }),
      db.collection("clientProjects").createIndex({ clientEmail: 1 }),
      db.collection("chats__messages").createIndex({ _parent: 1, createdAt: 1 }),
      db.collection("clientProjects__files").createIndex({ _parent: 1, createdAt: -1 }),
      db.collection("pendingSignups").createIndex({ expiresAtDate: 1 }, { expireAfterSeconds: 0 }),
      db.collection("passwordResets").createIndex({ expiresAtDate: 1 }, { expireAfterSeconds: 0 }),
    ]);
  },
  async close() {
    if (client) await client.close();
  },
  async list(name, { where = [], orderBy = [], limit } = {}) {
    let cur = db.collection(name).find(buildFilter(where));
    if (orderBy.length) {
      const sort = {};
      for (const o of orderBy) sort[o.field] = o.dir === "desc" ? -1 : 1;
      cur = cur.sort(sort);
    }
    if (limit) cur = cur.limit(limit);
    return cur.toArray();
  },
  async get(name, id) {
    return db.collection(name).findOne({ _id: id });
  },
  async create(name, id, data) {
    const _id = id || crypto.randomBytes(10).toString("hex");
    await db.collection(name).insertOne({ ...data, _id });
    return _id;
  },
  async set(name, id, data, merge) {
    if (merge) {
      await db.collection(name).updateOne({ _id: id }, { $set: data }, { upsert: true });
    } else {
      await db.collection(name).replaceOne({ _id: id }, { ...data, _id: id }, { upsert: true });
    }
  },
  async update(name, id, data) {
    const r = await db.collection(name).updateOne({ _id: id }, { $set: data });
    return r.matchedCount > 0;
  },
  async remove(name, id) {
    const r = await db.collection(name).deleteOne({ _id: id });
    return r.deletedCount > 0;
  },
  async findOne(name, where) {
    return db.collection(name).findOne(buildFilter(where));
  },
};
