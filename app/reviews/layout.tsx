import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reviews - BALORA",
  description: "What BALORA customers are saying, by product.",
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
