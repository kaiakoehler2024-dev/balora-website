"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, ShoppingBag, User } from "lucide-react";

import { useCart } from "@/lib/cart-context";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/science", label: "Science" },
  { href: "/our-story", label: "Our Story" },
  { href: "/reviews", label: "Reviews" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const { lineCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-coconut/95 backdrop-blur">
      <div className="container flex h-20 items-center justify-between">
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-full p-2 text-ink transition-colors hover:bg-accent-soft lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        <Link href="/home" className="flex items-center" aria-label="BALORA home">
          <Image
            src="/logo-ink.png"
            alt="BALORA"
            width={160}
            height={40}
            priority
            className="h-7 w-auto lg:h-8"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden lg:inline-flex">
            <Link href="/shop">Shop All</Link>
          </Button>
          <Link
            href="/account"
            className="hidden rounded-full p-2 text-ink transition-colors hover:bg-accent-soft lg:inline-flex"
            aria-label="Account"
          >
            <User className="h-5 w-5" />
          </Link>
          <button
            onClick={openCart}
            className="relative rounded-full p-2 text-ink transition-colors hover:bg-accent-soft"
            aria-label={`Open cart, ${lineCount} items`}
          >
            <ShoppingBag className="h-5 w-5" />
            {lineCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-coconut">
                {lineCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="Menu"
        side="left"
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-line py-4 text-sm font-medium uppercase tracking-[0.12em] text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/account"
            onClick={() => setMobileOpen(false)}
            className="py-4 text-sm font-medium uppercase tracking-[0.12em] text-ink"
          >
            Account
          </Link>
        </nav>
      </Drawer>
    </header>
  );
}
