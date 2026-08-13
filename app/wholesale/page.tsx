"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Building2, Stethoscope, Dumbbell } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const channels = [
  {
    icon: Dumbbell,
    title: "Boutique fitness studios",
    copy: "Retail-ready SKUs and staff-training materials for studios that want to sell what they recommend.",
  },
  {
    icon: Stethoscope,
    title: "Menopause & longevity clinics",
    copy: "Clinical-grade dosing documentation and COA access built for practices that need to stand behind what's on the shelf.",
  },
  {
    icon: Building2,
    title: "Workplace wellness programs",
    copy: "Bulk ordering and program-friendly packaging for employers building out a wellness benefit.",
  },
];

export default function WholesalePage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="container">
        <Reveal>
          <div className="max-w-2xl">
            <h1 className="font-semibold text-4xl text-ink sm:text-5xl">
              Wholesale & Retailers
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              BALORA is available direct, on Amazon, and in select boutique
              fitness studios, menopause and longevity clinics, and workplace
              wellness programs across the US. [Placeholder: retail partner
              list will update as real partners are signed.]
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-2xl border border-line p-6">
                <c.icon className="h-6 w-6 text-accent" strokeWidth={1.5} />
                <h3 className="mt-4 font-semibold text-lg text-ink">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {c.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16 bg-surface py-16 sm:py-20">
        <div className="container">
          <div className="mx-auto max-w-xl">
            <Reveal>
              <h2 className="font-semibold text-3xl text-ink">
                Interested in carrying BALORA?
              </h2>
              <p className="mt-3 text-ink-soft">
                Tell us about your studio, clinic, or program and we'll follow
                up with wholesale pricing and minimums.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              {submitted ? (
                <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-line bg-coconut p-10 text-center">
                  <CheckCircle2 className="h-10 w-10 text-accent" />
                  <p className="font-semibold text-xl text-ink">
                    Thanks, we've got it.
                  </p>
                  <p className="text-sm text-ink-soft">
                    A member of our wholesale team will follow up within 2
                    business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Contact name</Label>
                      <Input id="name" required className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="business">Business name</Label>
                      <Input id="business" required className="mt-1.5" />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" required className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="type">Business type</Label>
                      <Input
                        id="type"
                        placeholder="Studio, clinic, employer..."
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Tell us more</Label>
                    <Textarea
                      id="message"
                      placeholder="Location, estimated order volume, timeline..."
                      className="mt-1.5"
                    />
                  </div>
                  <Button type="submit" size="lg" disabled={submitting} className="w-full">
                    {submitting ? "Submitting..." : "Submit Inquiry"}
                  </Button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
