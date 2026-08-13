import Link from "next/link";
import type { Metadata } from "next";

import { products, categoryLabels } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { ProductCategory, ProductFormat } from "@/lib/types";

export const metadata: Metadata = {
  title: "Shop - BALORA",
  description:
    "Shop BALORA nootropics, creatine, electrolytes, and bundles. Every ingredient clinically dosed and disclosed.",
};

const categories: (ProductCategory | "all")[] = [
  "all",
  "nootropics",
  "creatine",
  "electrolytes",
  "bundles",
];

export default function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string; format?: string };
}) {
  const activeCategory = (searchParams.category as ProductCategory | "all") ?? "all";
  const activeFormat = searchParams.format as ProductFormat | undefined;

  const filtered = products.filter((p) => {
    const categoryMatch =
      activeCategory === "all" || p.category === activeCategory;
    const formatMatch = !activeFormat || p.formats.includes(activeFormat);
    return categoryMatch && formatMatch;
  });

  return (
    <div className="container py-14 sm:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <h1 className="font-semibold text-4xl text-ink sm:text-5xl">
            Shop BALORA
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            Five formulas, three categories, one dosing standard: at or above
            what the research used, disclosed in full on every page.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Link
            key={cat}
            href={cat === "all" ? "/shop" : `/shop?category=${cat}`}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === cat
                ? "border-ink bg-ink text-coconut"
                : "border-line text-ink-soft hover:border-line"
            )}
          >
            {cat === "all" ? "All Products" : categoryLabels[cat]}
          </Link>
        ))}
        {activeFormat && (
          <Link
            href={activeCategory === "all" ? "/shop" : `/shop?category=${activeCategory}`}
            className="rounded-full border border-accent bg-accent-soft px-4 py-2 text-sm font-medium text-accent"
          >
            Format: {activeFormat.replace("-", " ")} ✕
          </Link>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-ink-soft">
          No products match that filter yet.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <Reveal key={product.slug} delay={Math.min(i * 0.05, 0.3)}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
