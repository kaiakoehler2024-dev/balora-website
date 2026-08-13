import { Advisor } from "@/lib/types";

export function AdvisorCard({ advisor }: { advisor: Advisor }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-line bg-coconut p-6 text-center">
      <div
        className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-ink to-accent text-lg font-semibold text-coconut"
        role="img"
        aria-label={`Placeholder photo for ${advisor.name}`}
      >
        {advisor.initials}
      </div>
      <p className="mt-4 font-semibold text-lg text-ink">{advisor.name}</p>
      <p className="mt-1 text-sm text-ink-soft">{advisor.credential}</p>
    </div>
  );
}
