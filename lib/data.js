// Central content store — swap in real CMS data later if needed.

export const categories = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Software Development" },
  { id: "mobile", label: "Mobile" },
  { id: "game", label: "Games & Tools" },
  { id: "design", label: "Graphic Design" },
];

export const projects = [
  {
    id: "coindom",
    name: "Coindom — Crypto Coins",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img1.png",
    about:
      "Real-time cryptocurrency tracker with live pricing and historical charts across multiple timeframes.",
    demo: "https://coindom-gold.vercel.app/",
  },
  {
    id: "lumapix",
    name: "Lumapix",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img2.png",
    about: "A responsive image discovery and download app built for speed and simplicity.",
    demo: "https://lumapix.vercel.app/",
  },
  {
    id: "outfit",
    name: "Out Fit — E-commerce",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img3.png",
    about:
      "Fully responsive clothing storefront for men and women with a full product and cart flow.",
    demo: "https://react-ecomm-ten.vercel.app/",
    code: "https://github.com/MuhammadOwais4/react-ecomm-full-Api",
  },
  {
    id: "memory-game",
    name: "Memory Game",
    category: "game",
    tags: ["JavaScript", "Canvas"],
    image: "/project/img4.png",
    about: "A responsive, browser-based memory matching game built for quick play sessions.",
    demo: "https://memory-game-nine-phi.vercel.app/",
  },
  {
    id: "gym-web",
    name: "Health Hub — Gym Site",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img5.png",
    about:
      "Membership-focused gym website with plan pricing, contract terms, and promotions laid out clearly.",
    demo: "https://health-hub-gym.vercel.app/",
  },
  {
    id: "my-chef",
    name: "My Chef",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img6.jpg",
    about: "Food ordering site for a local kitchen brand with a menu and ordering flow.",
    demo: "https://khaliqiaglobalfoods-a6294.web.app/",
  },
  {
    id: "gifts-web",
    name: "Gifts Website",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img7.jpg",
    about: "A gifting storefront with category browsing and a clean checkout path.",
    demo: "https://gift-web-two.vercel.app/",
  },
  {
    id: "solartec",
    name: "Solartec",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img8.jpg",
    about: "Adaptive online clothing store with a fully responsive browsing experience.",
    demo: "https://new-rabia-enterprise.vercel.app/",
  },
  {
    id: "ludo",
    name: "Ludo Game (Desktop)",
    category: "game",
    tags: ["JavaScript", "Canvas"],
    image: "/project/img9.jpg",
    about: "A free, responsive online take on the classic Ludo board game.",
    demo: "https://ludo-app-rho.vercel.app/",
  },
  {
    id: "elearning",
    name: "E-Learning Online",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img10.PNG",
    about:
      "Self-paced programming courses platform with structured, interactive lesson content.",
    demo: "https://e-learing-lilac.vercel.app/",
  },
  {
    id: "sneaker",
    name: "Sneaker Shoes",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img11.PNG",
    about: "Sneaker storefront covering the latest drops across a wide range of styles.",
    demo: "https://snkr-hub-nu.vercel.app/",
  },
  {
    id: "snake-game",
    name: "Snake Game (Desktop)",
    category: "game",
    tags: ["JavaScript", "Canvas"],
    image: "/project/img12.PNG",
    about: "The classic Snake game, rebuilt as a free responsive browser experience.",
    demo: "https://snake-game-lime-rho.vercel.app/",
  },
  {
    id: "galaria",
    name: "GAlARIA",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img13.PNG",
    about: "Adaptive clothing storefront with a wide catalog for every shopper.",
    demo: "https://g-al-aria.vercel.app/",
  },
  {
    id: "ecommerce-app",
    name: "E-Commerce Application",
    category: "mobile",
    tags: ["Flutter", "Firebase"],
    image: "/project/img14.jpg",
    about: "Cross-platform shopping app covering browsing, cart, and checkout.",
  },
  {
    id: "food-app",
    name: "Food Application",
    category: "mobile",
    tags: ["Flutter", "Firebase"],
    image: "/project/img15.jpg",
    about: "Food ordering app with live order tracking and a simple checkout.",
  },
  {
    id: "ambulance-app",
    name: "Ambulance Booking",
    category: "mobile",
    tags: ["Flutter", "Firebase"],
    image: "/project/img16.jpg",
    about: "On-demand ambulance booking app connecting patients with nearby responders.",
  },
  {
    id: "gym-app",
    name: "Gym Application",
    category: "mobile",
    tags: ["Flutter", "Firebase"],
    image: "/project/img17.jpg",
    about: "Membership and class-booking app for gyms, with progress tracking.",
  },
  {
    id: "clinic-app",
    name: "Clinic App for Patients",
    category: "mobile",
    tags: ["Flutter", "Firebase"],
    image: "/project/img18.jpg",
    about: "Appointment booking and records app connecting patients with clinics.",
  },
  {
    id: "logo-design",
    name: "Logo Design",
    category: "design",
    tags: ["Photoshop", "Illustrator"],
    image: "/project/img19.jpg",
    about: "Brand identity and logo design work for client launches.",
  },
  {
    id: "social-post",
    name: "Social Media Post",
    category: "design",
    tags: ["Photoshop", "Illustrator"],
    image: "/project/img21.jpg",
    about: "Campaign-ready social media creative for product and brand pages.",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Areeba Khan",
    role: "Founder, Karimabad Kitchens",
    rating: 5,
    quote:
      "Softtechnix built our ordering site in weeks, not months, and it still hasn't gone down once since launch.",
  },
  {
    id: 2,
    name: "Bilal Ahmed",
    role: "Operations Lead, SnkrHub",
    rating: 5,
    quote:
      "They understood our catalog problems immediately and shipped a storefront that actually converts.",
  },
  {
    id: 3,
    name: "Sana Raza",
    role: "Co-founder, HealthHub Gym",
    rating: 4,
    quote:
      "Clear communication, fast iterations, and a design that finally matches how our members actually book classes.",
  },
  {
    id: 4,
    name: "Fahad Iqbal",
    role: "Product Manager, GAlARIA",
    rating: 5,
    quote:
      "Our mobile and web experience finally feel like one product instead of two separate teams' work.",
  },
];

export const caseStudies = [
  {
    slug: "coindom-crypto-tracker",
    projectId: "coindom",
    title: "Coindom — Real-Time Crypto Tracker",
    summary:
      "A live cryptocurrency price tracker with historical charts, built for a client who needed reliable data without the clutter of mainstream trackers.",
    problem:
      "The client wanted a lightweight crypto price tracker for their audience, but existing solutions were slow, ad-heavy, and inconsistent with live pricing updates.",
    solution:
      "We built a Next.js frontend pulling live data on a fast polling cycle, with cached historical data for chart rendering so the UI stays responsive even on slow connections.",
    result:
      "The client's audience gets accurate live pricing with sub-second perceived load times, and the site has run without downtime since launch.",
  },
  {
    slug: "outfit-ecommerce",
    projectId: "outfit",
    title: "Out Fit — Full E-commerce Storefront",
    summary:
      "A clothing storefront covering the full shopper journey from browsing to checkout, built on a custom React + API backend.",
    problem:
      "The client had product photos and a supplier list but no online storefront, and needed a cart and checkout flow that worked well on mobile, where most of their traffic comes from.",
    solution:
      "We built a fully responsive storefront with category browsing, a persistent cart, and a streamlined checkout, backed by a custom API for inventory and orders.",
    result:
      "The client took their catalog online without needing a marketplace fee, and mobile checkout completion improved noticeably after launch.",
  },
  {
    slug: "healthhub-gym",
    projectId: "gym-web",
    title: "HealthHub Gym — Membership Website",
    summary:
      "A membership-focused gym website with clear plan pricing and promotions, replacing a static one-page site.",
    problem:
      "The gym's old site was a single static page with no way to compare membership plans or understand pricing terms, leading to a lot of repetitive phone inquiries.",
    solution:
      "We designed a clear plans page with pricing, contract terms, and promotions laid out side by side, plus a simple inquiry form.",
    result:
      "Membership inquiries through the website replaced most of the repetitive phone calls the front desk used to handle.",
  },
];

export const blogPosts = [
  {
    slug: "why-we-moved-to-nextjs",
    title: "Why We Moved Our Client Stack to Next.js",
    date: "2026-05-12",
    excerpt:
      "Server components, faster first paint, and one framework across marketing pages and dashboards — here's what changed for our delivery timelines.",
    content: `Most of our client work used to ship as a plain React SPA with react-router-dom handling navigation. That's fast to prototype, but it costs real SEO and load-time performance once a site needs to rank or load well on a slow connection.

Moving to Next.js App Router gave us server-rendered pages by default, file-based routing that matches how clients think about their sitemap, and image optimization we no longer have to hand-roll. For agency work specifically, it also means every new client project starts from the same predictable folder structure, so handoffs between our frontend and backend developers are faster.

The migration itself is mechanical once you've done it once: routes become folders, react-router Link becomes next/link, and anything using browser-only APIs gets a "use client" boundary. The bigger win is what it unlocks afterward — streaming, partial prerendering, and route-level metadata that used to require a separate SEO pass.`,
  },
  {
    slug: "choosing-a-stack-for-small-business-sites",
    title: "Choosing a Stack for Small Business Sites in Pakistan",
    date: "2026-04-02",
    excerpt:
      "COD checkout, Karachi-only delivery zones, and slow mobile connections shape different tradeoffs than a typical SaaS build.",
    content: `Local commerce clients rarely need the same stack as a funded SaaS startup. Cash-on-delivery is still the default checkout method, so payment gateway integration is often optional rather than a hard requirement on day one. Delivery is frequently limited to a single city, which simplifies logistics but means address input needs to be genuinely usable on a small screen — landmark and area search matters more than postal codes.

We default to Next.js on the frontend and a lightweight Node/Express and MongoDB backend, both deployed on Vercel, because it lets us ship fast without owning server infrastructure. For most of these projects, the real complexity isn't the stack — it's getting the checkout flow, WhatsApp contact options, and delivery charge rules right for how people actually shop here.`,
  },
  {
    slug: "flutter-vs-react-native-2026",
    title: "Flutter vs React Native, Our Honest 2026 Take",
    date: "2026-02-20",
    excerpt:
      "We ship apps in both. Here's when we reach for each one, based on delivery projects rather than benchmarks.",
    content: `We get asked which mobile framework to pick often enough that it's worth writing down our actual reasoning. Flutter tends to win when a client wants pixel-identical UI across iOS and Android and doesn't have an existing React codebase to share code with. React Native tends to win when the same team is already building a React web app and wants to reuse components, hooks, and business logic.

Neither is universally faster to ship. What actually moves timelines is how clear the client's requirements are before development starts, and how much of the design is already decided. That's true regardless of framework.`,
  },
];

export const faqs = [
  {
    q: "How long does a typical project take?",
    a: "A simple business website usually takes 1-2 weeks. E-commerce platforms or mobile apps typically take 4-8 weeks depending on features and revisions.",
  },
  {
    q: "Do you require full payment upfront?",
    a: "No. We work on a milestone basis — typically 40% to start, 30% at the midpoint demo, and 30% on final delivery.",
  },
  {
    q: "Can you work with an existing codebase?",
    a: "Yes, we regularly take over existing React, Next.js, Laravel, and WordPress projects for bug fixes, new features, or full redesigns.",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Every project includes 30 days of free bug-fix support after launch. Ongoing maintenance plans are available after that.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Bank transfer and JazzCash/EasyPaisa for local clients; international clients can pay via bank wire or Payoneer.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "PKR 45,000+",
    tagline: "Best for small business sites",
    features: [
      "Up to 5 pages",
      "Mobile responsive design",
      "Basic contact form",
      "1 round of revisions",
      "7-day delivery",
    ],
  },
  {
    name: "Business",
    price: "PKR 120,000+",
    tagline: "Best for e-commerce & web apps",
    highlighted: true,
    features: [
      "Full-stack app (frontend + backend + database)",
      "Admin dashboard",
      "Payment / COD checkout integration",
      "3 rounds of revisions",
      "30 days free support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom Quote",
    tagline: "Best for large or multi-platform builds",
    features: [
      "Web + mobile app (Flutter/React Native)",
      "Custom API & third-party integrations",
      "Dedicated project manager",
      "Unlimited revisions during build",
      "Ongoing maintenance plan",
    ],
  },
];

export const clientLogos = [
  "Karimabad Kitchens",
  "SnkrHub",
  "HealthHub Gym",
  "GAlARIA",
  "Denim Locker",
  "Dawra'z Collection",
];

export const techstack = {
  frontendBackend: [
    "HTML5", "Sass", "CSS3", "React", "WordPress", "JavaScript",
    "TypeScript", "Angular", "Tailwind CSS", "Firebase", "Redux",
    "Express", "MongoDB", "Flask", ".NET", "Django", "Node.js",
    "PHP", "Laravel", "MySQL", "Python",
  ],
  mobile: [
    "Firebase", "Redux", "Express", "MongoDB", "Flask", "Django",
    "Node.js", "Laravel", "MySQL", "Flutter", "Dart", "Supabase", "React Native",
  ],
  design: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Brand & Print"],
};
