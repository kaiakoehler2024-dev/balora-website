import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  light,
}: {
  children: React.ReactNode;
  className?: string;
  /** Use on dark (ink) section backgrounds. */
  light?: boolean;
}) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.2em]",
        light ? "text-coconut/60" : "text-accent",
        className
      )}
    >
      {children}
    </p>
  );
}
