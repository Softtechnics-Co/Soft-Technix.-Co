// In-memory database — sirf automated tests ke liye (production mein MongoDB use hota hai).
const crypto = require("crypto");
const store = new Map();
const coll = (name) => {
  if (!store.has(name)) store.set(name, new Map());
  return store.get(name);
};
const matches = (doc, w) => {
  const v = doc[w.field];
  switch (w.op) {
    case "==": return v === w.value;
    case "!=": return v !== w.value;
    case "<": return v < w.value;
    case "<=": return v <= w.value;
    case ">": return v > w.value;
    case ">=": return v >= w.value;
    case "in": return Array.isArray(w.value) && w.value.includes(v);
    default: return false;
  }
};
const cmp = (a, b) => (a === b ? 0 : a === undefined ? 1 : b === undefined ? -1 : a < b ? -1 : 1);

module.exports = {
  async connect() {},
  async close() {},
  async list(name, { where = [], orderBy = [], limit } = {}) {
    let docs = [...coll(name).values()].filter((d) => where.every((w) => matches(d, w)));
    for (const o of [...orderBy].reverse()) {
      docs.sort((a, b) => cmp(a[o.field], b[o.field]) * (o.dir === "desc" ? -1 : 1));
    }
    if (limit) docs = docs.slice(0, limit);
    return docs.map((d) => ({ ...d }));
  },
  async get(name, id) {
    const d = coll(name).get(id);
    return d ? { ...d } : null;
  },
  async create(name, id, data) {
    const _id = id || crypto.randomBytes(10).toString("hex");
    coll(name).set(_id, { ...data, _id });
    return _id;
  },
  async set(name, id, data, merge) {
    const old = merge ? coll(name).get(id) || {} : {};
    coll(name).set(id, { ...old, ...data, _id: id });
  },
  async update(name, id, data) {
    const old = coll(name).get(id);
    if (!old) return false;
    coll(name).set(id, { ...old, ...data, _id: id });
    return true;
  },
  async remove(name, id) {
    return coll(name).delete(id);
  },
  async findOne(name, where) {
    const r = await this.list(name, { where, limit: 1 });
    return r[0] || null;
  },
};
