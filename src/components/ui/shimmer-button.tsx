import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"

import { cn } from "@/lib/utils"

interface ShimmerStyleProps {
  shimmerColor?: string
  shimmerSize?: string
  borderRadius?: string
  shimmerDuration?: string
  background?: string
  className?: string
  children?: React.ReactNode
}

export type ShimmerButtonProps = ShimmerStyleProps & ComponentPropsWithoutRef<"button">
export type ShimmerLinkProps = ShimmerStyleProps & ComponentPropsWithoutRef<"a">

function shimmerStyle({
  shimmerColor = "#ffffff",
  shimmerSize = "0.05em",
  shimmerDuration = "3s",
  borderRadius = "100px",
  background = "rgba(0, 0, 0, 1)",
}: ShimmerStyleProps): CSSProperties {
  return {
    "--spread": "90deg",
    "--shimmer-color": shimmerColor,
    "--radius": borderRadius,
    "--speed": shimmerDuration,
    "--cut": shimmerSize,
    "--bg": background,
  } as CSSProperties
}

const shimmerBase =
  "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--radius)] border border-white/10 px-6 py-3 whitespace-nowrap text-white [background:var(--bg)] transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px"

/** The animated layers shared by the button and link variants (Magic UI ShimmerButton). */
function ShimmerLayers({ children }: { children?: React.ReactNode }) {
  return (
    <>
      {/* spark container */}
      <div className="@container-[size] absolute inset-0 -z-30 overflow-visible blur-[2px]">
        {/* spark */}
        <div className="animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]">
          {/* spark before */}
          <div className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
        </div>
      </div>
      {children}
      {/* highlight */}
      <div className="absolute inset-0 size-full rounded-2xl px-4 py-1.5 text-sm font-medium shadow-[inset_0_-8px_10px_#ffffff1f] transform-gpu transition-all duration-300 ease-in-out group-hover:shadow-[inset_0_-6px_10px_#ffffff3f] group-active:shadow-[inset_0_-10px_10px_#ffffff3f]" />
      {/* backdrop */}
      <div className="absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]" />
    </>
  )
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  ({ shimmerColor, shimmerSize, shimmerDuration, borderRadius, background, className, children, ...props }, ref) => (
    <button
      ref={ref}
      style={shimmerStyle({ shimmerColor, shimmerSize, shimmerDuration, borderRadius, background })}
      className={cn(shimmerBase, className)}
      {...props}
    >
      <ShimmerLayers>{children}</ShimmerLayers>
    </button>
  )
)
ShimmerButton.displayName = "ShimmerButton"

/** Same visual as ShimmerButton, rendered as an <a> for navigation (e.g. mailto:). */
export const ShimmerLink = React.forwardRef<HTMLAnchorElement, ShimmerLinkProps>(
  ({ shimmerColor, shimmerSize, shimmerDuration, borderRadius, background, className, children, ...props }, ref) => (
    <a
      ref={ref}
      style={shimmerStyle({ shimmerColor, shimmerSize, shimmerDuration, borderRadius, background })}
      className={cn(shimmerBase, className)}
      {...props}
    >
      <ShimmerLayers>{children}</ShimmerLayers>
    </a>
  )
)
ShimmerLink.displayName = "ShimmerLink"
