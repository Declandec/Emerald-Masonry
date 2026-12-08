import type { Metadata } from "next";
import { Poppins, Uncial_Antiqua } from "next/font/google";
import "./globals.css";
import { localBusinessNode } from "@/lib/schema";

const poppins = Poppins({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const uncialAntiqua = Uncial_Antiqua({
  variable: "--font-uncial",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Emerald Masonry LLC | Tuckpointing & Masonry Repair Chicagoland",
  description:
    "Tuckpointing, chimney repair and brick restoration for Chicagoland homes and commercial buildings. Family-owned, led by career masons. Licensed, bonded & insured. Free estimates: (708) 288-1696.",
  keywords: [
    "masonry contractor Chicago suburbs",
    "chimney repair Chicagoland",
    "residential tuckpointing Chicago",
    "commercial masonry contractor Chicago",
    "tuckpointing Chicago IL",
    "insurance restoration masonry Chicago",
    "brick restoration Chicagoland",
    "masonry contractor Cook County",
    "church masonry repair Chicago",
    "HOA masonry contractor Illinois",
    "property management masonry Chicago",
    "commercial tuckpointing Chicagoland",
    "parapet wall repair Chicago",
    "lintel replacement commercial building Chicago",
    "facade inspection and repair Chicago",
    "Chicago facade ordinance masonry repair",
    "condo association tuckpointing Chicago",
    "apartment building brick repair Chicago",
    "school masonry repair Chicago",
    "CMU block repair Chicago",
    "commercial masonry waterproofing Chicago",
    "masonry contractor for property managers Chicago",
    "brick repair Chicago suburbs",
    "masonry restoration DuPage County",
    "industrial masonry restoration Chicago",
  ],
  alternates: {
    canonical: "https://emeraldmasonryil.com",
  },
  openGraph: {
    title: "Emerald Masonry LLC | Tuckpointing & Masonry Repair Chicagoland",
    description:
      "Tuckpointing, chimney repair and brick restoration across Chicagoland — for homeowners, property managers, HOAs, churches and schools. Family-owned, licensed, bonded & insured.",
    type: "website",
    locale: "en_US",
    url: "https://emeraldmasonryil.com",
    images: [
      {
        url: "https://emeraldmasonryil.com/images/work/commercial-warehouse-tuckpointing.webp",
        width: 1200,
        height: 630,
        alt: "Emerald Masonry LLC — Commercial Masonry Contractor Chicagoland",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${uncialAntiqua.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        {/* JSON-LD Structured Data — canonical LocalBusiness entity (see src/lib/schema.ts) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              ...localBusinessNode(),
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
