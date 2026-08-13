import { ShieldCheck } from "lucide-react";

export function GuaranteeCallout() {
  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border border-accent/20 bg-accent-soft p-6 sm:flex-row sm:items-center sm:p-7">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-coconut">
        <ShieldCheck className="h-6 w-6 text-accent" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-lg font-semibold text-ink">
          60-Day Money-Back Guarantee
        </p>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
          Try it. If it's not right for you, we don't want your money: full
          refund, no questions, within 60 days.
        </p>
      </div>
    </div>
  );
}
