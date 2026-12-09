"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { BrandMark } from "./BrandMark";
import { MobileNavDrawer, type NavLinkItem } from "./MobileNavDrawer";

const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Telemetry", href: "#telemetry" },
  { label: "Components", href: "#components", badge: "4 Layers" },
  { label: "Architecture", href: "#architecture" },
  { label: "Plans", href: "#plans" },
];

export interface HeaderProps {
  onOpenTrialModal: () => void;
  onOpenModalDemo: () => void;
}

/**
 * Semantic sticky site header with desktop navigation and responsive mobile drawer trigger.
 */
export function Header({ onOpenTrialModal, onOpenModalDemo }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#27272A] bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-md"
          >
            <BrandMark />
            <span>Strata</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onOpenModalDemo}>
              Modal Demo
            </Button>
            <Button variant="primary" size="sm" onClick={onOpenTrialModal}>
              Start Free Trace
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#18181B] text-[#FAFAFA] transition-colors hover:border-zinc-500 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileNavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        links={NAV_LINKS}
        onOpenTrialModal={onOpenTrialModal}
        onOpenModalDemo={onOpenModalDemo}
      />
    </>
  );
}
