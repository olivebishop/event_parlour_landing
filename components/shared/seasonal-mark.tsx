/**
 * Seasonal accents. The logo never changes; in season a small piece sits on
 * the first "e" of the wordmark (rose, egg, crescent, bat or Santa hat).
 *
 * With `drop`, a gloved hand lowers the piece onto the letter, lets go and
 * pulls back up (about 2.8s, once per visit). Keyframes are the `season-*`
 * rules in src/styles/global.css; with reduced motion the piece is simply
 * there. Dates are in lib/seasons.ts.
 */
import type { ReactNode } from "react"
import type { Season } from "@/lib/seasons"

export { seasonOn, type Season } from "@/lib/seasons"

const svg = (children: ReactNode, viewBox = "0 0 40 36") => (
  <svg viewBox={viewBox} className="block h-auto w-full overflow-visible">
    {children}
  </svg>
)

const Rose = () =>
  svg(
    <>
      <path d="M20 22v12" stroke="#3f8f4e" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 29c-3-4-8-4-10-2 3 3 7 3 10 2Zm0-1c3-4 8-4 10-2-3 3-7 3-10 2Z" fill="#3f8f4e" />
      <path d="M11 9c0 8 4 14 9 14s9-6 9-14c-2 2-4 3-6 3 0-3-1-6-3-8-2 2-3 5-3 8-2 0-4-1-6-3Z" fill="#d93a4a" />
      <path d="M17 12c1 3 2 5 3 6m3-6c-1 3-2 5-3 6" stroke="#9e1f30" strokeOpacity="0.6" strokeWidth="1" fill="none" strokeLinecap="round" />
    </>,
  )

const Egg = () =>
  svg(
    <>
      <path d="M20 3c7 0 12 11 12 19a12 12 0 0 1-24 0C8 14 13 3 20 3Z" fill="#f3d27a" />
      <path d="M9.5 16c3-2 6.5 2 10.5 0s7.5-2 10.5 0M8.5 24c3.5-2.5 7.5 2.5 11.5 0s8-2.5 11.5 0" stroke="#5b8fd8" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="15" cy="20" r="1.3" fill="#d95b8f" />
      <circle cx="25" cy="20" r="1.3" fill="#d95b8f" />
      <circle cx="20" cy="9" r="1.3" fill="#d95b8f" />
    </>,
  )

const Crescent = () =>
  svg(
    <>
      <path d="M22 4a14 14 0 1 0 12 21A11 11 0 1 1 22 4Z" fill="#e8b931" />
      <path d="m31 6 1.3 3.2 3.4.3-2.6 2.2.8 3.3-2.9-1.8-2.9 1.8.8-3.3-2.6-2.2 3.4-.3Z" fill="#e8b931" />
    </>,
  )

const SantaHat = () =>
  svg(
    <>
      {/* Crown: base red, a shaded side and a highlight, cartoon style. */}
      <path d="M6 27 Q 12 8 28 5 Q 25 14 33 27 Z" fill="#d42f2f" />
      <path d="M22.5 9.5 Q 26 6.4 28 5 Q 25 14 33 27 H 25.5 Q 22.5 18 22.5 9.5 Z" fill="#a51f25" />
      <path d="M9.5 23.5 Q 13 13 20.5 8.4 Q 15.5 14.5 13.4 23.5 Z" fill="#ef5b4f" />
      <path d="M6 27 Q 12 8 28 5 Q 25 14 33 27" fill="none" stroke="#000000" strokeOpacity="0.28" strokeWidth="1" strokeLinejoin="round" />
      {/* Fur trim: overlapping puffs with a soft shadow underneath. */}
      <g className="season-fur" strokeWidth="1">
        <circle cx="6.5" cy="28.5" r="4.2" />
        <circle cx="12.5" cy="29.2" r="4.4" />
        <circle cx="19" cy="29.4" r="4.4" />
        <circle cx="25.5" cy="29.2" r="4.4" />
        <circle cx="31.8" cy="28.5" r="4.2" />
      </g>
      <path d="M4 31 Q 19 35 35 31" fill="none" stroke="#000000" strokeOpacity="0.12" strokeWidth="2" strokeLinecap="round" />
      {/* Bobble with a highlight. */}
      <circle cx="29" cy="5.2" r="4.3" className="season-fur" strokeWidth="1" />
      <circle cx="27.8" cy="4" r="1.5" fill="#ffffff" />
    </>,
  )

const Bat = () =>
  svg(
    <>
      <path
        d="M20 13c2.4 0 4.2 1.5 4.8 3.6C28 13.5 33 12.4 38 14c-2.7 1.4-3.8 4-3.6 7-2.3-1.8-5-2-7.2-.4-.9 3.2-3.6 5.4-7.2 5.4s-6.3-2.2-7.2-5.4c-2.2-1.6-4.9-1.4-7.2.4.2-3-.9-5.6-3.6-7 5-1.6 10-.5 13.2 2.6.6-2.1 2.4-3.6 4.8-3.6Z"
        fill="currentColor"
      />
      <path d="M17.2 14.2 16.4 9.8l3 3.1M22.8 14.2l.8-4.4-3 3.1" fill="currentColor" />
      <circle cx="18.3" cy="17.6" r="0.9" fill="#f5b942" />
      <circle cx="21.7" cy="17.6" r="0.9" fill="#f5b942" />
    </>,
  )

/** The piece that sits on the logo's "e". */
const LOGO_ART: Record<Season, () => ReactNode> = {
  valentine: Rose,
  easter: Egg,
  eid: Crescent,
  halloween: Bat,
  christmas: SantaHat,
}

/** Where the hand pinches, as a share of the piece's width. */
const GRIP_X: Record<Season, number> = {
  valentine: 0.5,
  easter: 0.5,
  eid: 0.55,
  halloween: 0.5,
  christmas: 0.74,
}

/** A white cartoon glove on a sleeve; thumb and finger pinch the piece. */
function Hand() {
  return (
    <svg viewBox="0 0 20 120" className="block h-auto w-full overflow-visible" aria-hidden>
      <rect x="7" y="-200" width="6" height="292" rx="3" fill="currentColor" fillOpacity="0.55" />
      <rect x="5.5" y="90" width="9" height="4" rx="1.5" className="season-glove" strokeWidth="0.8" />
      <rect x="5" y="93.5" width="10" height="10" rx="4" className="season-glove" strokeWidth="0.8" />
      <path className="season-hand__finger season-hand__finger--left" d="M7.5 101 C 5 106, 5 111, 7.5 115" fill="none" strokeLinecap="round" />
      <path className="season-hand__finger season-hand__finger--right" d="M12.5 101 C 15 106, 15 111, 12.5 115" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function SeasonalMark({ season, drop }: { season: Season; drop: boolean }) {
  const Art = LOGO_ART[season]
  return (
    <span aria-hidden className={drop ? "season-rig season-rig--drop" : "season-rig"} data-season={season}>
      <span className="season-accent">
        <Art />
      </span>
      {drop ? (
        <span className="season-hand-wrap" style={{ left: `calc(${GRIP_X[season] * 100}% - 0.25em)` }}>
          <Hand />
        </span>
      ) : null}
    </span>
  )
}
