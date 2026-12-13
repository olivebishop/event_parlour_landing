"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Image } from "@/components/ui/image"
import { brandNoiseLayerStyle } from "@/lib/brand/noise"
import { SPOT_TYPES } from "@/lib/spots-content"
import { cn } from "@/lib/utils"

/** How long each card leads before the row moves on. */
const AUTOPLAY_MS = 4500
/** How long the row waits after the visitor moves it before playing again. */
const HOLD_MS = 6000
const EASE = "ease-[cubic-bezier(0.23,1,0.32,1)]"

const controlClass = cn(
  "flex size-10 items-center justify-center border border-foreground bg-foreground text-background transition-[opacity,transform] duration-150 hover:opacity-85 active:scale-[0.94] disabled:pointer-events-none disabled:opacity-25",
  EASE,
)

/**
 * The six spot types as a native scroll-snap row: a tall photo with the
 * copy set beneath it, no box around it. The row plays on its own while in
 * view and never stops for good: touching, swiping, wheeling or using the
 * arrows holds it for a few seconds, keyboard focus holds it until focus
 * leaves, and reduced motion keeps it still. Every card is in the HTML, so it reads without JS.
 */
export function SpotTypesScroller() {
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  // A short hold after the visitor touches the row, then it plays again.
  const [held, setHeld] = useState(false)
  const holdTimer = useRef<number | undefined>(undefined)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const [inView, setInView] = useState(false)
  const [reduced, setReduced] = useState(true)

  const playing = !held && !keyboardFocus && inView && !reduced

  const hold = useCallback(() => {
    setHeld(true)
    window.clearTimeout(holdTimer.current)
    holdTimer.current = window.setTimeout(() => setHeld(false), HOLD_MS)
  }, [])

  useEffect(() => () => window.clearTimeout(holdTimer.current), [])

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[]

  const scrollToIndex = useCallback((index: number) => {
    const el = track.current
    const card = cards()[index]
    if (!el || !card) return
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: smooth ? "smooth" : "auto" })
  }, [])

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setAtEnd(end)
    // The card whose left edge is nearest the track's left edge leads.
    const list = cards()
    let best = 0
    let bestDist = Number.POSITIVE_INFINITY
    list.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - el.offsetLeft - el.scrollLeft)
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    })
    setActive(end ? list.length - 1 : best)
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMq = () => setReduced(mq.matches)
    onMq()
    mq.addEventListener("change", onMq)
    update()
    el.addEventListener("scroll", update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.35,
    })
    if (root.current) io.observe(root.current)
    return () => {
      mq.removeEventListener("change", onMq)
      el.removeEventListener("scroll", update)
      ro.disconnect()
      io.disconnect()
    }
  }, [update])

  // Advance one card per tick; after the last, go back to the first.
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => scrollToIndex(atEnd ? 0 : active + 1), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [playing, active, atEnd, scrollToIndex])

  // Move by one card width from wherever the row is, so the arrows work at
  // any point, including the last stop where the snap can't reach a card's
  // left edge. Changing position also restarts the autoplay countdown.
  const step = (dir: 1 | -1) => {
    const el = track.current
    const card = cards()[0]
    if (!el || !card) return
    const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: smooth ? "smooth" : "auto" })
  }

  return (
    <div
      ref={root}
      onPointerDown={hold}
      onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && hold()}
      onFocusCapture={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlurCapture={() => setKeyboardFocus(false)}
    >
      <div className="mb-4 flex justify-end gap-2 sm:mb-5">
        <button
          type="button"
          className={controlClass}
          onClick={() => step(-1)}
          disabled={atStart}
          aria-label="Previous type"
        >
          <ArrowLeft className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          className={controlClass}
          onClick={() => step(1)}
          disabled={atEnd}
          aria-label="Next type"
        >
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>

      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
        aria-label="Types of spot"
      >
        {SPOT_TYPES.map((type) => (
          <li
            key={type.id}
            className="w-[80%] shrink-0 snap-start xs:w-[64%] sm:w-[calc((100%-1.5rem)/2.2)] lg:w-[calc((100%-3rem)/3.3)]"
          >
            <article className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={type.photo}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw"
                  className={cn(
                    "object-cover contrast-[1.06] saturate-[1.15] transition-transform duration-[900ms] group-hover:scale-[1.06]",
                    EASE,
                  )}
                />
                {/* Brand grain (lib/brand/noise), the same film texture as the
                    product mocks and CTA banner. Only the grain, not the glow:
                    the glow is tinted with --foreground and would wash photos
                    out in dark mode. It sits outside the image, so it stays
                    put while the photo zooms on hover. */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{ ...brandNoiseLayerStyle, opacity: 0.28 }}
                />
              </div>

              <div className="pt-4 sm:pt-5">
                <h3 className="font-heading text-xl font-semibold leading-tight text-foreground sm:text-2xl">
                  {type.label}
                </h3>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-foreground/65">
                  {type.examples}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>

    </div>
  )
}
