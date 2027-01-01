"use client"

import React, { useEffect, useRef, useState } from "react"
import { m, useInView } from "motion/react"
import NumberFlow from "@number-flow/react"
import content from "@/lib/content"
import {
  HugeiconsWhatsapp,
  HugeiconsInstagram,
  LsiconMarketplaceOutline,
} from "./social-icons"
import { cn } from "@/lib/utils"
import { Users } from "lucide-react"
import { MotionProvider } from "@/components/shared/motion-provider"

const copy = content.DistributionMetrics

function DistributionMetricsContent() {
  const [hasAnimated, setHasAnimated] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  useEffect(() => {
    if (isInView) {
      setHasAnimated(true)
    }
  }, [isInView])
  
  const metrics = [
    {
      icon: HugeiconsWhatsapp,
      value: copy.whatsappUsers,
      label: copy.whatsappUsersLabel
    },
    {
      icon: HugeiconsInstagram,
      value: copy.instagramFollowers,
      label: copy.instagramFollowersLabel
    },
    {
      icon: Users,
      value: copy.registeredAccounts,
      label: copy.registeredAccountsLabel
    },
    {
      icon: LsiconMarketplaceOutline,
      value: copy.publishedSpots,
      label: copy.publishedSpotsLabel
    }
  ]

  return (
    <section
      ref={sectionRef}
      className="py-8 xs:py-10 sm:py-12 md:py-16 bg-gradient-to-b from-background via-muted/30 to-background"
    >
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 xs:mb-8 sm:mb-10"
        >
          <p className="mb-2 text-[0.9375rem] text-foreground/75 xs:text-base sm:text-lg">
            {copy.subtitle}
          </p>
          <h2 className="text-lg xs:text-xl sm:text-3xl md:text-4xl font-bold text-foreground px-1 text-balance">
            {copy.title}
          </h2>
        </m.div>

        <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 xs:gap-6 sm:gap-8 lg:grid-cols-4">
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon

            const numericMatch = String(metric.value).match(/-?\d[\d.,]*/)
            const numericValue = numericMatch
              ? Number(numericMatch[0].replace(/,/g, ""))
              : Number.NaN
            
            return (
              <m.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "relative rounded-lg text-center p-4 xs:p-6 sm:p-8",
                  index === 0 && "bg-zinc-100 dark:bg-muted text-foreground lg:bg-background dark:lg:bg-background lg:border lg:border-border",
                  index === 1 && "bg-background text-foreground border border-border lg:bg-zinc-100 dark:lg:bg-muted lg:border-0",
                  index === 2 && "bg-background text-foreground border border-border lg:bg-background dark:lg:bg-background lg:border lg:border-border",
                  index === 3 && "bg-zinc-100 dark:bg-muted text-foreground lg:bg-zinc-100 dark:lg:bg-muted"
                )}
              >
                <div className="absolute inset-0 rounded-lg">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                  <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
                  <div className="absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-lg overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-zinc-800/20 to-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right, rgba(113,113,122,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(113,113,122,0.3) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                      maskImage: "linear-gradient(to bottom, black, transparent)",
                    }}
                  />
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-zinc-800/20 to-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right, rgba(113,113,122,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(113,113,122,0.3) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                      maskImage: "linear-gradient(to top, black, transparent)",
                    }}
                  />
                  <div 
                    className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-zinc-800/20 to-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right, rgba(113,113,122,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(113,113,122,0.3) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                      maskImage: "linear-gradient(to right, black, transparent)",
                    }}
                  />
                  <div 
                    className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-zinc-800/20 to-transparent"
                    style={{
                      backgroundImage: "linear-gradient(to right, rgba(113,113,122,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(113,113,122,0.3) 1px, transparent 1px)",
                      backgroundSize: "16px 16px",
                      maskImage: "linear-gradient(to left, black, transparent)",
                    }}
                  />
                </div>
                <div className="relative">
                <div className="flex justify-center mb-3 xs:mb-4 text-foreground">
                  <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <div className="mb-2 text-balance break-words font-numbers text-xl font-bold leading-none tabular-nums text-foreground xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                  {!Number.isNaN(numericValue) ? (
                    <>
                      {/* Real value in the HTML for crawlers, answer engines and screen
                          readers; the animated counter starts at 0 and is decorative. */}
                      <span className="sr-only">{metric.value}</span>
                      <span aria-hidden="true">
                        <NumberFlow
                          value={hasAnimated ? numericValue : 0}
                          className="inline-block"
                        />
                      </span>
                    </>
                  ) : (
                    metric.value
                  )}
                </div>
                <div className="text-xs text-foreground/75 xs:text-sm sm:text-base">
                  {metric.label}
                </div>
                </div>
              </m.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/** Island root: motion features load lazily (see MotionProvider). */
export default function DistributionMetrics() {
  return (
    <MotionProvider>
      <DistributionMetricsContent />
    </MotionProvider>
  )
}
