"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";

import { useCart } from "@/lib/cart-context";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { productColorClass } from "@/lib/colors";
import { getProductBySlug } from "@/lib/products";
import { computeShippingCents } from "@/lib/pricing";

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

export function CartDrawer() {
  const { lines, isOpen, closeCart, updateQuantity, removeLine, subtotalCents } =
    useCart();
  const onetimeSubtotalCents = lines
    .filter((l) => l.purchaseType === "onetime")
    .reduce((sum, l) => sum + l.unitPriceCents * l.quantity, 0);
  const shippingCents = computeShippingCents(lines, onetimeSubtotalCents);

  return (
    <Drawer open={isOpen} onClose={closeCart} title={`Cart (${lines.length})`}>
      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <p className="font-semibold text-xl text-ink">Your cart is empty</p>
          <p className="text-sm text-ink-soft">
            Add a formula and it'll show up here.
          </p>
          <Button asChild onClick={closeCart}>
            <Link href="/shop">Shop BALORA</Link>
          </Button>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-4 py-5">
                <div
                  className={`h-16 w-16 shrink-0 rounded-xl ${productColorClass(
                    line.color
                  )}`}
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-base leading-tight text-ink">
                        {line.productName}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-soft">
                        {line.variantLabel}
                      </p>
                      <p className="mt-0.5 text-xs uppercase tracking-wide text-accent">
                        {line.purchaseType === "subscribe"
                          ? discountLabel(line)
                          : "One-time purchase"}
                      </p>
                    </div>
                    <button
                      onClick={() => removeLine(line.key)}
                      aria-label={`Remove ${line.productName}`}
                      className="rounded-full p-1 text-ink-soft transition-colors hover:bg-accent-soft hover:text-ink"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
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
                      <span className="w-4 text-center text-sm font-medium">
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
                    <p className="font-medium text-ink">
                      {formatPrice(line.unitPriceCents * line.quantity)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-line px-6 py-6">
            <div className="flex items-center justify-between text-sm text-ink-soft">
              <span>Subtotal</span>
              <span className="text-base font-semibold text-ink">
                {formatPrice(subtotalCents)}
              </span>
            </div>
            <p className="mt-1 text-xs text-ink-soft">
              {shippingCents === 0
                ? "Ships free."
                : `+ ${formatPrice(shippingCents)} shipping, free with any Subscribe & Save item.`}
            </p>
            <Button asChild size="lg" className="mt-4 w-full" onClick={closeCart}>
              <Link href="/cart">View Cart & Checkout</Link>
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
