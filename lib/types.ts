export type ProductCategory = "nootropics" | "creatine" | "electrolytes" | "bundles";

export type ProductFormat = "capsule" | "powder" | "gummies" | "drink-mix" | "stick-pack";

export interface Ingredient {
  name: string;
  dose: string;
  note: string;
  studyDose: string;
  baloraDose: string;
  atOrAboveStudy: boolean;
}

export interface ProductVariant {
  id: string;
  label: string;
  /** List (one-time-purchase) price. Subscribe pricing is always derived from this via lib/pricing. */
  priceCents: number;
  servings: number;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  formats: ProductFormat[];
  tagline: string;
  positioningLine: string;
  description: string;
  formatLabel: string;
  color: string;
  variants: ProductVariant[];
  ingredients: Ingredient[];
  caffeine: "none" | "optional" | "contains";
  featured?: boolean;
  flagship?: boolean;
  /** Multi-product bundle (e.g. The BALORA Stack) — ingredients live on the component products, not here. */
  isBundle?: boolean;
  bundleProductSlugs?: string[];
  /** Overrides the standard SUBSCRIBE_DISCOUNT rate for this product (e.g. a deeper bundle discount). */
  subscribeDiscountOverride?: number;
}

export interface Advisor {
  name: string;
  credential: string;
  initials: string;
}

export interface Review {
  name: string;
  location: string;
  rating: number;
  quote: string;
  product: string;
  date: string;
  verified: boolean;
}

export type PurchaseType = "subscribe" | "onetime";

export interface CartLine {
  key: string;
  productSlug: string;
  variantId: string;
  productName: string;
  variantLabel: string;
  color: string;
  purchaseType: PurchaseType;
  unitPriceCents: number;
  quantity: number;
}
