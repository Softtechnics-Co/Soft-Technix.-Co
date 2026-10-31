import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThreeBackground from "@/components/ThreeBackground";
import WhatsAppButton from "@/components/WhatsAppButton";
import LiveChatWidget from "@/components/LiveChatWidget";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import CookieConsent from "@/components/CookieConsent";
import SplashScreen from "@/components/SplashScreen";
import Analytics from "@/components/Analytics";
import MetaPixel from "@/components/MetaPixel";

const SITE_URL = "https://www.softtechnix.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  title: {
    default: "Soft-Technix — Software, Web, Mobile & Design Agency in Karachi",
    template: "%s | Soft-Technix",
  },
  description:
    "Softtechnix is a Karachi-based software agency delivering web development, mobile apps, and graphic design for local and international clients.",
  keywords: [
    "software house Karachi",
    "web development Pakistan",
    "mobile app development Karachi",
    "Next.js development agency",
    "graphic design Karachi",
    "software agency Pakistan",
  ],
  robots: { index: true, follow: true },
  // Google Search Console "HTML tag" verification method — an alternative to
  // the DNS TXT record method. Paste the token Search Console gives you (just
  // the value, not the full <meta> tag) into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  // in your .env / hosting env vars. Leaving it unset omits the tag entirely.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
  alternates: {
    canonical: SITE_URL,
    types: { "application/rss+xml": `${SITE_URL}/rss.xml` },
  },
  openGraph: {
    title: "Soft-Technix — Software, Web, Mobile & Design Agency in Karachi",
    description:
      "Karachi-based software agency delivering web, mobile, and design projects for local and international clients.",
    url: SITE_URL,
    siteName: "Soft-Technix",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soft-Technix — Software, Web, Mobile & Design Agency in Karachi",
    description:
      "Karachi-based software agency delivering web, mobile, and design projects for local and international clients.",
    images: ["/og-image.png"],
  },
};

// LocalBusiness schema — this is what powers "local SEO": Google can surface
// this in local map packs / knowledge panels once the business is also
// verified on Google Business Profile (see SETUP.md for that step).
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Soft-Technix",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description:
    "Software, web, mobile and graphic design agency serving local and international clients.",
  email: "softtechnics.co@gmail.com",
  telephone: "+92-315-1133634",
  priceRange: "PKR 7,600 - PKR 150,000",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.8607,
    longitude: 67.0011,
  },
  areaServed: [
    { "@type": "City", name: "Karachi" },
    { "@type": "Country", name: "Pakistan" },
    { "@type": "Place", name: "Worldwide (remote)" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "11:00",
      closes: "17:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/profile.php?id=61553570960175",
    "https://www.instagram.com/softtechnics.co/",
    "https://github.com/Softtechnics-Co",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Sans:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Gurmukhi:wght@400;600;700&family=Noto+Sans+Bengali:wght@400;600;700&family=Noto+Sans+Gujarati:wght@400;600;700&family=Noto+Sans+Tamil:wght@400;600;700&family=Noto+Sans+Telugu:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&family=Noto+Sans+JP:wght@400;600;700&family=Noto+Sans+KR:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Analytics />
        <MetaPixel />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-violet focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <CurrencyProvider>
          <LanguageProvider>
          <ThreeBackground />
          <Header />
          <main id="main-content" className="min-h-[60vh]">{children}</main>
          <Footer />
          <WhatsAppButton />
          <LiveChatWidget />
          <ExitIntentPopup />
          <CookieConsent />
          <SplashScreen />
          </LanguageProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
