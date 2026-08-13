import { CartLine } from "./types";

/** Standard recurring subscription discount, applied every subscribe order. */
export const SUBSCRIBE_DISCOUNT = 0.2;

/** Additional discount stacked on top of SUBSCRIBE_DISCOUNT for a customer's first subscribe order only. */
export const FIRST_ORDER_EXTRA_DISCOUNT = 0.1;

/** Flat shipping fee for one-time-purchase orders under the free-shipping threshold. */
export const ONE_TIME_SHIPPING_CENTS = 699;

/** One-time orders at or above this subtotal ship free. Subscriptions always ship free regardless of subtotal. */
export const FREE_SHIPPING_THRESHOLD_CENTS = 5000;

const FIRST_ORDER_STORAGE_KEY = "balora-first-order-used";

export function getSubscribePriceCents(
  listPriceCents: number,
  discountRate: number = SUBSCRIBE_DISCOUNT
) {
  return Math.round(listPriceCents * (1 - discountRate));
}

export function getFirstOrderPriceCents(
  listPriceCents: number,
  discountRate: number = SUBSCRIBE_DISCOUNT
) {
  return Math.round(
    listPriceCents * (1 - discountRate) * (1 - FIRST_ORDER_EXTRA_DISCOUNT)
  );
}

/**
 * True until the customer completes a checkout containing a subscribe line, at which point
 * markFirstOrderUsed() flips this permanently (per browser/localStorage) so the welcome
 * offer only ever applies once — matching the "first subscription order only" rule.
 */
export function isFirstOrderEligible(): boolean {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(FIRST_ORDER_STORAGE_KEY) !== "true";
}

export function markFirstOrderUsed() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(FIRST_ORDER_STORAGE_KEY, "true");
}

/**
 * Subscriptions always ship free. One-time-only orders under the free-shipping threshold
 * pick up the flat fee; mixed carts (any subscribe line present) ship free on the whole order.
 */
export function computeShippingCents(
  lines: Pick<CartLine, "purchaseType">[],
  onetimeSubtotalCents: number
): number {
  if (lines.length === 0) return 0;
  const hasSubscribeLine = lines.some((l) => l.purchaseType === "subscribe");
  if (hasSubscribeLine) return 0;
  return onetimeSubtotalCents < FREE_SHIPPING_THRESHOLD_CENTS
    ? ONE_TIME_SHIPPING_CENTS
    : 0;
}
