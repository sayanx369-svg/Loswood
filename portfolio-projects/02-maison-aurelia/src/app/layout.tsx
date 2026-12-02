import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Maison Aurelia — The Art of Fine Dining | Concept Showcase by Losewood",
  description:
    "An immersive contemporary European fine-dining concept website set in Kolkata, West Bengal, India. Showcase Project 02 crafted by digital agency Losewood.",
  keywords: [
    "Maison Aurelia",
    "Contemporary European Fine Dining",
    "Kolkata Concept Restaurant",
    "Losewood Digital Agency",
    "Luxury Hospitality Web Design",
  ],
  openGraph: {
    title: "Maison Aurelia — The Art of Fine Dining",
    description:
      "Where culinary artistry meets the poetry of an unforgettable evening. A luxury hospitality concept experience by Losewood.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/portfolio-cover.jpg",
        width: 1200,
        height: 675,
        alt: "Maison Aurelia candlelit fine dining experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Aurelia — The Art of Fine Dining",
    description:
      "Contemporary European fine dining concept showcase by Losewood.",
    images: ["/images/portfolio-cover.jpg"],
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
      className={`${cormorant.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="min-h-full bg-[#11100E] text-[#F1EBDD] antialiased">
        {children}
      </body>
    </html>
  );
}
