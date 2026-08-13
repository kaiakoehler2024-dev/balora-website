"use client";

import { Truck } from "lucide-react";

import { Product, ProductVariant, PurchaseType } from "@/lib/types";
import {
  SUBSCRIBE_DISCOUNT,
  FIRST_ORDER_EXTRA_DISCOUNT,
  ONE_TIME_SHIPPING_CENTS,
  FREE_SHIPPING_THRESHOLD_CENTS,
  getSubscribePriceCents,
  getFirstOrderPriceCents,
} from "@/lib/pricing";
import { formatPrice, cn } from "@/lib/utils";

interface PricingLadderProps {
  product: Product;
  variant: ProductVariant;
  purchaseType: PurchaseType;
  onPurchaseTypeChange: (type: PurchaseType) => void;
  firstOrderEligible: boolean;
  size?: "card" | "detail";
}

export function PricingLadder({
  product,
  variant,
  purchaseType,
  onPurchaseTypeChange,
  firstOrderEligible,
  size = "card",
}: PricingLadderProps) {
  const discountRate = product.subscribeDiscountOverride ?? SUBSCRIBE_DISCOUNT;
  const discountPercent = Math.round(discountRate * 100);
  const firstOrderPercent = Math.round(
    (1 - (1 - discountRate) * (1 - FIRST_ORDER_EXTRA_DISCOUNT)) * 100
  );

  const listPriceCents = variant.priceCents;
  const subscribePriceCents = getSubscribePriceCents(listPriceCents, discountRate);
  const firstOrderPriceCents = getFirstOrderPriceCents(listPriceCents, discountRate);
  const perServingCents = Math.round(subscribePriceCents / variant.servings);

  const isCard = size === "card";

  return (
    <div>
      <div
        className={cn(
          "grid grid-cols-2 gap-2",
          isCard ? "text-xs" : "gap-3 text-sm"
        )}
      >
        <button
          type="button"
          onClick={() => onPurchaseTypeChange("subscribe")}
          className={cn(
            "rounded-xl border text-left transition-colors",
            isCard ? "px-3 py-2" : "px-4 py-3",
            purchaseType === "subscribe"
              ? "border-ink bg-ink text-coconut"
              : "border-line text-ink hover:border-line"
          )}
        >
          <span
            className={cn(
              "block font-semibold uppercase tracking-wide",
              isCard ? "text-[11px]" : "text-xs"
            )}
          >
            Subscribe & Save
          </span>
          <span
            className={cn(
              "block",
              isCard ? "text-[10px]" : "text-xs",
              purchaseType === "subscribe" ? "text-coconut/70" : "text-ink-soft"
            )}
          >
            {discountPercent}% off, cancel anytime
          </span>
        </button>
        <button
          type="button"
          onClick={() => onPurchaseTypeChange("onetime")}
          className={cn(
            "rounded-xl border text-left transition-colors",
            isCard ? "px-3 py-2" : "px-4 py-3",
            purchaseType === "onetime"
              ? "border-ink bg-ink text-coconut"
              : "border-line text-ink hover:border-line"
          )}
        >
          <span
            className={cn(
              "block font-semibold uppercase tracking-wide",
              isCard ? "text-[11px]" : "text-xs"
            )}
          >
            One-Time Purchase
          </span>
          <span
            className={cn(
              "block",
              isCard ? "text-[10px]" : "text-xs",
              purchaseType === "onetime" ? "text-coconut/70" : "text-ink-soft"
            )}
          >
            No commitment
          </span>
        </button>
      </div>

      {purchaseType === "subscribe" ? (
        <div className={cn("mt-4", isCard && "mt-3")}>
          <div className="flex items-baseline gap-2">
            <span
              className={cn(
                "font-semibold text-ink",
                isCard ? "text-2xl" : "text-3xl"
              )}
            >
              {formatPrice(subscribePriceCents)}
            </span>
            <span className={cn("text-ink-soft line-through", isCard ? "text-xs" : "text-sm")}>
              {formatPrice(listPriceCents)}
            </span>
            <span className={cn("text-ink-soft", isCard ? "text-[11px]" : "text-sm")}>
              ({formatPrice(perServingCents)}/serving)
            </span>
          </div>

          <ul className={cn("mt-2 space-y-1", isCard ? "text-[11px]" : "text-sm")}>
            <li className="flex items-center gap-1.5 text-ink-soft">
              <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
              {discountPercent}% off every subscription order
            </li>
            {firstOrderEligible && (
              <li className="flex items-center gap-1.5 text-accent">
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                +{Math.round(FIRST_ORDER_EXTRA_DISCOUNT * 100)}% off your first
                box, first order: {formatPrice(firstOrderPriceCents)} (
                {firstOrderPercent}% off list)
              </li>
            )}
            <li className="flex items-center gap-1.5 text-ink-soft">
              <Truck className="h-3 w-3 shrink-0" />
              Always ships free
            </li>
          </ul>
        </div>
      ) : (
        <div className={cn("mt-4", isCard && "mt-3")}>
          <div className="flex items-baseline gap-2">
            <span
              className={cn(
                "font-semibold text-ink",
                isCard ? "text-2xl" : "text-3xl"
              )}
            >
              {formatPrice(listPriceCents)}
            </span>
            <span className={cn("text-ink-soft", isCard ? "text-[11px]" : "text-sm")}>
              ({formatPrice(Math.round(listPriceCents / variant.servings))}
              /serving)
            </span>
          </div>
          <p
            className={cn(
              "mt-2 flex items-center gap-1.5 text-ink-soft",
              isCard ? "text-[11px]" : "text-sm"
            )}
          >
            <Truck className="h-3 w-3 shrink-0" />
            Free shipping at {formatPrice(FREE_SHIPPING_THRESHOLD_CENTS)}+,
            otherwise {formatPrice(ONE_TIME_SHIPPING_CENTS)} shipping.
            Subscriptions always ship free.
          </p>
        </div>
      )}
    </div>
  );
}
