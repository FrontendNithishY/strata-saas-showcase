# Strata — SaaS Marketing Landing Page & Atomic UI Component Showcase

A responsive SaaS landing page and interactive Atomic Design component workbench built with **Next.js 15 App Router**, **TypeScript** (`strict` + `noUncheckedIndexedAccess`), and **Tailwind CSS v4**.

## Atomic Design Architecture

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx              # Semantic HTML5 shell, Geist fonts, skip link
│   └── page.tsx                # App Router entry point
├── components/
│   ├── atoms/
│   │   ├── Badge.tsx           # 5 semantic status variants, 2 sizes, live telemetry dot
│   │   └── Button.tsx          # 5 variants, 3 sizes, loading/aria-busy, icon slots
│   ├── molecules/
│   │   ├── Card.tsx            # Semantic <article> surface with header/content/footer slots
│   │   └── Modal.tsx           # Accessible dialog (Escape, backdrop click, scroll lock, focus return)
│   └── organisms/
│       ├── Header.tsx          # Sticky semantic header with responsive mobile trigger
│       ├── MobileNavDrawer.tsx # Slide-over mobile navigation drawer with ARIA & Escape trap
│       ├── HeroSection.tsx     # Hero + interactive synthetic trace span waterfall
│       ├── ComponentShowcase.tsx # Tabbed Atomic Design workbench & live TSX snippet copier
│       ├── ArchitectureSection.tsx # Semantic HTML5 & TypeScript contract specification table
│       ├── PlansSection.tsx    # Monthly/annual deployment tier cards
│       └── Footer.tsx          # Semantic footer navigation
└── data/
    └── strata.ts               # Typed synthetic trace spans, spec rows, and tier data
```

## Scripts

- `npm run dev` — Start Next.js 15 development server
- `npm run typecheck` — Strict TypeScript type checking (`tsc --noEmit`)
- `npm run lint` — Strict ESLint check (`--max-warnings=0`)
- `npm run build` — Production static export build (`out/`)

## Deployment

Configured for GitHub Pages static deployment via `.github/workflows/deploy.yml` (`output: "export"` in `next.config.ts`) and compatible with Vercel out of the box.
