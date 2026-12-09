import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "neutral" | "indigo" | "success" | "warning" | "danger";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  icon?: ReactNode;
}

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  neutral: "bg-zinc-900 text-zinc-200 border-zinc-700/80",
  indigo: "bg-indigo-950/70 text-indigo-200 border-indigo-700/70",
  success: "bg-emerald-950/70 text-emerald-200 border-emerald-700/70",
  warning: "bg-amber-950/70 text-amber-200 border-amber-700/70",
  danger: "bg-red-950/70 text-red-200 border-red-700/70",
};

const DOT_VARIANTS: Record<BadgeVariant, string> = {
  neutral: "bg-zinc-400",
  indigo: "bg-indigo-400",
  success: "bg-emerald-400",
  warning: "bg-amber-400",
  danger: "bg-red-400",
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs gap-1.5",
  md: "px-2.5 py-1 text-xs gap-1.5",
};

/**
 * Atomic Badge primitive for telemetry states, version tags, and layer indicators.
 */
export function Badge({
  variant = "neutral",
  size = "md",
  dot = false,
  icon,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border font-medium leading-none tracking-[-0.01em]",
        BADGE_VARIANTS[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full shrink-0", DOT_VARIANTS[variant])}
          aria-hidden="true"
        />
      )}
      {icon && <span className="shrink-0 inline-flex items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
