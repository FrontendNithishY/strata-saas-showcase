"use client";

import { useEffect, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import { BrandMark } from "./BrandMark";

export interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

export interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  links: readonly NavLinkItem[];
  onOpenTrialModal: () => void;
  onOpenModalDemo: () => void;
}

/**
 * Responsive slide-over mobile navigation drawer with Escape key handling,
 * body scroll lock, and automatic focus restoration.
 */
export function MobileNavDrawer({
  open,
  onClose,
  links,
  onOpenTrialModal,
  onOpenModalDemo,
}: MobileNavDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 md:hidden" role="presentation">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        aria-hidden="true"
        onClick={onClose}
      />

      <aside
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="fixed inset-y-0 right-0 z-10 flex w-full max-w-xs flex-col justify-between border-l border-[#27272A] bg-[#0C0C0F] p-6 shadow-[-16px_0_48px_rgba(0,0,0,0.8)]"
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[#27272A] pb-4">
            <a
              href="#top"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-[#FAFAFA]"
            >
              <BrandMark />
              <span>Strata</span>
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#27272A] bg-[#18181B] text-[#D4D4D8] transition-colors hover:border-zinc-500 hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile sections" className="flex flex-col gap-1">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-[#18181B] hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
              >
                <span>{item.label}</span>
                <span className="inline-flex items-center gap-2">
                  {item.badge && (
                    <Badge variant="indigo" size="sm">
                      {item.badge}
                    </Badge>
                  )}
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#27272A] pt-5">
          <Button
            variant="outline"
            size="md"
            fullWidth
            onClick={() => {
              onClose();
              onOpenModalDemo();
            }}
          >
            Inspect Modal Demo
          </Button>
          <Button
            variant="primary"
            size="md"
            fullWidth
            onClick={() => {
              onClose();
              onOpenTrialModal();
            }}
          >
            Start Free Trace
          </Button>
        </div>
      </aside>
    </div>
  );
}
