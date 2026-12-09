"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#FAFAFA] text-[#09090B] border border-[#FAFAFA] hover:bg-zinc-200 active:bg-zinc-300 shadow-[0_2px_10px_-2px_rgba(255,255,255,0.18)]",
  secondary:
    "bg-[#6366F1] text-[#FAFAFA] border border-[#6366F1] hover:bg-[#5558E8] active:bg-[#4F46E5] shadow-[0_4px_14px_-4px_rgba(99,102,241,0.45)]",
  outline:
    "bg-[#18181B] text-[#FAFAFA] border border-[#27272A] hover:border-zinc-500 hover:bg-zinc-800/80 active:bg-zinc-800",
  ghost:
    "bg-transparent text-[#D4D4D8] border border-transparent hover:bg-zinc-800/70 hover:text-[#FAFAFA] active:bg-zinc-800",
  danger:
    "bg-red-950/60 text-red-200 border border-red-800/80 hover:bg-red-900/70 hover:text-white active:bg-red-900",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-md",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  lg: "h-11 px-5 text-sm gap-2 rounded-lg",
};

/**
 * Atomic Button primitive with explicit variants, sizes, loading state,
 * and WCAG-compliant keyboard focus ring.
 */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center font-medium tracking-[-0.01em] whitespace-nowrap select-none",
        "transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]",
        "disabled:pointer-events-none disabled:opacity-45",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon && <span className="shrink-0 inline-flex items-center">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!loading && rightIcon && (
        <span className="shrink-0 inline-flex items-center">{rightIcon}</span>
      )}
    </button>
  );
}
