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
    id: "NRE Invertoes",
    name: "NRE Invertoes",
    category: "web",
    tags: ["Next.js", "React", "Tailwind"],
    image: "/project/img8.jpg",
    about: "Adaptive online clothing store with a fully responsive browsing experience.",
    demo: "https://nre.com.pk/",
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

// Empty by design — these were previously filled with made-up example
// testimonials, which is misleading to real site visitors. Real testimonials
// now only come from Firestore (added via /admin, or submitted + approved
// from the client portal). Nothing fake shows until you add something real.
export const testimonials = [];

// Empty by design — same reasoning as testimonials above: these previously
// contained invented problem/solution/result narratives that weren't
// verified as true. Add real case studies via /admin → Case Studies.
export const caseStudies = [];

export const blogPosts = [
  {
    slug: "why-we-moved-to-nextjs",
    title: "Why We Moved Our Client Stack to Next.js",
    title_ur: "ہم نے اپنے کلائنٹ سٹیک کو Next.js پر کیوں منتقل کیا",
    date: "2026-05-12",
    excerpt:
      "Server components, faster first paint, and one framework across marketing pages and dashboards — here's what changed for our delivery timelines.",
    excerpt_ur:
      "سرور کمپوننٹس، تیز فرسٹ پینٹ، اور مارکیٹنگ پیجز و ڈیش بورڈز میں ایک ہی فریم ورک — دیکھیں ہماری ڈیلیوری ٹائم لائن میں کیا بدلا۔",
    content: `Most of our client work used to ship as a plain React SPA with react-router-dom handling navigation. That's fast to prototype, but it costs real SEO and load-time performance once a site needs to rank or load well on a slow connection.

Moving to Next.js App Router gave us server-rendered pages by default, file-based routing that matches how clients think about their sitemap, and image optimization we no longer have to hand-roll. For agency work specifically, it also means every new client project starts from the same predictable folder structure, so handoffs between our frontend and backend developers are faster.

The migration itself is mechanical once you've done it once: routes become folders, react-router Link becomes next/link, and anything using browser-only APIs gets a "use client" boundary. The bigger win is what it unlocks afterward — streaming, partial prerendering, and route-level metadata that used to require a separate SEO pass.`,
    content_ur: `ہمارے زیادہ تر کلائنٹ پراجیکٹس پہلے ایک عام React SPA کے طور پر بنتے تھے، جس میں react-router-dom نیویگیشن سنبھالتا تھا۔ یہ پروٹوٹائپ بنانے میں تیز ہے، لیکن جب کسی سائٹ کو سرچ رینکنگ یا سست انٹرنیٹ پر بہتر لوڈنگ کی ضرورت ہو، تو اس کی اصل SEO اور کارکردگی متاثر ہوتی ہے۔

Next.js App Router پر منتقل ہونے سے ہمیں ڈیفالٹ سرور رینڈرڈ پیجز، فائل بیسڈ روٹنگ (جو کلائنٹس کے سائٹ میپ سوچنے کے انداز سے میل کھاتی ہے)، اور امیج آپٹیمائزیشن ملی جو اب ہمیں خود بنانے کی ضرورت نہیں۔ ایجنسی کے کام کے لیے خاص طور پر، اس کا مطلب یہ بھی ہے کہ ہر نیا کلائنٹ پراجیکٹ ایک ہی طرح کے فولڈر سٹرکچر سے شروع ہوتا ہے، جس سے فرنٹ اینڈ اور بیک اینڈ ڈویلپرز کے درمیان کام کی منتقلی تیز ہو جاتی ہے۔

منتقلی خود ایک بار سیکھنے کے بعد آسان ہو جاتی ہے: روٹس فولڈرز بن جاتے ہیں، react-router کا Link، next/link بن جاتا ہے، اور براؤزر پر منحصر کوئی بھی چیز "use client" باؤنڈری میں چلی جاتی ہے۔ اصل فائدہ اس کے بعد ملتا ہے — سٹریمنگ، پارشل پری رینڈرنگ، اور روٹ لیول میٹا ڈیٹا جس کے لیے پہلے الگ SEO محنت کرنی پڑتی تھی۔`,
  },
  {
    slug: "choosing-a-stack-for-small-business-sites",
    title: "Choosing a Stack for Small Business Sites in Pakistan",
    title_ur: "پاکستان میں چھوٹے کاروباروں کی ویب سائٹس کے لیے صحیح ٹیکنالوجی کا انتخاب",
    date: "2026-04-02",
    excerpt:
      "COD checkout, Karachi-only delivery zones, and slow mobile connections shape different tradeoffs than a typical SaaS build.",
    excerpt_ur:
      "COD چیک آؤٹ، صرف کراچی تک ڈیلیوری، اور سست موبائل انٹرنیٹ — یہ سب عام SaaS پراجیکٹ سے مختلف فیصلے بناتے ہیں۔",
    content: `Local commerce clients rarely need the same stack as a funded SaaS startup. Cash-on-delivery is still the default checkout method, so payment gateway integration is often optional rather than a hard requirement on day one. Delivery is frequently limited to a single city, which simplifies logistics but means address input needs to be genuinely usable on a small screen — landmark and area search matters more than postal codes.

We default to Next.js on the frontend and a lightweight Node/Express and MongoDB backend, both deployed on Vercel, because it lets us ship fast without owning server infrastructure. For most of these projects, the real complexity isn't the stack — it's getting the checkout flow, WhatsApp contact options, and delivery charge rules right for how people actually shop here.`,
    content_ur: `مقامی کامرس کلائنٹس کو شاذ و نادر ہی کسی فنڈڈ SaaS سٹارٹ اپ جیسی ٹیکنالوجی کی ضرورت ہوتی ہے۔ کیش آن ڈیلیوری اب بھی ڈیفالٹ چیک آؤٹ طریقہ ہے، اس لیے پہلے دن سے پیمنٹ گیٹ وے کا ہونا ضروری نہیں۔ ڈیلیوری اکثر صرف ایک شہر تک محدود ہوتی ہے، جس سے لاجسٹکس آسان ہو جاتی ہے، لیکن اس کا مطلب ہے کہ ایڈریس ان پٹ چھوٹی سکرین پر واقعی قابلِ استعمال ہونا چاہیے — لینڈ مارک اور علاقے کی تلاش پوسٹل کوڈ سے زیادہ اہم ہے۔

ہم فرنٹ اینڈ کے لیے Next.js اور ہلکا Node/Express و MongoDB بیک اینڈ استعمال کرتے ہیں، دونوں Vercel پر ڈیپلائے کیے جاتے ہیں، کیونکہ اس سے ہم بغیر اپنا سرور انفراسٹرکچر چلائے تیزی سے ڈیلیور کر سکتے ہیں۔ ان زیادہ تر پراجیکٹس میں اصل پیچیدگی ٹیکنالوجی نہیں ہوتی — بلکہ چیک آؤٹ فلو، واٹس ایپ رابطے کے اختیارات، اور ڈیلیوری چارج کے قوانین کو یہاں کے اصل خریداری کے انداز کے مطابق درست کرنا ہوتا ہے۔`,
  },
  {
    slug: "flutter-vs-react-native-2026",
    title: "Flutter vs React Native, Our Honest 2026 Take",
    title_ur: "Flutter بمقابلہ React Native — ہماری ایماندارانہ رائے",
    date: "2026-02-20",
    excerpt:
      "We ship apps in both. Here's when we reach for each one, based on delivery projects rather than benchmarks.",
    excerpt_ur:
      "ہم دونوں میں ایپس بناتے ہیں۔ دیکھیں ہم کب کونسی ٹیکنالوجی چنتے ہیں — بینچ مارکس نہیں بلکہ اصل ڈیلیوری پراجیکٹس کی بنیاد پر۔",
    content: `We get asked which mobile framework to pick often enough that it's worth writing down our actual reasoning. Flutter tends to win when a client wants pixel-identical UI across iOS and Android and doesn't have an existing React codebase to share code with. React Native tends to win when the same team is already building a React web app and wants to reuse components, hooks, and business logic.

Neither is universally faster to ship. What actually moves timelines is how clear the client's requirements are before development starts, and how much of the design is already decided. That's true regardless of framework.`,
    content_ur: `ہم سے اکثر پوچھا جاتا ہے کہ کونسا موبائل فریم ورک منتخب کریں، اس لیے اپنی اصل سوچ لکھنا مناسب ہے۔ Flutter عام طور پر تب بہتر رہتا ہے جب کلائنٹ iOS اور Android پر بالکل ایک جیسا UI چاہتا ہو اور اس کے پاس شیئر کرنے کے لیے کوئی موجودہ React کوڈ بیس نہ ہو۔ React Native تب بہتر رہتا ہے جب وہی ٹیم پہلے سے React ویب ایپ بنا رہی ہو اور کمپوننٹس، ہکس، اور بزنس لاجک دوبارہ استعمال کرنا چاہتی ہو۔

کوئی بھی ہمیشہ تیزی سے ڈیلیور نہیں ہوتا۔ اصل چیز جو ٹائم لائن کو متاثر کرتی ہے وہ یہ ہے کہ کلائنٹ کی ضروریات ڈویلپمنٹ شروع ہونے سے پہلے کتنی واضح ہیں، اور ڈیزائن کتنا پہلے سے طے شدہ ہے۔ یہ بات فریم ورک سے قطع نظر درست رہتی ہے۔`,
  },
];

export const faqs = [
  {
    q: "How long does a typical project take?",
    a: "A simple business website usually takes 1-2 weeks. E-commerce platforms or mobile apps typically take 4-8 weeks depending on features and revisions.",
    category: "general",
  },
  {
    q: "Do you require full payment upfront?",
    a: "No. We work on a milestone basis — typically 40% to start, 30% at the midpoint demo, and 30% on final delivery.",
    category: "general",
  },
  {
    q: "Can you work with an existing codebase?",
    a: "Yes, we regularly take over existing React, Next.js, Laravel, and WordPress projects for bug fixes, new features, or full redesigns.",
    category: "general",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Every project includes 30 days of free bug-fix support after launch. Ongoing maintenance plans are available after that.",
    category: "general",
  },
  {
    q: "Which payment methods do you accept?",
    a: "Bank transfer and JazzCash/EasyPaisa for local clients; international clients can pay via bank wire or Payoneer.",
    category: "general",
  },
  {
    q: "How long until I see SEO results?",
    a: "Most sites start seeing measurable movement in rankings and organic traffic within 2-3 months, with more significant gains by month 4-6 depending on competition.",
    category: "seo",
  },
  {
    q: "What's the difference between the SEO Starter and SEO Growth packages?",
    a: "SEO Starter covers on-page fixes and Google Business Profile setup as a one-time engagement. SEO Growth adds a full technical SEO audit, Core Web Vitals optimization, and ongoing off-page link building.",
    category: "seo",
  },
  {
    q: "Do you guarantee a #1 Google ranking?",
    a: "No ethical SEO agency can guarantee a specific ranking — Google's algorithm is outside anyone's direct control. We focus on the on-page, technical, and off-page fundamentals that reliably move rankings and traffic in the right direction.",
    category: "seo",
  },
  {
    q: "Do I need a new website for SEO to work?",
    a: "Not necessarily. We start with an audit of your existing site and only recommend a rebuild if structural issues (like poor mobile performance or unfixable technical debt) are actually holding your rankings back.",
    category: "seo",
  },
  {
    q: "Is the AI chatbot actually 'AI', or just a script?",
    a: "It runs on a large language model trained on your business info and FAQs — not a fixed decision-tree script — so it can handle questions phrased in different ways, not just exact keyword matches.",
    category: "ai",
  },
  {
    q: "Will AI-generated content sound robotic?",
    a: "Every AI-assisted draft (ad copy, captions, chatbot replies) is reviewed and edited by our team before it goes live — AI drafts the first pass, a person makes sure it sounds like your brand.",
    category: "ai",
  },
  {
    q: "Can the AI chatbot replace my sales team?",
    a: "No — it's built to handle the repetitive first layer (FAQs, hours, pricing questions, lead capture) so your team spends time on qualified leads instead of answering the same questions all day.",
    category: "ai",
  },
  {
    q: "How is AI marketing automation priced?",
    a: "It's a monthly retainer, since it covers ongoing ad copy generation, content calendar work, and campaign optimization rather than a one-time deliverable.",
    category: "ai",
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

// Only real projects go here — this section implies "trusted by" so it
// should never contain made-up company names.
export const clientLogos = [
  "Denim Locker",
  "Dawra'z Collection",
  "NRE Invertoes",
  "Khaliqia Global Foods",
  "Coindom",
  "Health Hub Gym",
  "Snkr Hub",
  "E-Learning Online",
  "My Chef",
  "Gym Application",
  "Food Application",
  "Ambulance Booking",
  "Kicksrs Football",
  "Kickers Football News",
  "zareon",
  "BholaJee Farbics ",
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
