import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wholesale & Retailers - BALORA",
  description:
    "Carry BALORA at your studio, clinic, or workplace wellness program.",
};

export default function WholesaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
