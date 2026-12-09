"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import { Modal } from "@/components/molecules/Modal";
import { SYNTHETIC_TRACES } from "@/data/strata";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { ComponentShowcase } from "./ComponentShowcase";
import { ArchitectureSection } from "./ArchitectureSection";
import { PlansSection } from "./PlansSection";
import { Footer } from "./Footer";

type ActiveModal = "trial" | "payload" | "danger" | null;

/**
 * Root client coordinator connecting semantic page sections, mobile navigation drawer,
 * and interactive atomic Modal specimens.
 */
export function StrataLandingPage() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [selectedPlan, setSelectedPlan] = useState("Team");
  const [workspaceEmail, setWorkspaceEmail] = useState("");
  const [provisioned, setProvisioned] = useState(false);
  const [purgedNotice, setPurgedNotice] = useState(false);

  const openTrialWithPlan = (planName: string) => {
    setSelectedPlan(planName);
    setProvisioned(false);
    setActiveModal("trial");
  };

  const handleProvisionSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProvisioned(true);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setPurgedNotice(false);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA]">
      <Header
        onOpenTrialModal={() => openTrialWithPlan("Developer")}
        onOpenModalDemo={() => setActiveModal("payload")}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          onOpenTrialModal={() => openTrialWithPlan("Developer")}
          onOpenModalDemo={() => setActiveModal("payload")}
        />

        <ComponentShowcase
          onOpenTrialModal={() => openTrialWithPlan("Team")}
          onOpenPayloadModal={() => setActiveModal("payload")}
          onOpenDangerModal={() => setActiveModal("danger")}
        />

        <ArchitectureSection />

        <PlansSection onSelectPlan={openTrialWithPlan} />
      </main>

      <Footer />

      {/* Medium Modal: Synthetic Workspace Provisioning */}
      <Modal
        open={activeModal === "trial"}
        onClose={handleCloseModal}
        size="md"
        title={`Provision ${selectedPlan} Trace Sandbox`}
        description="Synthetic interactive dialog demonstrating form state inside Strata's Modal molecule."
        footer={
          provisioned ? (
            <Button variant="primary" size="md" onClick={handleCloseModal}>
              Done
            </Button>
          ) : (
            <>
              <Button variant="ghost" size="md" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button type="submit" form="trial-form" variant="primary" size="md">
                Generate Synthetic Key
              </Button>
            </>
          )
        }
      >
        {provisioned ? (
          <div className="flex flex-col gap-3 rounded-lg border border-emerald-800/70 bg-emerald-950/35 p-4">
            <div className="flex items-center gap-2 text-emerald-200 font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Synthetic sandbox initialized ({selectedPlan})</span>
            </div>
            <p className="text-xs text-zinc-300">
              Demo ingest token for{" "}
              <span className="font-mono text-zinc-100">
                {workspaceEmail || "engineer@example.dev"}
              </span>
              :
            </p>
            <code className="rounded border border-emerald-800/60 bg-[#09090B] px-3 py-2 font-mono text-xs text-emerald-300">
              str_synth_live_94f8a21c0e
            </code>
          </div>
        ) : (
          <form id="trial-form" onSubmit={handleProvisionSubmit} className="flex flex-col gap-4">
            <div className="flex items-center justify-between rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5">
              <span className="text-xs text-[#A1A1AA]">Selected tier</span>
              <Badge variant="indigo" size="sm">
                {selectedPlan}
              </Badge>
            </div>
            <label className="flex flex-col gap-1.5 text-xs font-medium text-zinc-200">
              <span>Work email (synthetic demo only)</span>
              <input
                type="email"
                required
                value={workspaceEmail}
                onChange={(e) => setWorkspaceEmail(e.target.value)}
                placeholder="alex@company.dev"
                className="h-10 rounded-lg border border-[#27272A] bg-[#09090B] px-3 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:border-[#6366F1] focus:outline-none focus:ring-2 focus:ring-[#6366F1]/40"
              />
            </label>
          </form>
        )}
      </Modal>

      {/* Large Modal: Span JSON Payload Inspector */}
      <Modal
        open={activeModal === "payload"}
        onClose={handleCloseModal}
        size="lg"
        title="Synthetic Span Payload Inspector"
        description="Large modal size displaying structured OpenTelemetry-compatible span attributes."
        footer={
          <>
            <Badge variant="success" size="sm" dot>
              Valid Schema
            </Badge>
            <Button variant="primary" size="sm" onClick={handleCloseModal}>
              Close Inspector
            </Button>
          </>
        }
      >
        <pre className="max-h-72 overflow-auto rounded-lg border border-[#27272A] bg-[#09090B] p-4 font-mono text-xs leading-relaxed text-zinc-200">
          {JSON.stringify(
            {
              traceId: "tr_98a4c1f0",
              synthetic: true,
              spans: SYNTHETIC_TRACES,
            },
            null,
            2
          )}
        </pre>
      </Modal>

      {/* Small Modal: Destructive Purge Confirmation */}
      <Modal
        open={activeModal === "danger"}
        onClose={handleCloseModal}
        size="sm"
        title="Purge Synthetic Buffer?"
        description="Small confirmation dialog demonstrating high-contrast destructive Button pairing."
        footer={
          purgedNotice ? (
            <Button variant="primary" size="sm" onClick={handleCloseModal}>
              Close
            </Button>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={handleCloseModal}>
                Keep Buffer
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setPurgedNotice(true)}
              >
                Confirm Purge
              </Button>
            </>
          )
        }
      >
        {purgedNotice ? (
          <p className="text-sm text-emerald-300">
            Synthetic in-memory span buffer cleared cleanly.
          </p>
        ) : (
          <p className="text-sm text-[#A1A1AA]">
            This clears the demonstration trace buffer for{" "}
            <code className="font-mono text-xs text-zinc-200">tr_98a4c1f0</code>.
            No external data is affected.
          </p>
        )}
      </Modal>
    </div>
  );
}
