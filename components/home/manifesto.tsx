import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";

const beliefs = [
  <>
    Strength should feel like <Accent>yours</Accent>, not borrowed from a
    25-year-old&rsquo;s stack.
  </>,
  <>
    Clarity isn&rsquo;t a mood you chase. It&rsquo;s a system you can{" "}
    <Accent>measure</Accent>.
  </>,
  <>
    Recovery isn&rsquo;t a reward for suffering. It&rsquo;s the{" "}
    <Accent>baseline</Accent>.
  </>,
];

export function Manifesto() {
  return (
    <section className="bg-ink py-24 text-coconut sm:py-32">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow light>What We Believe</Eyebrow>
          </div>
        </Reveal>
        <div className="mx-auto mt-10 max-w-3xl space-y-8 text-center">
          {beliefs.map((belief, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-balance text-2xl font-medium leading-snug sm:text-3xl">
                {belief}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
