import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ElliotChatProvider } from "@/components/chat/ElliotChatProvider";
import ElliotChatLauncher from "@/components/chat/ElliotChatLauncher";
import ScrollRevealInit from "@/components/ScrollRevealInit";
import { PRICING, SITE_URL } from "@/lib/site";
import TrackClicks from "@/components/site/TrackClicks";


// Fonts (Plus Jakarta Sans, IBM Plex Mono) are bundled via @fontsource in globals.css,
// so there is no request to Google Fonts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Elliot: the AI front office for real estate agencies",
    template: "%s · Elliot",
  },
  description:
    "Elliot is an AI real estate assistant that answers property enquiries day and night, qualifies buyers and renters, matches your listings and books viewings in your agents' calendars. Your agents stay in control.",
  keywords: [
    "AI for real estate agencies",
    "AI real estate assistant",
    "real estate automation software",
    "property enquiry management",
    "real estate lead qualification",
    "real estate appointment scheduling",
    "AI front office for estate agencies",
    "asystent AI dla biura nieruchomości",
  ],
  alternates: {
    canonical: "/",
    languages: { en: "/", pl: "/pl" },
  },
  openGraph: {
    title: "Elliot: turn more property enquiries into viewings",
    description:
      "The AI front office for real estate agencies. Elliot responds to enquiries, qualifies buyers and renters, matches properties and books viewings, so your agents can focus on closing deals.",
    url: SITE_URL,
    siteName: "Elliot",
    type: "website",
    locale: "en_GB",
    alternateLocale: ["pl_PL"],
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Elliot: Connect, Qualify, Book" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
    title: "Elliot: turn more property enquiries into viewings",
    description: "The AI front office for real estate agencies. Your agents stay in control.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

// Structured data: who we are, the site and the product with its starting
// price. No address, registration number, ratings or reviews, because none of
// those are published.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Elliot",
      url: SITE_URL,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      description: "The AI front office for real estate agencies.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Elliot",
      url: SITE_URL,
      inLanguage: ["en", "pl"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Elliot",
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "An AI front office for real estate agencies: answers property enquiries, qualifies buyers and renters, matches listings and books viewings.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/pricing`,
        priceCurrency: "EUR",
        price: PRICING.monthlyFrom,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: PRICING.monthlyFrom,
          priceCurrency: "EUR",
          unitText: "MONTH",
          valueAddedTaxIncluded: false,
        },
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <ElliotChatProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <ElliotChatLauncher />
          <ScrollRevealInit />
          <TrackClicks />
        </ElliotChatProvider>
      </body>
    </html>
  );
}
