import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pakkarath Jewellers | പരിശുദ്ധ സ്വർണ്ണത്തിന്റെ പവിത്ര നാമം",
  description:
    "Pakkarath, established in 1996. Pakkarath Jewellers Kottappalla began its journey in 2006. Explore our gold jewellery collections and jewellery schemes.",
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
