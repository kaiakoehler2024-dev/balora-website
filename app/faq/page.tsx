import type { Metadata } from "next";
import Link from "next/link";

import { faqs } from "@/lib/faq";
import { Reveal } from "@/components/reveal";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQ - BALORA",
  description: "Answers to common questions about BALORA formulas, dosing, subscriptions, and certification.",
};

export default function FAQPage() {
  return (
    <div className="container py-14 sm:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <h1 className="font-semibold text-4xl text-ink sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-ink-soft">
            Can't find what you're looking for? Reach out and we'll get back
            to you directly.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mx-auto mt-14 max-w-3xl rounded-2xl bg-surface p-8 text-center">
          <p className="font-semibold text-xl text-ink">
            Still have questions?
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Wholesale or retail partnership questions belong on our{" "}
            <Link href="/wholesale" className="text-accent underline">
              Wholesale page
            </Link>
            . For everything else, reach us anytime.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
