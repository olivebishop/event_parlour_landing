import type { ReactNode } from "react"

/** Decorative copy of a text label; never place interactive elements inside. */
export function RollingText({ children }: { children: ReactNode }) {
  return (
    <span className="rolling-text">
      <span className="rolling-text-copy">{children}</span>
      <span
        className="rolling-text-copy rolling-text-copy--incoming"
        aria-hidden="true"
        data-agent-skip
      >
        {children}
      </span>
    </span>
  )
}
