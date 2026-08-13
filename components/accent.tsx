import { ReactNode } from "react";

/**
 * Wraps a single emphasized word in the serif-italic accent face. An accent device only —
 * never used for body copy or full headlines, matching Pique's disciplined one-word pattern.
 */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-accent italic">{children}</em>;
}
