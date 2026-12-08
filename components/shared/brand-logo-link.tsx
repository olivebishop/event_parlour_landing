"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import content from "@/lib/content";
import { SeasonalMark, seasonOn, type Season } from "@/components/shared/seasonal-mark";

const WORDMARK = content.Footer.brandWordmark;
/** Play the claw drop once per visit, not on every page. */
const DROP_PLAYED_KEY = "ep-season-drop";

type BrandLogoLinkProps = {
  logoClassName?: string;
  /** Match the mobile header row (Get Tickets + menu). Also plays the claw drop. */
  matchBar?: boolean;
};

export function BrandLogoLink({ logoClassName, matchBar }: BrandLogoLinkProps) {
  // The season depends on the visitor's date, so it is only known after
  // hydration (pages are prerendered; see AGENTS.md on error #418).
  const [season, setSeason] = useState<Season | null>(null);
  const [drop, setDrop] = useState(false);

  useEffect(() => {
    const current = seasonOn(new Date());
    if (!current) return;
    if (matchBar) {
      try {
        if (!sessionStorage.getItem(DROP_PLAYED_KEY)) {
          sessionStorage.setItem(DROP_PLAYED_KEY, "1");
          setDrop(true);
        }
      } catch {
        // Storage blocked: show the mark without the drop.
      }
    }
    setSeason(current);
  }, [matchBar]);

  return (
    <a
      href="/"
      aria-label={WORDMARK}
      className={cn(
        "inline-flex w-fit max-w-[calc(100vw-7.5rem)] items-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:max-w-none",
        matchBar && "h-10 lg:h-auto",
      )}
    >
      <span
        className={cn(
          "relative inline-block align-middle font-heading text-xl font-semibold lowercase leading-[1.25] tracking-tight text-foreground",
          logoClassName,
        )}
      >
        {WORDMARK}
        {season ? <SeasonalMark season={season} drop={drop} /> : null}
      </span>
    </a>
  );
}
