import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { HOTEL_FACTS, ROOMS } from "@/lib/hotel-data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A09",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://fivearrowzhotel.com"),
  title: "Five Arrowz Hotel | Boutique Transit & Airport Hotel in Sakinaka, Mumbai",
  description:
    "Quiet, air-conditioned rooms and suites at Safed Pool, Andheri–Kurla Road, Sakinaka, close to Mumbai International Airport. 24-hour front desk, direct WhatsApp reservations, and airport pickup arrangement.",
  keywords: [
    "Five Arrowz Hotel",
    "Hotel near Mumbai International Airport",
    "Sakinaka hotel Mumbai",
    "Safed Pool hotel Andheri Kurla Road",
    "Mumbai airport transit hotel",
  ],
  openGraph: {
    title: "Five Arrowz Hotel — Sakinaka, Close to Mumbai International Airport",
    description:
      "Standard, Deluxe, and Family Suites on Andheri–Kurla Road, Sakinaka. 24-hour front desk for late arrivals and early flights.",
    type: "website",
    locale: "en_IN",
    siteName: "Five Arrowz Hotel",
    images: [
      {
        url: "/media/hero-poster.jpg",
        width: 1920,
        height: 1080,
        alt: "Five Arrowz Hotel entrance at blue-hour dusk in Sakinaka, Mumbai",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hotelJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_FACTS.name,
    description:
      "Boutique airport transit hotel in Sakinaka, Mumbai offering air-conditioned rooms and suites with a 24-hour front desk close to Mumbai International Airport.",
    telephone: ["+91-8779222831", "+91-9892399688"],
    email: HOTEL_FACTS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Ahuja Centre, Opp. Dattani Plaza, Safed Pool, Near MTNL, A-Kurla Road, Sakinaka",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400072",
      addressCountry: "IN",
    },
    hasMap: HOTEL_FACTS.mapsUrl,
    priceRange: "₹2,500 - ₹5,000",
    currenciesAccepted: "INR",
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "24-hour front desk",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Free Wi-Fi",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Air-conditioned rooms",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Airport pickup arrangement",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Restaurant and room service",
        value: true,
      },
    ],
    containsPlace: ROOMS.map((room) => ({
      "@type": "HotelRoom",
      name: room.name,
      description: room.description,
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: room.rateNumeric,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} dark`}
    >
      <body className="bg-obsidian text-ivory selection:bg-gold selection:text-obsidian min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-obsidian focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
