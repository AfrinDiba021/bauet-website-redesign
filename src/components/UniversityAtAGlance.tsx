import { GLANCE_STATS } from '../data/bauetData';
import { Reveal } from './RevealSection';

export function UniversityAtAGlance() {
  return (
    <section
      id="at-a-glance"
      aria-label="University at a Glance"
      className="bg-[#F5F7F3] border-b border-[#174C3C]/10"
    >
      <div className="editorial-container py-14 sm:py-16">
        <Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 lg:gap-y-0 lg:divide-x lg:divide-[#174C3C]/12">
            {GLANCE_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${idx > 0 ? 'lg:pl-9' : ''} ${idx < 4 ? 'lg:pr-6' : ''} pr-4`}
              >
                <div className="font-serif text-4xl sm:text-[3rem] font-normal tracking-tight text-[#174C3C] tabular-nums leading-none">
                  {stat.value}
                </div>
                <div className="mt-3 text-xs sm:text-[13px] font-semibold text-[#26332D] leading-snug">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#55645D] leading-relaxed">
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
