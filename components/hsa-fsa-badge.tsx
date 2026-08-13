import { CreditCard } from "lucide-react";

import { cn } from "@/lib/utils";

export function HsaFsaBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs text-ink-soft",
        className
      )}
    >
      <CreditCard className="h-3.5 w-3.5 shrink-0 text-accent" />
      HSA/FSA eligible: pay with pre-tax dollars via Truemed.
    </div>
  );
}
