import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-ink text-coconut",
        accent: "border-transparent bg-accent text-coconut",
        // Reserved for scarcity/urgency moments only — cap at one badge per screen.
        clay: "border-transparent bg-clay text-coconut",
        outline: "border-line text-ink normal-case tracking-normal",
        soft: "border-transparent bg-accent-soft text-ink normal-case tracking-normal",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
