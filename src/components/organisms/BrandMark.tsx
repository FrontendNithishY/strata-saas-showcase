import { cn } from "@/lib/cn";

export interface BrandMarkProps {
  className?: string;
}

/**
 * Custom geometric Strata emblem rendered with uniform 1.5px stroke weight.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5 text-[#FAFAFA]", className)}
      aria-hidden="true"
    >
      <path d="M12 3L3 7.5L12 12L21 7.5L12 3Z" />
      <path d="M3 12L12 16.5L21 12" />
      <path d="M3 16.5L12 21L21 16.5" />
    </svg>
  );
}
