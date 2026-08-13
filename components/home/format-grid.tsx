import Link from "next/link";
import { Pill, Package, Candy, GlassWater, Layers } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";

const formats = [
  { icon: Pill, label: "Capsules", href: "/shop?format=capsule" },
  { icon: Package, label: "Powder", href: "/shop?format=powder" },
  { icon: Candy, label: "Gummies", href: "/shop?format=gummies" },
  { icon: GlassWater, label: "Drink Mix", href: "/shop?format=drink-mix" },
  { icon: Layers, label: "Stick Packs", href: "/shop?format=stick-pack" },
];

export function FormatGrid() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container">
        <Reveal>
          <div className="text-center">
            <Eyebrow>Format</Eyebrow>
            <h2 className="mx-auto mt-3 max-w-lg text-3xl font-semibold text-ink sm:text-4xl">
              Find what works for <Accent>you</Accent>.
            </h2>
          </div>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {formats.map((format, i) => (
            <Reveal key={format.label} delay={i * 0.05}>
              <Link
                href={format.href}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-line px-4 py-8 text-center transition-colors hover:border-accent/40 hover:bg-accent-soft"
              >
                <format.icon
                  className="h-7 w-7 text-ink transition-colors group-hover:text-accent"
                  strokeWidth={1.5}
                />
                <span className="text-sm font-medium text-ink">
                  {format.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
