import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";

const benefits = [
  {
    name: "Cognition",
    href: "/shop/clarity",
    image: "/images/benefit-cognition-mushroom.png",
    imageAlt: "Macro photograph of layered, folding natural forms",
  },
  {
    name: "Strength",
    href: "/shop/creatine",
    image: "/images/benefit-strength-wood.png",
    imageAlt: "Macro photograph of warm, structural sculpted wood grain",
  },
  {
    name: "Balance",
    href: "/shop/balance",
    image: "/images/benefit-balance-passionfruit.png",
    imageAlt: "Extreme macro of fresh passion fruit split open",
  },
  {
    name: "Recovery",
    href: "/shop/recover",
    image: "/images/benefit-recovery-loungers.png",
    imageAlt: "Two canvas loungers resting in the shade of palm trees",
  },
];

export function BenefitGrid() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container">
        <Reveal>
          <div className="max-w-xl">
            <Eyebrow>Benefits</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
              Feel the difference <Accent>within</Accent>.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.name} delay={i * 0.08}>
              <Link href={benefit.href} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={benefit.image}
                    alt={benefit.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 23vw, 45vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 pt-10">
                    <p className="text-base font-semibold text-coconut">
                      {benefit.name}
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-coconut/80">
                      Shop {benefit.name}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
