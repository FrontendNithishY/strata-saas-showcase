import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "default" | "elevated" | "interactive";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "article" | "div" | "section";
  variant?: CardVariant;
  children: ReactNode;
}

const CARD_VARIANTS: Record<CardVariant, string> = {
  default: "bg-[#111114] border border-[#27272A]",
  elevated:
    "bg-[#18181B] border border-[#2E2E33] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.75)]",
  interactive:
    "bg-[#111114] border border-[#27272A] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-zinc-500 hover:bg-[#151519]",
};

/**
 * Molecular Card container combining surface elevation, hairline border, and semantic slots.
 */
export function Card({
  as: Component = "article",
  variant = "default",
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Component
      className={cn("rounded-xl p-6 flex flex-col gap-4", CARD_VARIANTS[variant], className)}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function CardHeader({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]",
        className
      )}
      {...rest}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn("text-sm leading-relaxed text-[#A1A1AA]", className)}
      {...rest}
    >
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex-1", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 pt-4 border-t border-[#27272A]",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
