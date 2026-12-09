---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface Brief: Strata Landing & Atomic Showcase (`src/app/page.tsx`)

- **Scope & Mode:** Whole landing page and interactive component showcase (`persuade`).
- **Audience & Job:** Platform engineers, SREs, and frontend leads evaluating Strata's distributed telemetry engine and inspecting its reusable Atomic Design UI primitives.
- **Constraints:** Next.js 15 App Router, TypeScript strict, Tailwind CSS, strict ESLint, semantic HTML5 landmarks, responsive mobile navigation drawer, synthetic demo data labeled clearly, Vercel-grade craft bar.
- **Signature Interaction & Motion:** Tabbed Atomic Design workbench (Buttons, Badges, Cards, Modals) with live state/variant toggles, focus-managed Modal dialogs, responsive slide-over MobileNavDrawer, and interactive synthetic trace span selector with restrained exponential ease-out transitions.

## Direction contract

THESIS: Strata proves both operational telemetry speed and engineering UI rigor in one surface by letting visitors inspect live synthetic distributed traces built directly from the same typed atomic components showcased below, refusing disconnected static marketing screenshots.

OWN-WORLD: Category-standard dark developer SaaS palette held at Vercel-level restraint—obsidian ground (`#09090B`), elevated zinc surfaces (`#18181B`), crisp 1px structural hairlines (`#27272A`), high-contrast off-white ink (`#FAFAFA`), muted zinc secondary copy (`#A1A1AA`), and focused indigo (`#6366F1`) plus semantic emerald/amber telemetry states; Geist/Plus Jakarta Sans display and body paired with Geist Mono for trace timings and component tokens.

STORY: A visitor immediately understands Strata as zero-blind-spot edge telemetry, trusts its engineering craft through responsive trace inspection and strict TypeScript/atomic architecture, and either launches the interactive component modal demo or explores the atomic showcase and deployment tiers.

FIRST VIEWPORT: Top semantic header (`<header>` with brand mark, 4 navigation links, primary CTA, and mobile drawer trigger on `<768px`), centered high-contrast headline (`max-w` ~18ch), concise two-line value proposition, dual primary/secondary action buttons (`Start Free Trace` opening an interactive trial modal + `Explore Atomic System`), and a full-width 3-column bento preview frame displaying live synthetic trace spans alongside Button/Badge and Card/Modal previews matching `canon.html`.

FORM: Category Standard (Canon) aligned to the Vercel developer-SaaS quality bar, candidate 1 of the chosen canon path, `seed:f66fb40575d2575d`.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
