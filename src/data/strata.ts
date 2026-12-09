export type SpanStatus = "ok" | "slow" | "warn";

export interface TraceSpan {
  id: string;
  service: string;
  operation: string;
  region: string;
  durationMs: number;
  offsetPct: number;
  widthPct: number;
  status: SpanStatus;
  attributes: Record<string, string>;
}

export const SYNTHETIC_TRACES: readonly TraceSpan[] = [
  {
    id: "sp_01J9X4K2",
    service: "edge-gateway",
    operation: "POST /v1/ingest/spans",
    region: "iad-01",
    durationMs: 2.4,
    offsetPct: 0,
    widthPct: 18,
    status: "ok",
    attributes: {
      "http.status_code": "202",
      "net.protocol": "h3",
      "tls.cipher": "TLS_AES_256_GCM_SHA384",
    },
  },
  {
    id: "sp_01J9X4K3",
    service: "token-verifier",
    operation: "verifyEdgeSignature",
    region: "iad-01",
    durationMs: 4.1,
    offsetPct: 18,
    widthPct: 28,
    status: "ok",
    attributes: {
      "auth.key_id": "key_prod_94f",
      "cache.hit": "true",
      "cpu.budget_ms": "5.0",
    },
  },
  {
    id: "sp_01J9X4K4",
    service: "column-index",
    operation: "SELECT trace_buckets",
    region: "iad-02",
    durationMs: 6.8,
    offsetPct: 46,
    widthPct: 44,
    status: "slow",
    attributes: {
      "db.system": "clickhouse",
      "rows.scanned": "18,420",
      "partition.pruned": "11/12",
    },
  },
  {
    id: "sp_01J9X4K5",
    service: "stream-flush",
    operation: "emitLiveFrame",
    region: "iad-01",
    durationMs: 0.9,
    offsetPct: 90,
    widthPct: 10,
    status: "ok",
    attributes: {
      "ws.frame_bytes": "1,248",
      "compression": "zstd",
      "drop_rate": "0.00%",
    },
  },
];

export interface AtomicMatrixRow {
  component: string;
  layer: "Atom" | "Molecule" | "Organism";
  element: string;
  a11yContract: string;
  apiSurface: string;
}

export const ATOMIC_SPEC_ROWS: readonly AtomicMatrixRow[] = [
  {
    component: "Button",
    layer: "Atom",
    element: "<button>",
    a11yContract: "Keyboard focus ring, aria-busy on loading, explicit type",
    apiSurface: "variant, size, loading, leftIcon, rightIcon",
  },
  {
    component: "Badge",
    layer: "Atom",
    element: "<span>",
    a11yContract: "WCAG AA tinted borders, non-color status text",
    apiSurface: "variant, size, dot, icon",
  },
  {
    component: "Card",
    layer: "Molecule",
    element: "<article>",
    a11yContract: "Semantic landmark composition without nested cards",
    apiSurface: "variant, CardHeader, CardTitle, CardContent, CardFooter",
  },
  {
    component: "Modal",
    layer: "Molecule",
    element: "role=dialog",
    a11yContract: "aria-modal, Escape close, scroll lock, focus return",
    apiSurface: "open, onClose, title, description, size, footer",
  },
  {
    component: "MobileNavDrawer",
    layer: "Organism",
    element: "<aside> + <nav>",
    a11yContract: "aria-expanded trigger, Escape dismiss, backdrop trap",
    apiSurface: "open, onClose, links, onAction",
  },
];

export interface PlanTier {
  id: string;
  name: string;
  monthlyPrice: string;
  annualPrice: string;
  summary: string;
  allowance: string;
  features: readonly string[];
  highlighted?: boolean;
}

export const SYNTHETIC_PLANS: readonly PlanTier[] = [
  {
    id: "starter",
    name: "Developer",
    monthlyPrice: "$0",
    annualPrice: "$0",
    summary: "Local trace inspection and full atomic component access for solo builds.",
    allowance: "Up to 5M synthetic spans / mo",
    features: [
      "100% head-based & tail trace sampling",
      "7-day hot span retention",
      "Full Next.js 15 & TypeScript UI kit",
    ],
  },
  {
    id: "pro",
    name: "Team",
    monthlyPrice: "$49",
    annualPrice: "$39",
    summary: "Shared latency budgets, region waterfalls, and live alert modals for product teams.",
    allowance: "100M spans / mo included",
    features: [
      "Sub-second p99 waterfall queries",
      "30-day retention across 12 regions",
      "Strict CI token & telemetry drift checks",
    ],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Scale",
    monthlyPrice: "$240",
    annualPrice: "$199",
    summary: "Dedicated column partitions and custom retention SLAs for high-throughput fleets.",
    allowance: "1B+ spans / mo custom",
    features: [
      "Dedicated VPC ingest endpoints",
      "90-day cold + hot span replay",
      "Custom SSO & audit log exports",
    ],
  },
];
