import { GLANCE_STATS } from '../data/bauetData';
import { Reveal } from './RevealSection';

export function UniversityAtAGlance() {
  return (
    <section
      id="at-a-glance"
      aria-label="University at a Glance"
      className="bg-[#F5F7F3] border-b border-[#174C3C]/12"
    >
      <div className="editorial-container py-12 sm:py-16">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-3 mb-2">
                <span className="h-[1.5px] w-7 bg-[#C5A052]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#174C3C]">
                  University at a Glance
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#26332D]">
                Academic Scale &amp; Institutional Footprint
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#55645D] max-w-md">
              Verified institutional indicators reported by Bangladesh Army University of
              Engineering &amp; Technology, Qadirabad Cantonment.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-[#174C3C]/15 pt-8 gap-y-8 lg:gap-y-0 lg:divide-x lg:divide-[#174C3C]/15">
            {GLANCE_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${idx > 0 ? 'lg:pl-8' : ''} ${idx < 4 ? 'lg:pr-6' : ''} pr-4`}
              >
                <div className="font-serif text-4xl sm:text-[2.85rem] font-semibold tracking-tight text-[#174C3C] tabular-nums leading-none">
                  {stat.value}
                </div>
                <div className="w-8 h-[1.5px] bg-[#C5A052] my-3.5" aria-hidden="true" />
                <div className="text-sm font-semibold text-[#26332D] tracking-tight">
                  {stat.label}
                </div>
                <div className="text-xs text-[#55645D] mt-1 leading-relaxed">
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
