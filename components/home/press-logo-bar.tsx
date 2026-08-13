import { Reveal } from "@/components/reveal";

const placeholderLogos = [
  "[Press Logo]",
  "[Press Logo]",
  "[Press Logo]",
  "[Press Logo]",
  "[Press Logo]",
];

export function PressLogoBar() {
  return (
    <section className="border-b border-line bg-coconut py-10">
      <div className="container">
        <Reveal>
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            As seen in: TK
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {placeholderLogos.map((label, i) => (
              <div
                key={i}
                role="img"
                aria-label="Press logo placeholder"
                className="flex h-9 w-32 items-center justify-center rounded border border-dashed border-line text-[10px] font-medium uppercase tracking-wide text-ink-soft"
              >
                {label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
