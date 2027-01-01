import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { RollingText } from "./rolling-text"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 touch-manipulation",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-border bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 min-h-9 px-4 py-2 text-sm",
        sm: "h-8 min-h-8 px-3 text-xs",
        /** Marketing / section CTAs — responsive, not oversized */
        lg: "h-auto min-h-11 px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 text-sm sm:text-[0.9375rem] md:text-base",
        /** Same as lg + mobile full-width cap for hero/section primary actions */
        cta: "h-auto min-h-11 w-full max-w-[14.5rem] sm:w-auto sm:max-w-none px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 text-sm sm:text-[0.9375rem] md:text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Opt out for controls with custom label animation. */
  rolling?: boolean
}

function rollLabel(children: React.ReactNode) {
  // Leave rich labels and composite controls intact. Only animate a plain text
  // label; icons, badges, spinners and explicit RollingText stay unchanged.
  const nodes = React.Children.toArray(children)
  const labels = nodes.filter((child) => typeof child === "string" && child.trim())
  if (labels.length !== 1 || nodes.some((child) => typeof child === "number")) {
    return children
  }
  return React.Children.map(children, (child) =>
    typeof child === "string" && child.trim()
      ? <RollingText>{child}</RollingText>
      : child,
  )
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, rolling = true, children, ...props }, ref) => {
    const shouldRoll = rolling && size !== "icon" && variant !== "link"
    let content = children
    if (shouldRoll) {
      if (asChild) {
        // Preserve the slotted element's props, key, ref, and event handlers.
        if (React.isValidElement<{ children?: React.ReactNode }>(children) &&
            (children.type === "a" || children.type === "button")) {
          content = React.cloneElement(children, {}, rollLabel(children.props.children))
        }
      } else {
        content = rollLabel(children)
      }
    }
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      >
        {content}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
