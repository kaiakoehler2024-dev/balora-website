"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { PauseCircle, XCircle, RotateCcw } from "lucide-react";

import { productColorClass } from "@/lib/colors";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

interface MockSubscription {
  id: string;
  productName: string;
  variantLabel: string;
  color: string;
  cadence: string;
  nextOrderDate: string;
  priceCents: number;
  status: "active" | "paused" | "cancelled";
}

const initialSubscriptions: MockSubscription[] = [
  {
    id: "sub-flow-28",
    productName: "BALORA Flow",
    variantLabel: "28-Pack",
    color: "flow",
    cadence: "Every 30 days",
    nextOrderDate: "September 8, 2026",
    priceCents: 4998,
    status: "active",
  },
  {
    id: "sub-clarity",
    productName: "BALORA Clarity",
    variantLabel: "30-Day Supply",
    color: "clarity",
    cadence: "Every 30 days",
    nextOrderDate: "September 8, 2026",
    priceCents: 3570,
    status: "active",
  },
];

export default function AccountPage() {
  return (
    <Suspense fallback={null}>
      <AccountContent />
    </Suspense>
  );
}

function AccountContent() {
  const searchParams = useSearchParams();
  const highlightCancel = searchParams.get("action") === "cancel";
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [lastCancelled, setLastCancelled] = useState<string | null>(null);

  const setStatus = (id: string, status: MockSubscription["status"]) => {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
    if (status === "cancelled") setLastCancelled(id);
  };

  const undoCancel = (id: string) => {
    setStatus(id, "active");
    setLastCancelled(null);
  };

  return (
    <div className="container py-14 sm:py-20">
      <Reveal>
        <h1 className="font-semibold text-4xl text-ink sm:text-5xl">
          Your Account
        </h1>
        <p className="mt-3 text-ink-soft">
          Manage subscriptions, cadence, and cancellations. No phone calls,
          no retention flow.
        </p>
      </Reveal>

      {highlightCancel && (
        <Reveal delay={0.05}>
          <div className="mt-8 rounded-xl border border-accent/30 bg-accent-soft px-5 py-4 text-sm text-ink">
            Looking to cancel a subscription? Find it below and select{" "}
            <strong>Cancel Subscription</strong>. It takes effect
            immediately, no confirmation calls required.
          </div>
        </Reveal>
      )}

      <Reveal delay={0.1}>
        <div className="mt-10 rounded-2xl border border-line p-6 sm:p-7">
          <h2 className="font-semibold text-xl text-ink">Profile</h2>
          <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-ink-soft">Name</p>
              <p className="mt-1 font-medium text-ink">[Account Holder]</p>
            </div>
            <div>
              <p className="text-ink-soft">Email</p>
              <p className="mt-1 font-medium text-ink">
                [account@example.com]
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10">
        <Reveal delay={0.15}>
          <h2 className="font-semibold text-2xl text-ink">Subscriptions</h2>
        </Reveal>

        <div className="mt-5 space-y-4">
          {subscriptions.map((sub, i) => (
            <Reveal key={sub.id} delay={0.15 + i * 0.05}>
              <div
                className={cn(
                  "flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between",
                  sub.status === "cancelled"
                    ? "border-line bg-surface opacity-70"
                    : "border-line"
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-14 w-14 shrink-0 rounded-xl ${productColorClass(
                      sub.color
                    )}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-lg text-ink">
                      {sub.productName}
                    </p>
                    <p className="text-sm text-ink-soft">{sub.variantLabel}</p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
                      {sub.status === "cancelled"
                        ? "Cancelled"
                        : sub.status === "paused"
                        ? "Paused"
                        : `${sub.cadence} · Next order ${sub.nextOrderDate}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <p className="font-semibold text-lg text-ink">
                    {formatPrice(sub.priceCents)}
                  </p>

                  {sub.status === "cancelled" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1.5"
                      onClick={() => undoCancel(sub.id)}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Undo
                    </Button>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1.5"
                        onClick={() =>
                          setStatus(
                            sub.id,
                            sub.status === "paused" ? "active" : "paused"
                          )
                        }
                      >
                        <PauseCircle className="h-3.5 w-3.5" />
                        {sub.status === "paused" ? "Resume" : "Pause"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1.5 text-accent hover:bg-accent-soft"
                        onClick={() => setStatus(sub.id, "cancelled")}
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Cancel Subscription
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {lastCancelled && (
          <p className="mt-4 text-sm text-ink-soft">
            Subscription cancelled. Changed your mind? Select{" "}
            <strong>Undo</strong> above.
          </p>
        )}
      </div>
    </div>
  );
}
