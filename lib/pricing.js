// Add real Stripe Payment Links here (create free at dashboard.stripe.com/payment-links)
// to let clients pay a deposit online. Leave as null to hide the "Pay Deposit" button.
export const pricingPlans = [
  {
    id: "website",
    name: "Website Development",
    price: 50000,
    unit: "PKR",
    tagline: "Full custom website built and delivered end-to-end.",
    stripeLink: null, // e.g. "https://buy.stripe.com/xxxxxxx"
    features: [
      "Custom responsive design",
      "Up to 5-6 pages",
      "Contact form integration",
      "Basic SEO setup",
      "1 month free support",
    ],
  },
  {
    id: "mobile",
    name: "Mobile Application",
    price: 150000,
    unit: "PKR",
    tagline: "Android & iOS app built with Flutter or React Native.",
    stripeLink: null, // e.g. "https://buy.stripe.com/xxxxxxx"
    features: [
      "Cross-platform (Android + iOS)",
      "Backend & database integration",
      "Admin panel (if required)",
      "Play Store / App Store submission support",
      "2 months free support",
    ],
    highlight: true,
  },
  {
    id: "software",
    name: "Software Development",
    price: 45000,
    unit: "PKR",
    tagline: "Custom business software / web application.",
    stripeLink: null, // e.g. "https://buy.stripe.com/xxxxxxx"
    features: [
      "Requirement analysis",
      "Custom backend & dashboard",
      "Database design",
      "Deployment included",
      "1 month free support",
    ],
  },
  {
    id: "design",
    name: "Logo & Figma Design",
    price: 7600,
    unit: "PKR",
    tagline: "Logo design plus complete Figma UI for website and mobile app.",
    stripeLink: null, // e.g. "https://buy.stripe.com/xxxxxxx"
    features: [
      "Custom logo design",
      "Website UI in Figma",
      "Mobile app UI in Figma",
      "2 revision rounds",
      "Source files included",
    ],
  },
];
