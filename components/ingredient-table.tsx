import { CheckCircle2, Info } from "lucide-react";

import { Ingredient } from "@/lib/types";

export function IngredientTable({ ingredients }: { ingredients: Ingredient[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <div className="hidden grid-cols-[1.4fr_0.6fr_1.6fr] gap-4 bg-accent-soft px-5 py-3 text-xs font-semibold uppercase tracking-wide text-ink-soft sm:grid">
        <span>Ingredient</span>
        <span>Dose</span>
        <span>Study dose vs. BALORA dose</span>
      </div>
      <div className="divide-y divide-line">
        {ingredients.map((ing) => (
          <div
            key={ing.name}
            className="grid gap-3 p-5 sm:grid-cols-[1.4fr_0.6fr_1.6fr] sm:items-center"
          >
            <div>
              <p className="text-base font-semibold text-ink">{ing.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {ing.note}
              </p>
            </div>
            <div className="text-sm font-semibold text-ink">{ing.dose}</div>
            <div
              className={`flex items-start gap-2 rounded-lg px-3 py-2.5 text-xs leading-relaxed ${
                ing.atOrAboveStudy
                  ? "bg-surface text-ink-soft"
                  : "bg-accent-soft text-ink-soft"
              }`}
            >
              {ing.atOrAboveStudy ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              ) : (
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              )}
              <span>
                <strong className="font-semibold">Clinical study dose:</strong>{" "}
                {ing.studyDose}
                <span className="mx-1.5 text-ink-soft">·</span>
                <strong className="font-semibold">BALORA dose:</strong>{" "}
                {ing.baloraDose}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
