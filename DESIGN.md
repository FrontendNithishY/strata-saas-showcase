---
name: Strata
description: Obsidian-ground edge telemetry & atomic UI component design system.
colors:
  primary: "#6366f1"
  primary-hover: "#5558e8"
  action-solid: "#fafafa"
  action-ink: "#09090b"
  ground-obsidian: "#09090b"
  surface-panel: "#111114"
  surface-elevated: "#18181b"
  border-hairline: "#27272a"
  text-primary: "#fafafa"
  text-secondary: "#a1a1aa"
  status-success: "#34d399"
  status-warning: "#fbbf24"
  status-danger: "#f87171"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.action-solid}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "#e4e4e7"
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  card-default:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Strata

## Overview

**Creative North Star: "The Calibrated Workbench"**

Strata pairs obsidian-dark telemetry clarity with crisp 1px structural hairlines modeled on Vercel-grade developer tooling. Rather than hiding UI craft behind marketing abstractions, every surface uses the same typed Atomic Design primitives—Buttons, Badges, Cards, Modals, and a responsive Mobile Navigation Drawer—rendered against quiet neutral planes.

High-contrast off-white ink carries reading hierarchy while saturated indigo and semantic status tones appear sparingly to mark interactive selections, live telemetry endpoints, and active states.

**Key Characteristics:**
- Continuous obsidian canvas (`#09090B`) divided by 1px hairline borders (`#27272A`)
- Monochrome primary action (`#FAFAFA` on `#09090B`) paired with focused indigo (`#6366F1`) for active workbench controls
- Strict tabular numerals (`tabular-nums`) and `Geist Mono` reserved exclusively for span IDs, latency timings, and TSX code snippets
- Atomic hierarchy enforced cleanly across Atoms, Molecules, and Organisms

## Colors

The palette anchors on near-black obsidian and zinc neutrals so semantic status indicators and active selections read without visual noise.

### Primary
- **Signal Indigo** (#6366f1): Active control borders, focus-visible rings, caret color, and secondary CTA buttons.
- **Signal Indigo Hover** (#5558e8): Hover state on secondary action buttons.

### Neutral
- **Obsidian Ground** (#09090b): Page background and sunken code/preview wells.
- **Panel Zinc** (#111114): Default card surfaces, table containers, and interactive workbench panels.
- **Elevated Zinc** (#18181b): Outline button surfaces, elevated cards, and modal headers.
- **Hairline Zinc** (#27272a): Universal 1px structural divider and container border.
- **Chalk Ink** (#fafafa): Primary headings, monochrome primary CTAs, and active tab pills.
- **Muted Zinc** (#a1a1aa): Secondary descriptions, table headers, and muted telemetry labels (maintains >= 4.5:1 contrast on `#09090b` and `#111114`).

### Semantic Status
- **Telemetry Emerald** (#34d399): Healthy `200 OK` spans, sampling badges, and feature checkmarks.
- **Threshold Amber** (#fbbf24): Slow `P95` span waterfall bars and warning badges.
- **Drop Crimson** (#f87171): Error states and destructive confirmation actions.

### Named Rules
**The Hairline Boundary Rule.** Containers define separation through 1px borders (`#27272A`) and subtle tonal steps (`#09090B` -> `#111114` -> `#18181B`) rather than heavy drop shadows.

## Typography

**Display Font:** Geist (fallback: `ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Geist (fallback: `ui-sans-serif, system-ui, sans-serif`)
**Label/Mono Font:** Geist Mono (fallback: `ui-monospace, monospace`)

**Character:** Tight, geometric sans-serif headings paired with crisp monospaced telemetry measurements.

### Hierarchy
- **Display** (600, `4rem` on desktop / `2.25rem` mobile, `1.04` line-height, `-0.04em` tracking): Hero thesis headline only.
- **Headline** (600, `2.25rem`, `1.15` line-height, `-0.03em` tracking): Major section headings (`Atomic component showcase`, `Strict atomic hierarchy`, `Predictable span pricing`).
- **Title** (600, `1.125rem`, `1.35` line-height, `-0.02em` tracking): Card titles, modal headers, and specimen headings.
- **Body** (400, `1rem`, `1.6` line-height): Section descriptions and prose capped at `56ch`–`65ch`.
- **Label** (500, `0.75rem`, `1.4` line-height): Monospace span IDs, latency timings (`tabular-nums`), and inline TSX snippets.

### Named Rules
**The Earned Monospace Rule.** `Geist Mono` is used strictly for trace IDs, latency timings, HTTP/DB attributes, and TSX code lines—never as decorative eyebrow labels above headings.

## Layout

Pages center inside a `max-w-6xl` (`1152px`) container with `16px` (`px-4`), `24px` (`sm:px-6`), and `32px` (`lg:px-8`) horizontal padding. Sections are separated by full-width 1px `#27272A` horizontal rules with `80px`–`96px` vertical section padding. Grids collapse cleanly from 3-column bento/pricing layouts on desktop (`lg:grid-cols-3` / `md:grid-cols-3`) to single-column stacks on mobile viewports (`390px`), with desktop navigation transitioning into a slide-over `MobileNavDrawer` below `768px`.

## Elevation & Depth

Strata relies primarily on flat tonal layering (`#09090B` -> `#111114` -> `#18181B`) bounded by 1px borders. Shadows are reserved exclusively for lifted action emphasis, elevated cards, and modal overlays (`rgba(0,0,0,0.75–0.85)`).

### Shadow Vocabulary
- **Elevated Card** (`box-shadow: 0 14px 34px -12px rgba(0,0,0,0.75)`): Applied to `Card variant="elevated"` and highlighted plan tiers.
- **Modal Dialog** (`box-shadow: 0 24px 64px -12px rgba(0,0,0,0.85)`): Applied to open `Modal` dialogs above the blurred backdrop.

### Named Rules
**The Flat-By-Default Rule.** Standard panels and default cards carry zero shadow; depth signals modal focus or featured tier emphasis.

## Shapes

Interactive controls use tight, technical corner radii (`6px` small buttons, `8px` default buttons/inputs/tabs, `12px` cards and modals, `16px` hero preview container) and full pill capsules (`9999px`) solely for `Badge` status chips.

## Components

### Buttons
- **Shape:** `6px` (`sm`) or `8px` (`md`/`lg`) rounded rectangle with 1px solid border.
- **Primary:** `#FAFAFA` fill, `#09090B` text, `10px 16px` (`md`), subtle white ambient shadow.
- **Hover / Focus:** `#E4E4E7` hover fill; 2px `#6366F1` focus-visible ring with `2px` `#09090B` offset.
- **Secondary / Outline / Ghost / Danger:** Indigo `#6366F1` secondary fill, `#18181B` outline with `#27272A` border, transparent ghost with hover tint, and crimson-tinted danger surface.

### Chips (Badges)
- **Style:** Full-pill (`9999px`), `whitespace-nowrap`, 1px semantic tinted border, optional `6px` leading dot.
- **State:** `neutral`, `indigo`, `success`, `warning`, `danger` across `sm` and `md` sizes.

### Cards / Containers
- **Corner Style:** `12px` (`rounded-xl`).
- **Background:** `#111114` (`default`/`interactive`) or `#18181B` (`elevated`).
- **Shadow Strategy:** None on `default`/`interactive`; `0 14px 34px -12px rgba(0,0,0,0.75)` on `elevated`.
- **Border:** 1px `#27272A` (`hover:border-zinc-500` on `interactive`).
- **Internal Padding:** `24px` (`p-6`) with `16px` vertical gap.

### Navigation
- Sticky `64px` top `<header>` with `#09090B/90` backdrop blur, 4 anchor links, and desktop actions (`md:flex`). Below `768px`, collapses to a menu trigger opening `MobileNavDrawer` (`<aside role="dialog">`) with `Escape` close and focus restoration.

## Do's and Don'ts

### Do:
- **Do** enforce `tabular-nums` on every latency metric, price, and counter.
- **Do** keep `Badge` pills single-line (`whitespace-nowrap`) with high-contrast tinted borders.
- **Do** return keyboard focus to the triggering element whenever `Modal` or `MobileNavDrawer` closes.

### Don't:
- **Don't** place eyebrow or kicker labels above headings; let each heading carry its own weight.
- **Don't** nest `<Card>` components inside another bordered card container.
- **Don't** use gradient text, hard offset shadows, or one-sided accent borders.
