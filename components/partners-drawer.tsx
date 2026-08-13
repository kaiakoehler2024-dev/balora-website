"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function PartnersDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <Drawer open={open} onClose={handleClose} title="Partners & Creators">
      <div className="px-6 py-6">
        <p className="text-sm leading-relaxed text-ink-soft">
          Micro-creator and affiliate tier: a low-friction way to work with
          BALORA regardless of follower count. Looking for a larger
          partnership or advisor role instead? See{" "}
          <a href="/our-story" className="text-accent underline">
            Our Story
          </a>
          .
        </p>

        {submitted ? (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface p-8 text-center">
            <CheckCircle2 className="h-10 w-10 text-accent" />
            <p className="font-semibold text-lg text-ink">
              Thanks, we've got it.
            </p>
            <p className="text-sm text-ink-soft">
              We review submissions on a rolling basis and follow up by
              email if it's a fit.
            </p>
            <Button size="sm" variant="outline" onClick={handleClose} className="mt-2">
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <Label htmlFor="partner-name">Name</Label>
              <Input id="partner-name" required className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="partner-email">Email</Label>
              <Input
                id="partner-email"
                type="email"
                required
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="partner-platform">Platform / handle</Label>
              <Input
                id="partner-platform"
                placeholder="@handle on Instagram, TikTok, YouTube..."
                required
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="partner-followers">Follower count</Label>
              <Input
                id="partner-followers"
                placeholder="e.g. 8,500"
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="partner-message">Message</Label>
              <Textarea
                id="partner-message"
                placeholder="Tell us a bit about your audience and why BALORA's a fit..."
                className="mt-1.5"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full"
            >
              {submitting ? "Submitting..." : "Submit"}
            </Button>
          </form>
        )}
      </div>
    </Drawer>
  );
}
