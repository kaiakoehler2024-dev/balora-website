"use client";

import { Minus, Plus } from "lucide-react";

export function QuantityStepper({
  quantity,
  onChange,
}: {
  quantity: number;
  onChange: (q: number) => void;
}) {
  return (
    <div className="flex items-center gap-4 rounded-full border border-line px-2 py-1.5">
      <button
        onClick={() => onChange(Math.max(1, quantity - 1))}
        aria-label="Decrease quantity"
        className="rounded-full p-2 text-ink transition-colors hover:bg-accent-soft"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-5 text-center font-medium text-ink">{quantity}</span>
      <button
        onClick={() => onChange(quantity + 1)}
        aria-label="Increase quantity"
        className="rounded-full p-2 text-ink transition-colors hover:bg-accent-soft"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
