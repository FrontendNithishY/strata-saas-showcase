"use client";

import { useState } from "react";
import { ArrowRight, Layers, ShieldCheck, Terminal } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import { SYNTHETIC_TRACES, type SpanStatus } from "@/data/strata";
import { cn } from "@/lib/cn";

export interface HeroSectionProps {
  onOpenTrialModal: () => void;
  onOpenModalDemo: () => void;
}

const STATUS_BADGE_MAP: Record<
  SpanStatus,
  { variant: "success" | "warning" | "danger"; label: string }
> = {
  ok: { variant: "success", label: "200 OK" },
  slow: { variant: "warning", label: "P95 SLOW" },
  warn: { variant: "danger", label: "DEGRADED" },
};

/**
 * First-viewport SaaS hero and interactive 3-column bento preview frame
 * pairing live synthetic trace selection with atomic UI primitives.
 */
export function HeroSection({
  onOpenTrialModal,
  onOpenModalDemo,
}: HeroSectionProps) {
  const [selectedSpanId, setSelectedSpanId] = useState<string>(
    SYNTHETIC_TRACES[2]?.id ?? SYNTHETIC_TRACES[0]?.id ?? ""
  );

  const activeSpan =
    SYNTHETIC_TRACES.find((span) => span.id === selectedSpanId) ??
    SYNTHETIC_TRACES[0];

  return (
    <section
      id="telemetry"
      aria-labelledby="hero-heading"
      className="relative border-b border-[#27272A] px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-semibold tracking-[-0.04em] text-[#FAFAFA] sm:text-6xl lg:text-[4rem] lg:leading-[1.04]"
          >
            Cloud telemetry built on inspectable atomic layers.
          </h1>
          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Capture distributed edge spans without sampling blind spots, then
            ship every dashboard surface with Strata&apos;s strict TypeScript
            Buttons, Badges, Cards, and Modals.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button
              id="hero-primary-cta"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              onClick={onOpenTrialModal}
            >
              Start Free Trace
            </Button>
            <a
              href="#components"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[#27272A] bg-[#18181B] px-5 text-sm font-medium text-[#FAFAFA] transition-colors duration-200 hover:border-zinc-500 hover:bg-zinc-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              Explore Atomic System
            </a>
          </div>
        </div>

        <div
          aria-label="Interactive telemetry and component preview"
          className="mt-14 rounded-2xl border border-[#27272A] bg-[#111114] p-4 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] pb-4">
            <div className="flex items-center gap-3">
              <Badge variant="indigo" dot>
                Synthetic Trace Stream
              </Badge>
              <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                trace_id: tr_98a4c1f0 · total: 14.2 ms
              </span>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              Select a span row to inspect live attributes
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Column 1: Interactive Trace Waterfall */}
            <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-4 lg:col-span-2">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#FAFAFA]">
                  Distributed Span Waterfall
                </span>
                <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                  0 ms — 15.0 ms
                </span>
              </div>

              <div className="flex flex-col gap-2" role="listbox" aria-label="Synthetic trace spans">
                {SYNTHETIC_TRACES.map((span) => {
                  const isSelected = span.id === activeSpan?.id;
                  const statusCfg = STATUS_BADGE_MAP[span.status];
                  return (
                    <button
                      key={span.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setSelectedSpanId(span.id)}
                      className={cn(
                        "grid w-full grid-cols-12 items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]",
                        isSelected
                          ? "border-[#6366F1] bg-[#14141C]"
                          : "border-[#27272A] bg-[#111114] hover:border-zinc-600"
                      )}
                    >
                      <div className="col-span-5 min-w-0 sm:col-span-4">
                        <div className="truncate text-xs font-semibold text-[#FAFAFA]">
                          {span.service}
                        </div>
                        <div className="truncate font-mono text-[11px] text-[#A1A1AA]">
                          {span.operation}
                        </div>
                      </div>

                      <div className="col-span-4 sm:col-span-5">
                        <div className="h-2 w-full rounded-full bg-zinc-900 overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-300",
                              span.status === "slow"
                                ? "bg-amber-400"
                                : "bg-[#6366F1]"
                            )}
                            style={{
                              marginLeft: `${span.offsetPct}%`,
                              width: `${span.widthPct}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div className="col-span-3 flex items-center justify-end gap-2">
                        <span className="hidden sm:inline-flex">
                          <Badge variant={statusCfg.variant} size="sm">
                            {statusCfg.label}
                          </Badge>
                        </span>
                        <span className="font-mono text-xs text-zinc-200 tabular-nums">
                          {span.durationMs.toFixed(1)} ms
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Active Span Inspector + Modal/Atomic Quick Trigger */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#27272A] bg-[#09090B] p-4">
              {activeSpan && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FAFAFA]">
                      <Terminal className="h-3.5 w-3.5 text-[#6366F1]" aria-hidden="true" />
                      Selected Span
                    </span>
                    <Badge
                      variant={STATUS_BADGE_MAP[activeSpan.status].variant}
                      size="sm"
                      dot
                    >
                      {activeSpan.region}
                    </Badge>
                  </div>

                  <div className="rounded-lg border border-[#27272A] bg-[#111114] p-3 font-mono text-xs">
                    <div className="mb-2 flex items-center justify-between text-zinc-300">
                      <span>{activeSpan.id}</span>
                      <span className="tabular-nums text-[#FAFAFA]">
                        {activeSpan.durationMs.toFixed(1)} ms
                      </span>
                    </div>
                    <dl className="flex flex-col gap-1.5 border-t border-[#27272A] pt-2 text-[11px]">
                      {Object.entries(activeSpan.attributes).map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between gap-2">
                          <dt className="text-[#A1A1AA] truncate">{k}</dt>
                          <dd className="text-zinc-200 truncate">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2.5 border-t border-[#27272A] pt-3">
                <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Built with Strata Molecules
                  </span>
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={onOpenModalDemo}
                >
                  Open Span Payload Modal
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
