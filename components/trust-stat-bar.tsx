import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";

const stats = [
  {
    value: "[TK]%",
    label: "of BALORA customers say they feel a difference within 2 weeks*",
  },
  {
    value: "[TK]%",
    label:
      "say BALORA's electrolyte formula doesn't spike their blood pressure*",
  },
  {
    value: "[TK]%",
    label: "would recommend BALORA to a friend managing perimenopause*",
  },
  {
    value: "Less than [TK]%",
    label: "of BALORA customers use our money-back guarantee*",
  },
];

export function TrustStatBar() {
  return (
    <section className="bg-ink py-24 text-coconut sm:py-32">
      <div className="container">
        <Reveal>
          <div className="max-w-xl">
            <Eyebrow light>The Proof</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Backed by the <Accent>numbers</Accent>.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="sm:px-4">
                <p className="text-4xl font-semibold text-coconut sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-coconut/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
        <p className="mt-12 max-w-2xl text-xs text-coconut/40">
          *Based on a BALORA customer survey of [N] respondents, [Month Year].
          Survey pending. Figures shown are placeholders.
        </p>
      </div>
    </section>
  );
}
