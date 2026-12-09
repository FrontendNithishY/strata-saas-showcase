import { Badge } from "@/components/atoms/Badge";
import { ATOMIC_SPEC_ROWS } from "@/data/strata";

const LAYER_BADGE: Record<"Atom" | "Molecule" | "Organism", "indigo" | "success" | "warning"> = {
  Atom: "indigo",
  Molecule: "success",
  Organism: "warning",
};

/**
 * Architectural breakdown section documenting how Strata's atomic hierarchy
 * maps to semantic HTML5 landmarks and strict TypeScript contracts.
 */
export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-b border-[#27272A] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h2
              id="architecture-heading"
              className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl"
            >
              Strict atomic hierarchy from token to drawer
            </h2>
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Brad Frost&apos;s atomic model keeps Strata&apos;s telemetry surfaces
              consistent under change. Primitive atoms never import molecules;
              organisms compose validated atoms and molecules with full keyboard
              and screen-reader contracts.
            </p>
            <dl className="mt-2 grid grid-cols-2 gap-4 border-t border-[#27272A] pt-5">
              <div>
                <dt className="text-xs font-medium text-[#A1A1AA]">TypeScript</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
                  strict + noUncheckedIndexedAccess
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#A1A1AA]">ESLint Gate</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-[#FAFAFA]">
                  --max-warnings=0
                </dd>
              </div>
            </dl>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#27272A] bg-[#111114] lg:col-span-7">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Strata Atomic Design Component Contract Matrix
                </caption>
                <thead>
                  <tr className="border-b border-[#27272A] bg-[#141418] text-xs font-medium text-[#A1A1AA]">
                    <th scope="col" className="px-4 py-3.5">Component</th>
                    <th scope="col" className="px-4 py-3.5">Layer</th>
                    <th scope="col" className="px-4 py-3.5">HTML5 Element</th>
                    <th scope="col" className="px-4 py-3.5">Accessibility &amp; Props</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#27272A]">
                  {ATOMIC_SPEC_ROWS.map((row) => (
                    <tr
                      key={row.component}
                      className="transition-colors hover:bg-[#18181B]/60"
                    >
                      <td className="px-4 py-3.5 font-semibold text-[#FAFAFA] whitespace-nowrap">
                        {row.component}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <Badge variant={LAYER_BADGE[row.layer]} size="sm">
                          {row.layer}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-zinc-200 whitespace-nowrap">
                        {row.element}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-[#A1A1AA]">
                        <div className="text-zinc-200">{row.a11yContract}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-[#A1A1AA]">
                          {row.apiSurface}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
