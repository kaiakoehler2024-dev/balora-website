import Link from "next/link";
import { Star } from "lucide-react";

import { reviews } from "@/lib/reviews";
import { ReviewCard } from "@/components/review-card";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

export function ReviewsCarouselSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container">
        <Carousel>
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Reviews</Eyebrow>
                <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
                  What customers are <Accent>saying</Accent>.
                </h2>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-ink">
                    [TK] average rating
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-soft">
                  [TK] placeholder testimonials pending real customer
                  reviews.
                </p>
              </div>
              <div className="hidden gap-2 sm:flex">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </div>
            </div>
          </Reveal>

          <CarouselContent className="mt-10">
            {reviews.map((review) => (
              <CarouselItem
                key={review.name}
                className="basis-[88%] sm:basis-1/2 lg:basis-1/3"
              >
                <ReviewCard review={review} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="mt-10 text-center">
          <Button asChild variant="outline">
            <Link href="/reviews">Read All Reviews</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
