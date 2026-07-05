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
import Analytics from "@/components/Analytics";
import MetaPixel from "@/components/MetaPixel";

const SITE_URL = "https://www.softtechnix.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Soft-Technix — Software, Web, Mobile & Design Agency",
    template: "%s",
  },
  description:
    "Softtechnix delivers web, mobile, backend and graphic design projects for local and international clients.",
  openGraph: {
    title: "Soft-Technix — Software, Web, Mobile & Design Agency",
    description:
      "Softtechnix delivers web, mobile, backend and graphic design projects for local and international clients.",
    url: SITE_URL,
    siteName: "Soft-Technix",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soft-Technix — Software, Web, Mobile & Design Agency",
    description:
      "Softtechnix delivers web, mobile, backend and graphic design projects for local and international clients.",
    images: ["/og-image.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Soft-Technix",
  url: SITE_URL,
  description:
    "Software, web, mobile and graphic design agency serving local and international clients.",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61553570960175",
    "https://www.instagram.com/softtechnics.co/",
    "https://github.com/Softtechnics-Co",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <ThemeProvider>
          <CurrencyProvider>
          <LanguageProvider>
          <ThreeBackground />
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <WhatsAppButton />
          <LiveChatWidget />
          <ExitIntentPopup />
          </LanguageProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
