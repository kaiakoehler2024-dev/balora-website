import { advisors } from "@/lib/advisors";
import { AdvisorCard } from "@/components/advisor-card";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Accent } from "@/components/accent";

export function AdvisorsSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Advisors</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
              Backed by people who take this <Accent>seriously</Accent>.
            </h2>
            <p className="mt-3 text-ink-soft">
              Placeholder advisor roster. Real names and credentials to be
              confirmed before launch.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {advisors.map((advisor, i) => (
            <Reveal key={advisor.name + i} delay={i * 0.05}>
              <AdvisorCard advisor={advisor} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
