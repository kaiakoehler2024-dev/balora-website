import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { MarqueeTicker } from "@/components/marquee-ticker";

// Self-hosted (not next/font/google) so the build doesn't depend on reaching Google
// Fonts/Fontshare at build time — these are fetched once and committed under public/fonts
// instead of fetched on every build.
const generalSans = localFont({
  src: [
    { path: "../public/fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/GeneralSans-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

// Accent-only serif italic — one emphasized word per headline, never body copy or UI chrome.
const fraunces = localFont({
  src: "../public/fonts/Fraunces-Italic-Variable.woff2",
  weight: "300 700",
  style: "italic",
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BALORA - Clinically Dosed Nootropics, Creatine & Electrolytes",
  description:
    "Clinically dosed. Fully disclosed. Formulated for the body you actually have. Nootropics, creatine, and electrolytes built for the body your doctor sets limits for.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${generalSans.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col bg-coconut font-sans text-ink antialiased">
        <CartProvider>
          <MarqueeTicker />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
