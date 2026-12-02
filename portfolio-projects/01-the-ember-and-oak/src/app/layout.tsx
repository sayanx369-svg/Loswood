import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-ember-and-oak-demo.vercel.app"),
  title: {
    default: "The Ember & Oak — Luxury Specialty Coffee House | Siliguri",
    template: "%s | The Ember & Oak",
  },
  description:
    "A luxury specialty coffee house concept in Siliguri, West Bengal. Explore single-origin brews, the Ember Signature Latte, artisan bakery pairings, and table reservations. Designed by Losewood.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "The Ember & Oak",
    title: "The Ember & Oak — A Ritual Worth Slowing Down For",
    description:
      "Luxury specialty coffee house concept experience designed by Losewood.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Ember & Oak — Luxury Specialty Coffee House",
    description:
      "A Ritual Worth Slowing Down For. Concept showcase designed by Losewood.",
  },
};

const cafeSchema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "The Ember & Oak (Concept Showcase)",
  description:
    "Luxury specialty coffee house concept experience in Siliguri, West Bengal, designed by Losewood.",
  servesCuisine: ["Specialty Coffee", "Darjeeling Tea", "Artisan Bakery"],
  priceRange: "₹100 - ₹270",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#17120F] font-sans text-[#F4E9DA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#C68B52] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[#17120F]"
        >
          Skip to main content
        </a>

        <MotionConfig reducedMotion="user">
          <Navbar />
          <main id="main-content" className="relative flex-1">
            {children}
          </main>
          <Footer />
        </MotionConfig>

        {/* Subtle full-page tactile warm grain overlay */}
        <div
          aria-hidden="true"
          className="ember-grain pointer-events-none fixed inset-0 z-40 opacity-[0.03]"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeSchema) }}
        />
      </body>
    </html>
  );
}
