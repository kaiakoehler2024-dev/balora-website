"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { CartLine, PurchaseType } from "./types";
import {
  SUBSCRIBE_DISCOUNT,
  getSubscribePriceCents,
  getFirstOrderPriceCents,
  isFirstOrderEligible,
} from "./pricing";

export { SUBSCRIBE_DISCOUNT };

interface AddToCartInput {
  productSlug: string;
  variantId: string;
  productName: string;
  variantLabel: string;
  color: string;
  purchaseType: PurchaseType;
  /** List (one-time) price for this variant — subscribe pricing is derived from this. */
  unitPriceCents: number;
  /** Overrides SUBSCRIBE_DISCOUNT for this product (e.g. a bundle's deeper discount). */
  subscribeDiscountRate?: number;
  quantity?: number;
}

interface CartContextValue {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (input: AddToCartInput) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  lineCount: number;
  subtotalCents: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "balora-cart-v1";

function lineKey(productSlug: string, variantId: string, purchaseType: PurchaseType) {
  return `${productSlug}__${variantId}__${purchaseType}`;
}

function priceForLine(
  listPriceCents: number,
  purchaseType: PurchaseType,
  discountRate: number
) {
  if (purchaseType !== "subscribe") return listPriceCents;
  return isFirstOrderEligible()
    ? getFirstOrderPriceCents(listPriceCents, discountRate)
    : getSubscribePriceCents(listPriceCents, discountRate);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const addToCart = (input: AddToCartInput) => {
    const key = lineKey(input.productSlug, input.variantId, input.purchaseType);
    const qty = input.quantity ?? 1;
    const discountRate = input.subscribeDiscountRate ?? SUBSCRIBE_DISCOUNT;
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) =>
          l.key === key ? { ...l, quantity: l.quantity + qty } : l
        );
      }
      return [
        ...prev,
        {
          key,
          productSlug: input.productSlug,
          variantId: input.variantId,
          productName: input.productName,
          variantLabel: input.variantLabel,
          color: input.color,
          purchaseType: input.purchaseType,
          unitPriceCents: priceForLine(
            input.unitPriceCents,
            input.purchaseType,
            discountRate
          ),
          quantity: qty,
        },
      ];
    });
    setIsOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, quantity } : l))
    );
  };

  const removeLine = (key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  };

  const clearCart = () => setLines([]);

  const lineCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );
  const subtotalCents = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity * l.unitPriceCents, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{
        lines,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addToCart,
        updateQuantity,
        removeLine,
        clearCart,
        lineCount,
        subtotalCents,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
