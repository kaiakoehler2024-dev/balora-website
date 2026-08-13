import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center py-28 text-center sm:py-36">
      <p className="font-semibold text-7xl text-ink">404</p>
      <h1 className="mt-4 font-semibold text-2xl text-ink">
        This page doesn't exist.
      </h1>
      <p className="mt-2 text-ink-soft">
        Let's get you back to somewhere useful.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Back to Home</Link>
      </Button>
    </div>
  );
}
