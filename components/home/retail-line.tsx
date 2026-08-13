import { Reveal } from "@/components/reveal";

export function RetailLine() {
  return (
    <section className="border-y border-line bg-surface py-16">
      <div className="container">
        <Reveal>
          <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-ink-soft">
            BALORA is available direct, on Amazon, and in select boutique
            fitness studios, menopause and longevity clinics, and workplace
            wellness programs across the US.
          </p>
          <p className="mt-3 text-center text-xs text-ink-soft">
            [Placeholder: retail partner list will update as real partners
            are signed.]
          </p>
        </Reveal>
      </div>
    </section>
  );
}
