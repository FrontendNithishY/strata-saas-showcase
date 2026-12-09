# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 15 App Router, TypeScript (strict), Tailwind CSS, ESLint (strict). Supports static export (`output: 'export'` via `GITHUB_PAGES` env or default build) for GitHub Pages deployment while remaining standard Next.js 15 App Router compatible.

## Users

Platform engineers, SREs, and backend product teams operating distributed services who need sub-second trace inspection, latency attribution, and a unified UI design language across operational surfaces.

## Product Purpose

Strata is a cloud telemetry and distributed trace inspection SaaS platform. Its marketing landing page communicates how Strata captures structured spans at the edge without sampling blindness, lets visitors interact with live synthetic trace & atomic component demonstrations, and showcases the underlying atomic design system (Atoms, Molecules, Organisms) powering the product.

## Positioning

Instead of opaque agent bloat or disconnected metric dashboards, Strata treats every request span as a structured, inspectable layer—exposing its exact atomic UI primitives alongside live synthetic trace filtering so engineers evaluate both performance clarity and interface craft in one surface.

## Operating Context

Evaluated by engineering leads and technical founders in desktop and mobile browsers before adopting or trialing telemetry tooling. Visitors expect crisp technical credibility, zero-jank interactive controls, semantic HTML5 structure, keyboard accessibility, and clear proof rather than vague marketing slogans.

## Capabilities and Constraints

- Next.js 15 App Router with strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) and strict ESLint.
- Atomic Design hierarchy (`atoms`: Button, Badge; `molecules`: Card, Modal; `organisms`: MobileNavDrawer, Header, Hero, ComponentShowcase, Architecture/Pricing/Footer sections).
- Responsive mobile navigation drawer with accessible focus/keyboard handling (`Escape` to close, backdrop click, ARIA attributes).
- Clean semantic HTML5 markup (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- Synthetic demonstration data only; no fabricated customer logos, fake third-party benchmarks, or real API endpoints claimed as live production.
- Public GitHub repository under `FrontendNithishY` with GitHub Pages deployment workflow.

## Brand Commitments

- Brand name: Strata (synthetic demonstration product).
- Craft bar & category-standard reference: Vercel (razor-sharp dark-mode developer SaaS precision, crisp 1px borders, effortless responsive hierarchy, zero clutter).
- Surface must deliver both a persuasive SaaS marketing landing page and an interactive Atomic Design component showcase (Buttons, Badges, Modals, Cards).

## Evidence on Hand

- Synthetic telemetry span records, latency distributions, and live interactive component state previews authored locally and labeled synthetic.
- No external customer testimonials, real pricing contracts, or third-party logos on hand; future real proof would replace synthetic examples.

## Product Principles

1. Show the mechanism immediately: demonstrate trace layers and atomic UI primitives interactively rather than burying them under generic feature cards.
2. Enforce structural honesty: every showcase example uses the exact same typed atomic components that build the page itself.
3. Preserve semantic clarity and keyboard-first accessibility across mobile drawers, modals, and interactive states.
4. Keep demonstration data clearly synthetic and avoid unverified commercial claims.

## Accessibility & Inclusion

Semantic HTML5 landmarks, WCAG AA color contrast (>= 4.5:1 body, >= 3:1 large text), keyboard-navigable modals and mobile drawer (`Escape` handling, ARIA roles/labels, visible focus indicators), and `prefers-reduced-motion` support.
