import Link from "next/link";

import { Button } from "@/components/ui/button";

// Full-bleed looping background video (public/videos/hero-forest.mp4), sized to fill
// the entire viewport regardless of the header/announcement bar above it. object-cover
// crops to fill on every screen; the video's own framing keeps the key motion centered
// so that crop never cuts off the interesting part on narrow or ultra-wide viewports.
export function VideoSplash() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero-backdrop.webp"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero-forest.mp4" type="video/mp4" />
      </video>

      {/* Light dimming for a calmer, more cinematic feel. The button has its own
          solid fill, so this isn't load-bearing for text contrast. */}
      <div aria-hidden="true" className="absolute inset-0 bg-ink/20" />

      <div className="relative">
        <Button asChild size="lg">
          <Link href="/home">Shop BALORA</Link>
        </Button>
      </div>
    </section>
  );
}
