"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Accent } from "@/components/accent";

export function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden sm:min-h-[72vh]">
      <Image
        src="/images/hero-backdrop.webp"
        alt="Two surfers wading through shallow water at golden hour, backlit beneath coconut palms"
        fill
        priority
        sizes="100vw"
        // Desktop: image was composed with palms/figures anchored toward the lower
        // portion of the frame, so "top" keeps that detail in the visible crop on
        // wide-but-short hero boxes instead of cropping down into empty sky.
        // Mobile: the hero box is much narrower than the image's native 21:9, so cover
        // crops hard on width — shift right of center so the surfers (and some palm)
        // stay in frame instead of centering on open water/sky.
        // TODO: consider a dedicated mobile crop of the hero backdrop for a tighter fit.
        className="object-cover object-[65%_30%] sm:object-[60%_20%] md:object-top"
      />

      {/* Lightens (not darkens) the text-safe upper-left zone, toward coconut, so the
          dark ink headline/subhead stay readable over the warm mid-tone palm silhouette
          — dark text needs a lighter backdrop, not a darker one. Palms/figures on the
          right and at the very bottom stay untouched. Taller on mobile: the headline
          wraps to 3 lines and the subhead sits much further down proportionally than on
          desktop, so a fixed-height overlay left the subhead sitting directly on the
          palm silhouette with no contrast assist — checked against the actual render,
          not assumed. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[85%] w-full sm:h-[70%] md:h-[55%] md:w-[65%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(237,227,214,0.55) 0%, rgba(237,227,214,0.4) 55%, rgba(237,227,214,0) 98%)",
        }}
      />

      <div className="container relative flex flex-col justify-center py-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs font-semibold uppercase tracking-[0.25em] text-ink"
        >
          Nootropics · Creatine · Electrolytes
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-3xl text-balance text-5xl font-semibold leading-[1.1] text-ink sm:text-6xl md:text-7xl"
        >
          Cognition. Creatine. <Accent>Electrolytes.</Accent>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-ink"
        >
          A blend of science and soul.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10"
        >
          <Button asChild size="lg">
            <Link href="/shop">Shop BALORA</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
