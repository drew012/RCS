import { ArrowRight } from 'lucide-react';

interface CommandModulesProps {
  onOpenAar: () => void;
  onOpenCompliance: () => void;
  onFocusCirculars: () => void;
}

export function CommandModules({
  onOpenAar,
  onOpenCompliance,
  onFocusCirculars,
}: CommandModulesProps) {
  return (
    <section
      id="command-modules"
      className="py-16 lg:py-20 bg-[#F8F7F4] border-b border-[#E4E1DA]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E4E1DA]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6D1F]">
              Regional Operations
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
              Chaplaincy Command Modules
            </h2>
          </div>
          <p className="text-sm text-[#4B5563] max-w-md leading-relaxed">
            Direct operational portals for unit chaplains, values officers, and
            regional evaluators across the National Capital Region.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Module 01 */}
          <article className="bg-white border border-[#E4E1DA] rounded-lg p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#0B1F3A]/40">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <span className="font-mono font-medium text-[#9A6D1F]">01</span>
                <span aria-hidden="true">·</span>
                <span>Weekly Directive</span>
                <span aria-hidden="true">·</span>
                <span>34 NCR Units</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A]">
                After Activity Report (AAR)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Encode weekly Values Focus conducted during Flag Ceremony or
                Opportunity Time across all 34 NCR jail facilities, with
                standardized officer rank notation and signed documentation.
              </p>
            </div>
            <div className="mt-8 pt-5 border-t border-[#F0EDE6]">
              <button
                type="button"
                onClick={onOpenAar}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D7A] hover:text-[#0B1F3A] transition-colors cursor-pointer"
              >
                <span>Open AAR Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Module 02 */}
          <article className="bg-white border border-[#E4E1DA] rounded-lg p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#0B1F3A]/40">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <span className="font-mono font-medium text-[#9A6D1F]">02</span>
                <span aria-hidden="true">·</span>
                <span>Compliance Hub</span>
                <span aria-hidden="true">·</span>
                <span>Single Carpeta</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A]">
                RCS Compliance Kit
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Submit weekly Single Carpeta PDL spiritual welfare counts,
                verify remaining unencoded balances automatically, and attach
                warden-signed PDF or image certifications.
              </p>
            </div>
            <div className="mt-8 pt-5 border-t border-[#F0EDE6]">
              <button
                type="button"
                onClick={onOpenCompliance}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D7A] hover:text-[#0B1F3A] transition-colors cursor-pointer"
              >
                <span>Open Compliance Kit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Module 03 */}
          <article className="bg-white border border-[#E4E1DA] rounded-lg p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#0B1F3A]/40">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <span className="font-mono font-medium text-[#9A6D1F]">03</span>
                <span aria-hidden="true">·</span>
                <span>Policy Archive</span>
                <span aria-hidden="true">·</span>
                <span>2005 – 2026</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A]">
                Memorandum Circulars
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Search two decades of official BJMP Chaplaincy issuances by
                document number, policy subject, or issuance year, and inspect
                official directives directly from the regional repository.
              </p>
            </div>
            <div className="mt-8 pt-5 border-t border-[#F0EDE6]">
              <button
                type="button"
                onClick={onFocusCirculars}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D7A] hover:text-[#0B1F3A] transition-colors cursor-pointer"
              >
                <span>Browse Policy Registry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
