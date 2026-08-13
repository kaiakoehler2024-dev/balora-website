// PLACEHOLDER: product-on-plain-background treatment (Pique-style) — swap for real
// product photography. All SKUs share the same restrained base/surface field by design;
// differentiation comes from the category dot + label on the card, not a bold background.
const gradients: Record<string, string> = {
  stack: "bg-gradient-to-br from-surface to-base",
  clarity: "bg-gradient-to-br from-surface to-base",
  creatine: "bg-gradient-to-br from-surface to-base",
  balance: "bg-gradient-to-br from-surface to-base",
  flow: "bg-gradient-to-br from-surface to-base",
  recover: "bg-gradient-to-br from-surface to-base",
};

export function productColorClass(color: string) {
  return gradients[color] ?? "bg-gradient-to-br from-surface to-base";
}

// Muted per-category swatch dot — used on ProductCard's "● Category · Servings" line.
// Deliberately not a "rainbow of category colors" (Pique's discipline) — just enough
// tonal variation within ink/accent to distinguish categories at a glance. No clay here:
// clay is reserved for scarcity/urgency moments only, capped at one per screen.
const categorySwatches: Record<string, string> = {
  nootropics: "bg-accent",
  creatine: "bg-ink-soft",
  electrolytes: "bg-ink",
  bundles: "bg-accent",
};

export function categorySwatchClass(category: string) {
  return categorySwatches[category] ?? "bg-accent";
}
