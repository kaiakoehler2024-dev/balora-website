"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { PartnersDrawer } from "@/components/partners-drawer";
import { Accent } from "@/components/accent";

const shopLinks = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=nootropics", label: "Nootropics" },
  { href: "/shop?category=creatine", label: "Creatine" },
  { href: "/shop?category=electrolytes", label: "Electrolytes" },
  { href: "/shop?category=bundles", label: "Bundles" },
];

const companyLinks = [
  { href: "/science", label: "Science & Transparency" },
  { href: "/our-story", label: "Our Story" },
  { href: "/wholesale", label: "Wholesale / Retailers" },
  { href: "/faq", label: "FAQ" },
  { href: "/reviews", label: "Reviews" },
];

const accountLinks = [
  { href: "/account", label: "Manage Subscription" },
  { href: "/account?action=cancel", label: "Cancel Subscription" },
  { href: "/cart", label: "Cart" },
];

export function Footer() {
  const [partnersOpen, setPartnersOpen] = useState(false);

  return (
    <footer className="border-t border-line bg-ink text-coconut">
      <div className="container py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Image
              src="/logo-base.png"
              alt="BALORA"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-coconut/70">
              A blend of science and <Accent>soul</Accent>.
            </p>
            <p className="mt-2 max-w-xs text-xs uppercase tracking-wide text-coconut/40">
              Feed your glow. Your body deserves the best.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-coconut/50">
              Shop
            </h3>
            <ul className="mt-4 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-coconut/80 transition-colors hover:text-coconut"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-coconut/50">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-coconut/80 transition-colors hover:text-coconut"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={() => setPartnersOpen(true)}
                  className="text-sm text-coconut/80 transition-colors hover:text-coconut"
                >
                  Partners & Creators
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-widest text-coconut/50">
              Account
            </h3>
            <ul className="mt-4 space-y-3">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={
                      link.label === "Cancel Subscription"
                        ? "text-sm font-semibold text-coconut underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-coconut/80"
                        : "text-sm text-coconut/80 transition-colors hover:text-coconut"
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-coconut/10 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-coconut/50">
            These statements have not been evaluated by the Food and Drug
            Administration. This product is not intended to diagnose, treat,
            cure, or prevent any disease.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-xs text-coconut/40 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} BALORA. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/faq" className="hover:text-coconut/70">
                Privacy Policy
              </Link>
              <Link href="/faq" className="hover:text-coconut/70">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      <PartnersDrawer
        open={partnersOpen}
        onClose={() => setPartnersOpen(false)}
      />
    </footer>
  );
}
