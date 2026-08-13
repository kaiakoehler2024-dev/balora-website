"use client";

import { products } from "@/lib/products";
import { IngredientTable } from "@/components/ingredient-table";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const flatIngredientProducts = products.filter((p) => !p.isBundle);

export function IngredientTransparency() {
  return (
    <section className="bg-ink py-24 text-coconut sm:py-32">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow light>Transparency</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Every ingredient. Every dose. No <Accent>exceptions</Accent>.
            </h2>
            <p className="mt-3 text-coconut/70">
              For every active ingredient in every formula, we show the dose
              used in research next to the dose in the bottle, so the claim
              is verifiable instead of just asserted.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-coconut p-2 text-ink sm:p-4">
            <Accordion type="single" collapsible defaultValue="clarity">
              {flatIngredientProducts.map((product) => (
                <AccordionItem key={product.slug} value={product.slug} className="px-4">
                  <AccordionTrigger>
                    <div className="flex flex-col items-start text-left">
                      <span>{product.name}</span>
                      <span className="mt-1 text-xs font-normal text-ink-soft">
                        {product.tagline}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <IngredientTable ingredients={product.ingredients} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
