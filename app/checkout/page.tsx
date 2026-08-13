"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

import { useCart } from "@/lib/cart-context";
import { productColorClass } from "@/lib/colors";
import { formatPrice } from "@/lib/utils";
import { computeShippingCents, markFirstOrderUsed } from "@/lib/pricing";
import { getProductBySlug } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HsaFsaBadge } from "@/components/hsa-fsa-badge";
import { Reveal } from "@/components/reveal";

function randomOrderNumber() {
  return `BAL-${Math.floor(100000 + Math.random() * 900000)}`;
}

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

export default function CheckoutPage() {
  const { lines, subtotalCents, clearCart } = useCart();
  const [confirmed, setConfirmed] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const hasSubscription = lines.some((l) => l.purchaseType === "subscribe");
  const onetimeSubtotalCents = lines
    .filter((l) => l.purchaseType === "onetime")
    .reduce((sum, l) => sum + l.unitPriceCents * l.quantity, 0);
  const shippingCents = computeShippingCents(lines, onetimeSubtotalCents);
  const totalCents = subtotalCents + shippingCents;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: Truemed integration — route HSA/FSA-eligible line items through
    // Truemed's eligibility + payment flow here before order confirmation.
    setOrderNumber(randomOrderNumber());
    setConfirmed(true);
    if (hasSubscription) markFirstOrderUsed();
    clearCart();
  };

  if (confirmed) {
    return (
      <div className="container flex flex-col items-center py-20 text-center sm:py-28">
        <Reveal>
          <CheckCircle2 className="mx-auto h-14 w-14 text-accent" />
          <h1 className="mt-6 font-semibold text-4xl text-ink sm:text-5xl">
            Order Confirmed
          </h1>
          <p className="mt-3 text-ink-soft">
            Order <span className="font-medium text-ink">{orderNumber}</span>.
            This is a styled preview screen. No payment was processed.
          </p>
          {hasSubscription && (
            <p className="mx-auto mt-4 max-w-md text-sm text-ink-soft">
              One or more items in this order are set to subscribe & save.
              Manage cadence, quantity, or cancel anytime from your{" "}
              <Link href="/account" className="text-accent underline">
                account
              </Link>
              .
            </p>
          )}
          <div className="mt-8 flex justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/shop">Continue Shopping</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/account">Manage Subscription</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container flex flex-col items-center py-24 text-center">
        <h1 className="font-semibold text-3xl text-ink">
          There's nothing to check out yet
        </h1>
        <Button asChild size="lg" className="mt-6">
          <Link href="/shop">Shop BALORA</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-14 sm:py-20">
      <Reveal>
        <h1 className="font-semibold text-4xl text-ink sm:text-5xl">Checkout</h1>
        <p className="mt-3 text-ink-soft">
          Preview checkout: no payment gateway is connected. Submitting
          generates a styled order confirmation only.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <Reveal delay={0.05}>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="font-semibold text-xl text-ink">Contact</h2>
              <div className="mt-4">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required className="mt-1.5" />
              </div>
            </div>

            <div>
              <h2 className="font-semibold text-xl text-ink">
                Shipping Address
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" required className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input id="state" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="zip">ZIP code</Label>
                  <Input id="zip" required className="mt-1.5" />
                </div>
              </div>
            </div>

            <HsaFsaBadge />

            <Button type="submit" size="lg" className="w-full">
              Place Order: {formatPrice(totalCents)}
            </Button>
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line p-6 sm:p-7">
            <h2 className="font-semibold text-xl text-ink">Order Summary</h2>
            <ul className="mt-5 space-y-4">
              {lines.map((line) => (
                <li key={line.key} className="flex items-center gap-3">
                  <div
                    className={`h-12 w-12 shrink-0 rounded-lg ${productColorClass(
                      line.color
                    )}`}
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink">
                      {line.productName}{" "}
                      <span className="text-ink-soft">×{line.quantity}</span>
                    </p>
                    <p className="text-xs text-ink-soft">
                      {line.purchaseType === "subscribe"
                        ? discountLabel(line)
                        : "One-time"}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-ink">
                    {formatPrice(line.unitPriceCents * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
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
            </div>
            <div className="mt-4 flex justify-between border-t border-line pt-4 font-semibold text-lg text-ink">
              <span>Total</span>
              <span>{formatPrice(totalCents)}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
