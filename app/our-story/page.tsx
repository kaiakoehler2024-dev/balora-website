import type { Metadata } from "next";
import Image from "next/image";

import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";
import { AdvisorsSection } from "@/components/home/advisors-section";

export const metadata: Metadata = {
  title: "Our Story - BALORA",
  description:
    "Why BALORA exists: the nootropics and performance category was built for one kind of body. We built the one that goes with what creatine users actually look like now.",
};

export default function OurStoryPage() {
  return (
    <div className="py-20 sm:py-28">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Our Story</Eyebrow>
            <h1 className="mt-3 text-4xl font-semibold text-ink sm:text-5xl">
              Built for the body actually taking the{" "}
              <Accent>supplement</Accent>.
            </h1>
          </div>
        </Reveal>

        <div className="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-relaxed text-ink-soft">
          <Reveal>
            <p>
              BALORA exists because the entire nootropics and
              performance-supplement category was built for one kind of body
              and one kind of buyer: black bottles, neon labels, gym-bro
              copywriting, formulated, priced, and marketed for a 25-year-old
              chasing a PR, not for the person actually filling most
              prescriptions for creatine today.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p>
              Because that's the part the category missed: creatine, the
              single most researched supplement in sports science with decades
              of data behind it, is now most heavily adopted by women managing
              strength, bone density, and brain fog through perimenopause and
              menopause. Not powerlifters. Not bodybuilders. Women who noticed
              their focus slipping, their strength harder to hold onto, and
              went looking for something that actually helped.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative -mx-6 aspect-[16/9] overflow-hidden rounded-2xl sm:-mx-10 md:-mx-16">
              <Image
                src="/images/story-wood-soft.png"
                alt="Macro photograph of soft, warm sculpted wood grain"
                fill
                sizes="(min-width: 768px) 700px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p>
              They found the research. They just couldn't find a brand that
              was built around them. Every nootropic on the shelf assumed a
              stimulant tolerance built at a frat party. Every electrolyte mix
              assumed you wanted to max out sodium for a three-hour trail run,
              not stay within the range your cardiologist is comfortable with.
              The dosing was often a guess: a "proprietary blend" that
              wouldn't tell you if you were getting a clinical dose or a
              rounding error.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              So we did the thing that seemed obvious once we saw it clearly:
              built the nootropic brand, the electrolyte brand, and the
              creatine brand to go with the body that was already buying
              creatine. Same rigor the category is known for. None of the
              posturing. Every dose shown next to the study that justified it,
              every formula built with a sodium load, a caffeine level, and an
              ingredient list that a 45-year-old doesn't have to explain to
              her doctor before she starts.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="relative -mx-6 aspect-[16/9] overflow-hidden rounded-2xl sm:-mx-10 md:-mx-16">
              <Image
                src="/images/story-mushroom-alt.png"
                alt="Extreme close-up macro of layered, folding natural forms"
                fill
                sizes="(min-width: 768px) 700px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-2xl font-semibold text-ink">
              No one built the nootropic or electrolyte brand to go with it.
              So we <Accent>did</Accent>.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="container mt-20 sm:mt-28">
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-surface/40 p-8 sm:p-12">
            <Eyebrow>From Our Founder</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
              Meet <Accent>Kaia</Accent>.
            </h2>
            <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent-soft text-2xl font-semibold text-ink sm:h-20 sm:w-20 sm:text-3xl"
              >
                K
              </div>
              <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
                <p>
                  I&rsquo;m Kaia. I started BALORA because I kept running
                  into the same wall the women in this story did: a
                  supplement aisle that assumed I was training for a
                  powerlifting meet, not trying to hold onto my focus and my
                  strength through a stage of life nobody was building for.
                </p>
                <p>
                  Every formula here is one I&rsquo;d put my own name on:
                  dosed at the level the research actually supports,
                  disclosed in full, and built for the body it&rsquo;s going
                  to. Not a lifestyle. Not a stack for people who don&rsquo;t
                  need one. Just the thing I wished existed when I went
                  looking for it.
                </p>
                <p className="text-ink">
                  <span className="font-accent italic text-xl">- Kaia</span>,
                  Founder
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-24">
        <AdvisorsSection />
      </div>
    </div>
  );
}
