"use client";

import { useState } from "react";
import {
  Activity,
  Check,
  Code2,
  Copy,
  Layers,
  Play,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/atoms/Button";
import { Badge, type BadgeSize } from "@/components/atoms/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/molecules/Card";
import { cn } from "@/lib/cn";

type ShowcaseFilter = "all" | "atoms" | "molecules";

export interface ComponentShowcaseProps {
  onOpenTrialModal: () => void;
  onOpenPayloadModal: () => void;
  onOpenDangerModal: () => void;
}

const BUTTON_VARIANTS: readonly ButtonVariant[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "danger",
];

const BUTTON_SIZES: readonly ButtonSize[] = ["sm", "md", "lg"];

/**
 * Interactive Atomic Design Workbench showcasing Strata's typed Buttons,
 * Badges, Cards, and Modals with live prop and state controls.
 */
export function ComponentShowcase({
  onOpenTrialModal,
  onOpenPayloadModal,
  onOpenDangerModal,
}: ComponentShowcaseProps) {
  const [layerFilter, setLayerFilter] = useState<ShowcaseFilter>("all");
  const [btnVariant, setBtnVariant] = useState<ButtonVariant>("secondary");
  const [btnSize, setBtnSize] = useState<ButtonSize>("md");
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [pingCount, setPingCount] = useState(0);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const [badgeSize, setBadgeSize] = useState<BadgeSize>("md");
  const [badgeDot, setBadgeDot] = useState(true);

  const showAtoms = layerFilter === "all" || layerFilter === "atoms";
  const showMolecules = layerFilter === "all" || layerFilter === "molecules";

  const buttonSnippet = `<Button variant="${btnVariant}" size="${btnSize}"${
    btnLoading ? " loading" : ""
  }${btnDisabled ? " disabled" : ""}>Emit Trace Span</Button>`;

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(buttonSnippet);
      setCopiedSnippet(true);
      window.setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      setCopiedSnippet(false);
    }
  };

  return (
    <section
      id="components"
      aria-labelledby="showcase-heading"
      className="border-b border-[#27272A] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="showcase-heading"
              className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl"
            >
              Atomic component showcase
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              Every button, status badge, card container, and dialog on this page
              is rendered from the same strict TypeScript component hierarchy.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter atomic design layers"
            className="inline-flex w-fit rounded-lg border border-[#27272A] bg-[#111114] p-1"
          >
            {(
              [
                { id: "all", label: "All Layers" },
                { id: "atoms", label: "Atoms (Buttons & Badges)" },
                { id: "molecules", label: "Molecules (Cards & Modals)" },
              ] as const
            ).map((tab) => {
              const selected = layerFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setLayerFilter(tab.id)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]",
                    selected
                      ? "bg-[#FAFAFA] text-[#09090B]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-8">
          {showAtoms && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Atom 01: Interactive Button Playground */}
              <section
                aria-labelledby="button-specimen-heading"
                className="flex flex-col justify-between gap-6 rounded-xl border border-[#27272A] bg-[#111114] p-6 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3
                      id="button-specimen-heading"
                      className="text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]"
                    >
                      Button
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      Five semantic variants, three sizes, and native{" "}
                      <code className="font-mono text-xs text-zinc-200">aria-busy</code>{" "}
                      loading support.
                    </p>
                  </div>
                  <Badge variant="indigo">Atom</Badge>
                </div>

                {/* Live Stage */}
                <div className="flex min-h-36 flex-col items-center justify-center gap-4 rounded-lg border border-[#27272A] bg-[#09090B] p-6">
                  <Button
                    variant={btnVariant}
                    size={btnSize}
                    loading={btnLoading}
                    disabled={btnDisabled}
                    leftIcon={<Play className="h-3.5 w-3.5" aria-hidden="true" />}
                    onClick={() => setPingCount((c) => c + 1)}
                  >
                    Emit Trace Span
                  </Button>
                  <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                    Dispatched synthetic events: {pingCount}
                  </p>
                </div>

                {/* Interactive Controls */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-[#A1A1AA]">Variant</span>
                    <div className="flex flex-wrap gap-1.5">
                      {BUTTON_VARIANTS.map((variant) => (
                        <button
                          key={variant}
                          type="button"
                          onClick={() => setBtnVariant(variant)}
                          className={cn(
                            "rounded-md border px-2.5 py-1 text-xs font-medium capitalize transition-colors",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]",
                            btnVariant === variant
                              ? "border-[#6366F1] bg-indigo-950/70 text-indigo-100"
                              : "border-[#27272A] bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA]"
                          )}
                        >
                          {variant}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-[#A1A1AA]">
                      Size &amp; State
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {BUTTON_SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setBtnSize(size)}
                          className={cn(
                            "rounded-md border px-2.5 py-1 font-mono text-xs uppercase transition-colors",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]",
                            btnSize === size
                              ? "border-[#6366F1] bg-indigo-950/70 text-indigo-100"
                              : "border-[#27272A] bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA]"
                          )}
                        >
                          {size}
                        </button>
                      ))}
                      <button
                        type="button"
                        aria-pressed={btnLoading}
                        onClick={() => setBtnLoading((v) => !v)}
                        className={cn(
                          "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]",
                          btnLoading
                            ? "border-amber-600 bg-amber-950/60 text-amber-200"
                            : "border-[#27272A] bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA]"
                        )}
                      >
                        Loading
                      </button>
                      <button
                        type="button"
                        aria-pressed={btnDisabled}
                        onClick={() => setBtnDisabled((v) => !v)}
                        className={cn(
                          "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]",
                          btnDisabled
                            ? "border-red-700 bg-red-950/60 text-red-200"
                            : "border-[#27272A] bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA]"
                        )}
                      >
                        Disabled
                      </button>
                    </div>
                  </div>
                </div>

                {/* Code Line */}
                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5">
                  <code className="overflow-x-auto font-mono text-xs text-zinc-200 whitespace-nowrap">
                    {buttonSnippet}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    aria-label="Copy Button TSX snippet"
                    className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md border border-[#27272A] bg-[#18181B] px-2.5 text-xs text-zinc-200 transition-colors hover:border-zinc-500"
                  >
                    {copiedSnippet ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </section>

              {/* Atom 02: Badge Semantic Matrix */}
              <section
                aria-labelledby="badge-specimen-heading"
                className="flex flex-col justify-between gap-6 rounded-xl border border-[#27272A] bg-[#111114] p-6 lg:col-span-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3
                      id="badge-specimen-heading"
                      className="text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]"
                    >
                      Badge
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      High-contrast status chips with optional live telemetry dots.
                    </p>
                  </div>
                  <Badge variant="indigo">Atom</Badge>
                </div>

                <div className="flex flex-col gap-3 rounded-lg border border-[#27272A] bg-[#09090B] p-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="neutral" size={badgeSize} dot={badgeDot}>
                      REGION: IAD-01
                    </Badge>
                    <Badge variant="indigo" size={badgeSize} dot={badgeDot}>
                      NEXT.JS 15
                    </Badge>
                    <Badge variant="success" size={badgeSize} dot={badgeDot}>
                      200 OK · 14.2 MS
                    </Badge>
                    <Badge variant="warning" size={badgeSize} dot={badgeDot}>
                      P95 THRESHOLD
                    </Badge>
                    <Badge variant="danger" size={badgeSize} dot={badgeDot}>
                      SPAN DROPPED
                    </Badge>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-[#27272A] pt-3">
                    <Badge
                      variant="indigo"
                      size={badgeSize}
                      icon={<Code2 className="h-3 w-3" aria-hidden="true" />}
                    >
                      strict: true
                    </Badge>
                    <Badge
                      variant="success"
                      size={badgeSize}
                      icon={<Activity className="h-3 w-3" aria-hidden="true" />}
                    >
                      100% Sampling
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#27272A] pt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#A1A1AA]">Size:</span>
                    {(["sm", "md"] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setBadgeSize(sz)}
                        className={cn(
                          "rounded-md border px-2.5 py-1 font-mono text-xs uppercase transition-colors",
                          badgeSize === sz
                            ? "border-[#6366F1] bg-indigo-950/70 text-indigo-100"
                            : "border-[#27272A] bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA]"
                        )}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-pressed={badgeDot}
                    onClick={() => setBadgeDot((v) => !v)}
                    className={cn(
                      "rounded-md border px-3 py-1 text-xs font-medium transition-colors",
                      badgeDot
                        ? "border-emerald-700 bg-emerald-950/60 text-emerald-200"
                        : "border-[#27272A] bg-[#18181B] text-[#A1A1AA]"
                    )}
                  >
                    Status Dot: {badgeDot ? "On" : "Off"}
                  </button>
                </div>
              </section>
            </div>
          )}

          {showMolecules && (
            <div className="flex flex-col gap-6">
              {/* Molecule 01: Card Variants */}
              <section
                aria-labelledby="card-specimen-heading"
                className="flex flex-col gap-5 pt-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3
                      id="card-specimen-heading"
                      className="text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]"
                    >
                      Card
                    </h3>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      Semantic <code className="font-mono text-xs text-zinc-200">&lt;article&gt;</code>{" "}
                      surfaces with header, content, and footer slots—never nested.
                    </p>
                  </div>
                  <Badge variant="indigo">Molecule</Badge>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <Card variant="default">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle>Default Surface</CardTitle>
                        <Badge variant="neutral" size="sm">
                          default
                        </Badge>
                      </div>
                      <CardDescription>
                        Baseline hairline container for dense trace summaries.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="font-mono text-2xl font-semibold text-[#FAFAFA] tabular-nums">
                        14.2 ms
                      </div>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        Synthetic p95 edge execution across 4 spans.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <span className="font-mono text-xs text-[#A1A1AA]">iad-01</span>
                      <Button variant="ghost" size="sm" onClick={onOpenPayloadModal}>
                        Inspect
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card variant="elevated">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle>Elevated Surface</CardTitle>
                        <Badge variant="indigo" size="sm">
                          elevated
                        </Badge>
                      </div>
                      <CardDescription>
                        Lifted zinc plane with soft depth for featured telemetry alerts.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="font-mono text-2xl font-semibold text-[#FAFAFA] tabular-nums">
                        99.98%
                      </div>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        Synthetic ingest delivery ratio without sampling drop.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <span className="font-mono text-xs text-[#A1A1AA]">202 ACCEPTED</span>
                      <Button variant="secondary" size="sm" onClick={onOpenTrialModal}>
                        Configure
                      </Button>
                    </CardFooter>
                  </Card>

                  <Card variant="interactive">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle>Interactive Surface</CardTitle>
                        <Badge variant="success" size="sm" dot>
                          interactive
                        </Badge>
                      </div>
                      <CardDescription>
                        Responsive border transition for clickable span and drawer triggers.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="font-mono text-2xl font-semibold text-[#FAFAFA] tabular-nums">
                        18,420
                      </div>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        Synthetic column rows scanned in 6.8 ms.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <span className="font-mono text-xs text-[#A1A1AA]">clickhouse</span>
                      <Button variant="outline" size="sm" onClick={onOpenPayloadModal}>
                        View JSON
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </section>

              {/* Molecule 02: Accessible Modal Launchers */}
              <section
                aria-labelledby="modal-specimen-heading"
                className="flex flex-col gap-5 rounded-xl border border-[#27272A] bg-[#111114] p-6 md:flex-row md:items-center md:justify-between"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-3">
                    <h3
                      id="modal-specimen-heading"
                      className="text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]"
                    >
                      Modal
                    </h3>
                    <Badge variant="indigo">Molecule</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    Focus-managed <code className="font-mono text-xs text-zinc-200">role=&quot;dialog&quot;</code>{" "}
                    surfaces with <kbd className="rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">Esc</kbd>{" "}
                    dismissal, backdrop click, body scroll lock, and automatic trigger focus return.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="primary"
                    size="md"
                    leftIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
                    onClick={onOpenTrialModal}
                  >
                    Provisioning Modal (md)
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    leftIcon={<Layers className="h-4 w-4" aria-hidden="true" />}
                    onClick={onOpenPayloadModal}
                  >
                    Span Inspector Modal (lg)
                  </Button>
                  <Button
                    variant="danger"
                    size="md"
                    leftIcon={<ShieldAlert className="h-4 w-4" aria-hidden="true" />}
                    onClick={onOpenDangerModal}
                  >
                    Confirm Purge Modal (sm)
                  </Button>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
