import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

export function ProductCarouselSection() {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="container">
        <Carousel>
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Shop</Eyebrow>
                <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
                  The full <Accent>lineup</Accent>.
                </h2>
                <p className="mt-2 max-w-lg text-ink-soft">
                  Six formulas across four categories, every one dosed and
                  disclosed the same way.
                </p>
              </div>
              <div className="hidden gap-2 sm:flex">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </div>
            </div>
          </Reveal>

          <CarouselContent className="mt-10">
            {products.map((product) => (
              <CarouselItem
                key={product.slug}
                className="basis-[85%] sm:basis-1/2 lg:basis-1/3"
              >
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex justify-center gap-2 sm:hidden">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
