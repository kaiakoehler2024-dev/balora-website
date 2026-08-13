"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";

import { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { SUBSCRIBE_DISCOUNT } from "@/lib/pricing";
import { useFirstOrderEligible } from "@/lib/use-first-order-eligible";
import { productColorClass } from "@/lib/colors";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Disclaimer } from "@/components/disclaimer";
import { IngredientTable } from "@/components/ingredient-table";
import { QuantityStepper } from "@/components/quantity-stepper";
import { PricingLadder } from "@/components/pricing-ladder";
import { HsaFsaBadge } from "@/components/hsa-fsa-badge";
import { GuaranteeCallout } from "@/components/guarantee-callout";
import { Reveal } from "@/components/reveal";
import { categoryLabels, getProductBySlug } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const firstOrderEligible = useFirstOrderEligible();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [purchaseType, setPurchaseType] = useState<"subscribe" | "onetime">(
    "subscribe"
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const discountRate = product.subscribeDiscountOverride ?? SUBSCRIBE_DISCOUNT;
  const unitPriceCents =
    purchaseType === "subscribe"
      ? Math.round(
          variant.priceCents *
            (1 - discountRate) *
            (firstOrderEligible ? 0.9 : 1)
        )
      : variant.priceCents;

  const bundleComponents = product.bundleProductSlugs
    ?.map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));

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
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="container py-10 sm:py-16">
      <nav className="text-xs text-ink-soft">
        <Link href="/shop" className="hover:text-ink">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div
            className={cn(
              "aspect-square w-full rounded-3xl",
              productColorClass(product.color)
            )}
            role="img"
            aria-label={`${product.name} placeholder product image, ${product.formatLabel}`}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{categoryLabels[product.category]}</Badge>
              {product.flagship && <Badge variant="accent">Flagship</Badge>}
              {product.isBundle && <Badge variant="clay">Best Value</Badge>}
            </div>
            <h1 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-lg text-ink-soft">{product.tagline}</p>
            <p className="mt-5 border-l-2 border-accent pl-4 text-xl italic leading-snug text-ink">
              {product.positioningLine}
            </p>
            <p className="mt-5 leading-relaxed text-ink-soft">
              {product.description}
            </p>
            {bundleComponents && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {bundleComponents.map((c) => (
                  <li key={c.slug}>
                    <Badge variant="soft">{c.shortName}</Badge>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs uppercase tracking-wide text-ink-soft">
              {product.formatLabel}
            </p>

            <div className="mt-8 border-t border-line pt-8">
              {product.variants.length > 1 && (
                <div className="mb-5">
                  <p className="mb-2 text-sm font-medium text-ink">Format</p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setVariantId(v.id)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm transition-colors",
                          variantId === v.id
                            ? "border-ink bg-ink text-coconut"
                            : "border-line text-ink-soft hover:border-line"
                        )}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <PricingLadder
                product={product}
                variant={variant}
                purchaseType={purchaseType}
                onPurchaseTypeChange={setPurchaseType}
                firstOrderEligible={firstOrderEligible}
                size="detail"
              />

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <QuantityStepper quantity={quantity} onChange={setQuantity} />
                <Button onClick={handleAdd} size="lg" className="flex-1 gap-2">
                  {added ? (
                    <>
                      <Check className="h-4 w-4" /> Added to Cart
                    </>
                  ) : (
                    `Add to Cart: ${formatPrice(unitPriceCents * quantity)}`
                  )}
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <p className="flex items-center gap-2 text-xs text-ink-soft">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  Batch-level Certificate of Analysis available by QR code on
                  every package.
                </p>
                <HsaFsaBadge />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-16">
          <GuaranteeCallout />
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-20">
          <h2 className="text-3xl font-semibold text-ink">
            Ingredients & Dosing
          </h2>
          <p className="mt-2 max-w-2xl text-ink-soft">
            Every active ingredient, shown next to the dose used in research,
            so you can verify the claim instead of just taking our word for it.
          </p>
          <div className="mt-8 space-y-10">
            {bundleComponents ? (
              bundleComponents.map((component) => (
                <div key={component.slug}>
                  <h3 className="mb-3 text-xl font-semibold text-ink">
                    {component.name}
                  </h3>
                  <IngredientTable ingredients={component.ingredients} />
                </div>
              ))
            ) : (
              <IngredientTable ingredients={product.ingredients} />
            )}
          </div>
        </div>
      </Reveal>

      <div className="mt-16">
        <Disclaimer />
      </div>
    </div>
  );
}
