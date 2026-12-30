// Access rules — firestore.rules ka server-side version.
// Har collection ke liye: kaun list/get/create/update/delete kar sakta hai.

const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const isAdmin = (c) => c.user?.role === "admin";
const signedIn = (c) => !!c.user;
const anyone = () => true;
const nobody = () => false;
const adminOnly = (c) => isAdmin(c);

function isValidLead(d) {
  return (
    typeof d.name === "string" && d.name.trim().length > 0 && d.name.length < 200 &&
    typeof d.email === "string" && emailRe.test(d.email) &&
    (d.phone === undefined || typeof d.phone === "string") &&
    (d.details === undefined || (typeof d.details === "string" && d.details.length < 5000)) &&
    (d.message === undefined || (typeof d.message === "string" && d.message.length < 5000))
  );
}

const publicReadAdminWrite = {
  list: anyone, get: anyone, create: adminOnly, update: adminOnly, delete: adminOnly,
};

const leadRules = {
  list: adminOnly, get: adminOnly, update: adminOnly, delete: adminOnly,
  create: (c) => isAdmin(c) || isValidLead(c.data),
};

const rules = {
  contacts: leadRules,
  quoteRequests: leadRules,
  newsletterSubscribers: {
    list: adminOnly, get: adminOnly, update: adminOnly, delete: adminOnly,
    create: (c) => isAdmin(c) || (typeof c.data.email === "string" && emailRe.test(c.data.email)),
  },
  testimonials: {
    list: anyone, get: anyone, update: adminOnly, delete: adminOnly,
    // Admin kuch bhi; signed-in client sirf "pending" (approved:false) bana sakta hai.
    create: (c) => isAdmin(c) || (signedIn(c) && c.data.approved === false),
  },
  posts: publicReadAdminWrite,
  projects: publicReadAdminWrite,
  faqs: publicReadAdminWrite,
  team: publicReadAdminWrite,
  caseStudies: publicReadAdminWrite,
  pricingPlans: publicReadAdminWrite,
  careers: publicReadAdminWrite,
  settings: publicReadAdminWrite,
  clientProjects: {
    list: signedIn, // non-admin ke liye clientEmail filter force hota hai (collections.js)
    get: (c) => isAdmin(c) || (signedIn(c) && c.existing?.clientEmail?.toLowerCase() === c.user.email),
    create: adminOnly, update: adminOnly, delete: adminOnly,
  },
  "clientProjects/files": {
    list: (c) => isAdmin(c) || (signedIn(c) && c.parent?.clientEmail?.toLowerCase() === c.user.email),
    get: (c) => isAdmin(c) || (signedIn(c) && c.parent?.clientEmail?.toLowerCase() === c.user.email),
    create: (c) => isAdmin(c) || (signedIn(c) && c.parent?.clientEmail?.toLowerCase() === c.user.email),
    update: adminOnly, delete: adminOnly,
  },
  clientProfiles: {
    list: adminOnly,
    get: (c) => isAdmin(c) || (signedIn(c) && c.id === c.user.id),
    create: (c) => isAdmin(c) || (signedIn(c) && c.id === c.user.id),
    update: (c) => isAdmin(c) || (signedIn(c) && c.id === c.user.id),
    delete: adminOnly,
  },
  // Live chat: visitor apni random chat id se sirf apni chat dekh/likh sakta hai.
  chats: { list: adminOnly, get: anyone, create: anyone, update: anyone, delete: adminOnly },
  "chats/messages": { list: anyone, get: anyone, create: anyone, update: adminOnly, delete: adminOnly },
};

// Sirf yeh subcollections allowed hain
const subcollections = { chats: ["messages"], clientProjects: ["files"] };

module.exports = { rules, subcollections, isValidLead, nobody };
