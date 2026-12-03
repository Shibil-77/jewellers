import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://www.pakkarathjewels.com"; // CHANGE: your live domain, no trailing slash

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), // makes all relative URLs below absolute
  title: {
    default:
      "Pakkarath Jewellers Kottappalla | Gold & Silver Jewellery, Palakkad",
    template: "%s | Pakkarath Jewellers", // for future inner pages
  },
  description:
    "Pakkarath Jewellers, Kottappalla (Palakkad, Kerala). Trusted gold and silver jewellery since 1996. Explore necklaces, bangles, rings, earrings, and gold savings schemes.",
  keywords: [
    "Pakkarath Jewellers",
    "Pakkarath Jewellers Kottappalla",
    "gold jewellery Kottappalla",
    "jewellery shop Palakkad",
    "gold shop Kalikavu",
    "Pookottumpadam jewellery",
    "Kothakurussy jewellery",
    "gold savings scheme Kerala",
    "silver jewellery Kerala",
  ],
  alternates: { canonical: "/" },
  authors: [{ name: "Pakkarath Jewellers" }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Pakkarath Jewellers",
    locale: "en_IN",
    title: "Pakkarath Jewellers | Trusted Gold & Silver Jewellery",
    description:
      "Gold and silver jewellery from Kottappalla, crafted with purity and care. Established 1996.",
    // Add app/opengraph-image.png (1200x630) and Next.js wires it up automatically
  },
  twitter: {
    card: "summary_large_image",
    title: "Pakkarath Jewellers | Trusted Gold & Silver Jewellery",
    description:
      "Gold and silver jewellery from Kottappalla, crafted with purity and care.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // verification: { google: "PASTE_SEARCH_CONSOLE_CODE" }, // uncomment after adding site in Search Console
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}