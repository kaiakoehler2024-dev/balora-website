const items = [
  "CLINICAL-THRESHOLD DOSING",
  "PUBLISHED BATCH TESTING",
  "THIRD-PARTY CERTIFIED",
  "LOW-SODIUM FORMULAS",
  "NO PROPRIETARY BLENDS",
];

export function MarqueeTicker() {
  const content = items.join("  ·  ") + "  ·  ";

  return (
    <div className="overflow-hidden bg-accent py-2.5">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <span className="px-4 text-xs font-semibold uppercase tracking-widest text-coconut sm:text-sm">
          {content.repeat(2)}
        </span>
        <span className="px-4 text-xs font-semibold uppercase tracking-widest text-coconut sm:text-sm" aria-hidden="true">
          {content.repeat(2)}
        </span>
      </div>
    </div>
  );
}
