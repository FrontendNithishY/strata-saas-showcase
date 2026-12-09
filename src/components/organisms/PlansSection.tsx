"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/molecules/Card";
import { SYNTHETIC_PLANS } from "@/data/strata";
import { cn } from "@/lib/cn";

export interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
}

/**
 * Synthetic SaaS pricing & deployment tier section demonstrating Card molecules
 * and billing cadence toggle.
 */
export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="plans"
      aria-labelledby="plans-heading"
      className="border-b border-[#27272A] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2
              id="plans-heading"
              className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl"
            >
              Predictable span pricing
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              Illustrative synthetic tier structure demonstrating elevated and
              interactive Card molecules in a responsive 3-column grid.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cadence"
            className="inline-flex w-fit items-center rounded-lg border border-[#27272A] bg-[#111114] p-1"
          >
            <button
              type="button"
              aria-pressed={!annual}
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                !annual
                  ? "bg-[#FAFAFA] text-[#09090B]"
                  : "text-[#A1A1AA] hover:text-[#FAFAFA]"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={annual}
              onClick={() => setAnnual(true)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                annual
                  ? "bg-[#FAFAFA] text-[#09090B]"
                  : "text-[#A1A1AA] hover:text-[#FAFAFA]"
              )}
            >
              <span>Annual</span>
              <span
                className={cn(
                  "font-mono text-[10px] font-semibold",
                  annual ? "text-emerald-700" : "text-emerald-400"
                )}
              >
                -20%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SYNTHETIC_PLANS.map((plan) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <Card
                key={plan.id}
                variant={plan.highlighted ? "elevated" : "default"}
                className={cn(
                  plan.highlighted && "border-[#6366F1]/70"
                )}
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{plan.name}</CardTitle>
                    {plan.highlighted && (
                      <Badge variant="indigo" size="sm">
                        Recommended
                      </Badge>
                    )}
                  </div>
                  <CardDescription>{plan.summary}</CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col gap-5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold tracking-[-0.03em] text-[#FAFAFA] tabular-nums">
                      {price}
                    </span>
                    <span className="text-sm text-[#A1A1AA]">/ month</span>
                  </div>

                  <p className="font-mono text-xs text-zinc-300">
                    {plan.allowance}
                  </p>

                  <ul className="flex flex-col gap-2.5 text-sm text-zinc-200">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    variant={plan.highlighted ? "primary" : "outline"}
                    size="md"
                    fullWidth
                    onClick={() => onSelectPlan(plan.name)}
                  >
                    Select {plan.name}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
