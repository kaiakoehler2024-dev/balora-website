import type { Metadata } from "next";
import { FlaskConical, QrCode, ShieldCheck, ArrowRight } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Disclaimer } from "@/components/disclaimer";

export const metadata: Metadata = {
  title: "Science & Transparency - BALORA",
  description:
    "How BALORA dose, test, and certify every formula, and why we show the study dose next to our own.",
};

const pillars = [
  {
    icon: FlaskConical,
    title: "Dosed at or above the clinical study amount",
    copy: "For every active ingredient, in every formula, we show you the dose used in the research next to the dose in the bottle. If a formula is intentionally under a full clinical dose, like the convenience layers in BALORA Flow, we say so directly instead of burying it in a proprietary blend.",
  },
  {
    icon: QrCode,
    title: "Published batch-level testing",
    copy: "Every production run gets its own Certificate of Analysis, covering identity, potency, and contaminant screening. Scan the QR code on your package to pull up the COA for the exact batch you're holding, not a generic one for the product line.",
  },
  {
    icon: ShieldCheck,
    title: "Pursuing third-party sport certification",
    copy: "We're pursuing NSF Certified for Sport and Informed-Sport certification on our core products. Status: In progress · Target completion date TK. We'll update this page the moment either certification clears.",
  },
];

export default function SciencePage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl">
            <h1 className="font-semibold text-4xl text-ink sm:text-5xl">
              Science & Transparency
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              A dose means nothing without a reference point, and a
              certification means nothing if you can't verify it. Here's
              exactly how we handle both.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-2xl border border-line p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                  <pillar.icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
                </div>
                <h2 className="mt-5 font-semibold text-xl text-ink">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {pillar.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-20 bg-ink py-16 text-coconut sm:py-20">
        <div className="container">
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-2xl border border-coconut/15 bg-coconut/5 p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-coconut/50">
                Where BALORA sits in the category
              </p>
              <p className="mt-4 font-semibold text-2xl leading-snug sm:text-3xl">
                Most supplement brands disclose their ingredients, or they
                pursue third-party certification. Rarely both.
              </p>
              <p className="mt-5 leading-relaxed text-coconut/75">
                Full label transparency and rigorous sport-certification
                testing solve different problems: one tells you what's in
                the bottle, the other verifies it independently. We're
                building BALORA to do both at once, on every formula, from
                day one: study-dose comparisons on every ingredient panel,
                and NSF Certified for Sport / Informed-Sport certification
                underway across our core lineup.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container mt-20">
        <Reveal>
          <div className="grid gap-10 rounded-2xl border border-line p-8 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
            <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-ink to-accent sm:aspect-video lg:aspect-square">
              <QrCode className="h-16 w-16 text-coconut/70" strokeWidth={1} />
            </div>
            <div>
              <h2 className="font-semibold text-2xl text-ink sm:text-3xl">
                How to read your Certificate of Analysis
              </h2>
              <ol className="mt-5 space-y-4 text-sm leading-relaxed text-ink-soft">
                <li className="flex gap-3">
                  <span className="font-semibold text-lg text-accent">1</span>
                  <span>
                    Find the lot number printed on the bottom of your package
                    and the QR code next to it.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-lg text-accent">2</span>
                  <span>
                    Scan it and you'll land on the COA for that specific
                    production batch, not a generic product-level PDF.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-lg text-accent">3</span>
                  <span>
                    The COA shows identity confirmation, potency testing
                    against label claim, and screening for heavy metals,
                    microbials, and other contaminants.
                  </span>
                </li>
              </ol>
              <p className="mt-6 flex items-center gap-2 text-sm font-medium text-accent">
                COA lookup tool launching alongside our first production run
                <ArrowRight className="h-4 w-4" />
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          <Disclaimer />
        </div>
      </div>
    </div>
  );
}
