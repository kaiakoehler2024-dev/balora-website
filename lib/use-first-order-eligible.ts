"use client";

import { useEffect, useState } from "react";
import { isFirstOrderEligible } from "./pricing";

/**
 * Starts true (matches server render / the common new-visitor case) and corrects itself
 * on mount for returning customers who've already used the welcome offer — avoids any
 * SSR/client render mismatch since the initial render always agrees with the server.
 */
export function useFirstOrderEligible() {
  const [eligible, setEligible] = useState(true);

  useEffect(() => {
    setEligible(isFirstOrderEligible());
  }, []);

  return eligible;
}
