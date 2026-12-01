import { ArrowRight } from 'lucide-react';
import { ADMISSION_WINTER_2026 } from '../data/bauetData';
import { Reveal } from './RevealSection';

const ADMISSION_DATES = [
  {
    label: 'Last Date of Application',
    value: ADMISSION_WINTER_2026.lastDateApplication,
    highlight: true,
  },
  {
    label: 'Admission Test Date',
    value: ADMISSION_WINTER_2026.admissionTestDate,
    highlight: false,
  },
  {
    label: 'Test Result Publication',
    value: ADMISSION_WINTER_2026.resultDate,
    highlight: false,
  },
];

export function AdmissionsPrograms() {
  return (
    <section
      id="admissions-programs"
      aria-label="Winter-2026 Admission Announcement"
      className="bg-[#E5EDE7]/35 py-16 sm:py-22 border-b border-[#174C3C]/10"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="rounded-2xl overflow-hidden border border-[#174C3C]/15 shadow-[0_24px_60px_-28px_rgba(15,53,41,0.32)] grid grid-cols-1 lg:grid-cols-12">
            {/* Left Campus Photo Panel */}
            <div className="lg:col-span-3 relative min-h-[220px] lg:min-h-full bg-[#174C3C]">
              <img
                src="/images/bauet/library-main.jpg"
                alt="BAUET students studying in the Central Library"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Center Deep Announcement Block */}
            <div className="lg:col-span-6 bg-[#174C3C] text-[#F5F7F3] px-7 py-9 sm:px-10 sm:py-11 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76] mb-3">
                  <span className="w-1.5 h-1.5 bg-[#C5A052]" aria-hidden="true" />
                  <span>Admission Open — {ADMISSION_WINTER_2026.semester}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-[#F5F7F3] leading-[1.18]">
                  Apply for {ADMISSION_WINTER_2026.semester} Undergraduate &amp; Graduate Intake
                </h2>

                {/* Three Important Admission Dates */}
                <dl className="mt-7 border-t border-[#F5F7F3]/15 divide-y divide-[#F5F7F3]/12">
                  {ADMISSION_DATES.map((item) => (
                    <div
                      key={item.label}
                      className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]"
                    >
                      <dt className="text-[#E5EDE7]/80">{item.label}</dt>
                      <dd
                        className={`font-semibold tabular-nums ${
                          item.highlight ? 'text-[#D9BA76] text-sm' : 'text-[#F5F7F3]'
                        }`}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Existing Two CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={ADMISSION_WINTER_2026.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#F5F7F3] text-[#174C3C] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#C5A052] hover:text-[#0F3529] transition-colors"
                >
                  Apply Online
                </a>
                <a
                  href={ADMISSION_WINTER_2026.noticeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 border border-[#F5F7F3]/40 text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#C5A052] hover:text-[#D9BA76] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Admission Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Stacked Dual Campus Photos */}
            <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 bg-[#174C3C]">
              <div className="relative h-44 lg:h-full overflow-hidden border-t lg:border-t-0 lg:border-b border-[#F5F7F3]/15">
                <img
                  src="/images/bauet/campus-arch.jpg"
                  alt="BAUET Permanent Academic Campus"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative h-44 lg:h-full overflow-hidden border-t lg:border-t-0 border-l lg:border-l-0 border-[#F5F7F3]/15">
                <img
                  src="/images/bauet/enlibrary.jpg"
                  alt="BAUET Reading Room and Academic Environment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
