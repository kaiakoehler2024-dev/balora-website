import { Star, BadgeCheck } from "lucide-react";

import { Review } from "@/lib/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-coconut p-6">
      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < review.rating ? "fill-accent text-accent" : "fill-line text-line"
            }`}
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
        "{review.quote}"
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <div>
          <p className="flex items-center gap-1 text-sm font-semibold text-ink">
            {review.name}
            {review.verified && (
              <BadgeCheck className="h-4 w-4 text-accent" aria-label="Verified buyer" />
            )}
          </p>
          <p className="text-xs text-ink-soft">
            {review.location} · {review.product}
          </p>
        </div>
        <p className="text-xs text-ink-soft">{review.date}</p>
      </div>
    </div>
  );
}
