import type { Metadata } from "next";
import { Archivo, DM_Sans, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/LocationAndFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { CartToast } from "@/components/CartToast";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://bun-theory-demo.vercel.app"
  ),
  title: {
    default: "BUN THEORY — Burgers, Reimagined. | Siliguri Concept",
    template: "%s | BUN THEORY",
  },
  description:
    "Big flavours. Better ingredients. No ordinary bites. Explore Bun Theory's gourmet burger menu, interactive Build Your Burger lab, cart, and demo checkout experience. Concept project designed by Losewood.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BUN THEORY",
    title: "BUN THEORY — Burgers, Reimagined.",
    description:
      "A bold gourmet burger brand experience featuring interactive menu discovery, custom burger building, shopping cart, and demo checkout by Losewood.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BUN THEORY — Burgers, Reimagined.",
    description:
      "Concept gourmet burger brand & ordering experience designed by Losewood.",
  },
};

const restaurantConceptSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Bun Theory (Concept Demonstration)",
  description:
    "Fictional gourmet burger restaurant concept in Siliguri, West Bengal, designed and developed by Losewood Digital Agency.",
  servesCuisine: ["Gourmet Burgers", "Sides", "Shakes"],
  priceRange: "₹99 - ₹449",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-[#0B0B0B] font-sans text-[#F5F0E6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#FFD447] focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-[#0B0B0B]"
        >
          Skip to main content
        </a>

        <MotionConfig reducedMotion="user">
          <CartProvider>
            <Navbar />
            <main id="main-content" className="relative flex-1">
              {children}
            </main>
            <Footer />
            <CartDrawer />
            <CheckoutModal />
            <CartToast />
          </CartProvider>
        </MotionConfig>

        <div
          aria-hidden="true"
          className="bun-grain pointer-events-none fixed inset-0 z-30 opacity-[0.028]"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantConceptSchema),
          }}
        />
      </body>
    </html>
  );
}
