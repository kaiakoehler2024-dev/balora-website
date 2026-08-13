"use client";

import { useState } from "react";
import { Star } from "lucide-react";

import { reviews } from "@/lib/reviews";
import { products } from "@/lib/products";
import { ReviewCard } from "@/components/review-card";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const filters = ["All", ...products.map((p) => p.name)];

export default function ReviewsPage() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? reviews : reviews.filter((r) => r.product === filter);

  const avg =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div className="container py-14 sm:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <h1 className="font-semibold text-4xl text-ink sm:text-5xl">
            Reviews
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            [TK] placeholder testimonials shown below, clearly marked,
            pending our first real customer review cycle.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-line p-6">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-5 w-5",
                  i < Math.round(avg)
                    ? "fill-accent text-accent"
                    : "fill-line text-line"
                )}
              />
            ))}
          </div>
          <p className="font-semibold text-2xl text-ink">{avg.toFixed(1)} / 5</p>
          <p className="text-sm text-ink-soft">
            based on {reviews.length} placeholder reviews. [TK real review
            count at launch]
          </p>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              filter === f
                ? "border-ink bg-ink text-coconut"
                : "border-line text-ink-soft hover:border-line"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((review, i) => (
          <Reveal key={review.name + i} delay={Math.min(i * 0.05, 0.3)}>
            <ReviewCard review={review} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
