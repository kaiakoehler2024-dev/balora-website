"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";

import { useCart } from "@/lib/cart-context";
import { productColorClass } from "@/lib/colors";
import { formatPrice } from "@/lib/utils";
import { computeShippingCents } from "@/lib/pricing";
import { getProductBySlug } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

function discountLabel(line: {
  productSlug: string;
  variantId: string;
  unitPriceCents: number;
}): string {
  const product = getProductBySlug(line.productSlug);
  const variant = product?.variants.find((v) => v.id === line.variantId);
  if (!variant) return "Subscribe & Save";
  const percent = Math.round((1 - line.unitPriceCents / variant.priceCents) * 100);
  return `Subscribe & Save: ${percent}% off`;
}

export default function CartPage() {
  const { lines, updateQuantity, removeLine, subtotalCents } = useCart();
  const onetimeSubtotalCents = lines
    .filter((l) => l.purchaseType === "onetime")
    .reduce((sum, l) => sum + l.unitPriceCents * l.quantity, 0);
  const shippingCents = computeShippingCents(lines, onetimeSubtotalCents);
  const estimatedTotalCents = subtotalCents + shippingCents;

  if (lines.length === 0) {
    return (
      <div className="container flex flex-col items-center py-24 text-center">
        <h1 className="font-semibold text-3xl text-ink">Your cart is empty</h1>
        <p className="mt-3 text-ink-soft">
          Explore the lineup and add a formula to get started.
        </p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/shop">Shop BALORA</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-14 sm:py-20">
      <Reveal>
        <h1 className="font-semibold text-4xl text-ink sm:text-5xl">Your Cart</h1>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.7fr_1fr]">
        <Reveal delay={0.05}>
          <ul className="divide-y divide-line rounded-2xl border border-line">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-5 p-5 sm:p-6">
                <div
                  className={`h-24 w-24 shrink-0 rounded-xl sm:h-28 sm:w-28 ${productColorClass(
                    line.color
                  )}`}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-lg text-ink sm:text-xl">
                        {line.productName}
                      </p>
                      <p className="mt-0.5 text-sm text-ink-soft">
                        {line.variantLabel}
                      </p>
                      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-accent">
                        {line.purchaseType === "subscribe"
                          ? discountLabel(line)
                          : "One-time purchase"}
                      </p>
                    </div>
                    <button
                      onClick={() => removeLine(line.key)}
                      aria-label={`Remove ${line.productName}`}
                      className="rounded-full p-1.5 text-ink-soft transition-colors hover:bg-accent-soft hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3 rounded-full border border-line px-1 py-1">
                      <button
                        onClick={() =>
                          updateQuantity(line.key, line.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="rounded-full p-1.5 text-ink transition-colors hover:bg-accent-soft"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-medium">
                        {line.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(line.key, line.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="rounded-full p-1.5 text-ink transition-colors hover:bg-accent-soft"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="font-semibold text-xl text-ink">
                      {formatPrice(line.unitPriceCents * line.quantity)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line p-6 sm:p-7">
            <h2 className="font-semibold text-xl text-ink">Order Summary</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-ink-soft">
                <span>Subtotal</span>
                <span>{formatPrice(subtotalCents)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Shipping</span>
                <span>
                  {shippingCents === 0 ? "Free" : formatPrice(shippingCents)}
                </span>
              </div>
              {shippingCents > 0 && (
                <p className="text-xs text-ink-soft">
                  One-time orders under $50 add $6.99 shipping. Switch any
                  item to Subscribe & Save to ship free.
                </p>
              )}
            </div>
            <div className="mt-5 flex justify-between border-t border-line pt-5 font-semibold text-lg text-ink">
              <span>Estimated Total</span>
              <span>{formatPrice(estimatedTotalCents)}</span>
            </div>
            <Button asChild size="lg" className="mt-6 w-full">
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
            <p className="mt-4 text-center text-xs text-ink-soft">
              No payment is processed on this site. Checkout ends with a
              styled order summary for preview purposes.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
