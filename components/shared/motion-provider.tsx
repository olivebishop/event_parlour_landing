"use client"

import type { ReactNode } from "react"
import { LazyMotion } from "motion/react"

const loadFeatures = () => import("./motion-features").then((mod) => mod.default)

/**
 * Wrap each React island that renders `m.*` components. `m` ships only the
 * render core; the animation features load in a separate chunk after
 * hydration, so the full motion bundle stays off the critical path.
 * Islands don't share context, so every island root needs its own provider.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={loadFeatures}>{children}</LazyMotion>
}
