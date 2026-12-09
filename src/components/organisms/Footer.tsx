import { BrandMark } from "./BrandMark";

/**
 * Semantic site footer with navigation anchors and synthetic-demo disclosure.
 */
export function Footer() {
  return (
    <footer className="bg-[#09090B] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FAFAFA]"
          >
            <BrandMark className="h-4 w-4" />
            <span>Strata Telemetry</span>
          </a>
          <p className="max-w-md text-xs leading-relaxed text-[#A1A1AA]">
            Synthetic SaaS landing page and Atomic Design showcase built with
            Next.js 15 App Router, strict TypeScript, and Tailwind CSS.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#A1A1AA]"
        >
          <a href="#telemetry" className="hover:text-[#FAFAFA]">
            Telemetry
          </a>
          <a href="#components" className="hover:text-[#FAFAFA]">
            Components
          </a>
          <a href="#architecture" className="hover:text-[#FAFAFA]">
            Architecture
          </a>
          <a href="#plans" className="hover:text-[#FAFAFA]">
            Plans
          </a>
        </nav>
      </div>
    </footer>
  );
}
