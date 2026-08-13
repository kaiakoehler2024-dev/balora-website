"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";

import { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { SUBSCRIBE_DISCOUNT } from "@/lib/pricing";
import { useFirstOrderEligible } from "@/lib/use-first-order-eligible";
import { productColorClass, categorySwatchClass } from "@/lib/colors";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PricingLadder } from "@/components/pricing-ladder";
import { categoryLabels } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const firstOrderEligible = useFirstOrderEligible();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [purchaseType, setPurchaseType] = useState<"subscribe" | "onetime">(
    "subscribe"
  );
  const [added, setAdded] = useState(false);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const discountRate = product.subscribeDiscountOverride ?? SUBSCRIBE_DISCOUNT;

  const handleAdd = () => {
    addToCart({
      productSlug: product.slug,
      variantId: variant.id,
      productName: product.name,
      variantLabel: variant.label,
      color: product.color,
      purchaseType,
      unitPriceCents: variant.priceCents,
      subscribeDiscountRate: discountRate,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-coconut">
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-square w-full"
      >
        {/* PLACEHOLDER: product-on-plain-background render — swap for real product photography */}
        <div
          className={`h-full w-full ${productColorClass(product.color)}`}
          role="img"
          aria-label={`${product.name} placeholder product image, ${product.formatLabel}`}
        />
        {product.isBundle && (
          <Badge variant="clay" className="absolute left-3 top-3">
            Best Value
          </Badge>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="text-lg font-semibold text-ink">{product.name}</h3>
        </Link>
        <p className="mt-1 text-sm text-ink-soft">{product.tagline}</p>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-soft">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${categorySwatchClass(
              product.category
            )}`}
            aria-hidden="true"
          />
          <span>
            {categoryLabels[product.category]} · {variant.servings}{" "}
            {product.formatLabel.toLowerCase().includes("stick pack")
              ? "Stick Packs"
              : "Servings"}
          </span>
        </div>

        {product.variants.length > 1 && (
          <select
            value={variantId}
            onChange={(e) => setVariantId(e.target.value)}
            className="mt-3 rounded-lg border border-line bg-coconut px-3 py-2 text-xs text-ink"
            aria-label={`${product.name} format`}
          >
            {product.variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        )}

        <div className="mt-4">
          <PricingLadder
            product={product}
            variant={variant}
            purchaseType={purchaseType}
            onPurchaseTypeChange={setPurchaseType}
            firstOrderEligible={firstOrderEligible}
            size="card"
          />
        </div>

        <Button onClick={handleAdd} className="mt-4 w-full gap-2">
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added
            </>
          ) : (
            "Add to Cart"
          )}
        </Button>
      </div>
    </div>
  );
}
