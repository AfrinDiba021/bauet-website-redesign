import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { ADMISSION_WINTER_2026 } from '../data/bauetData';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0F3529] text-[#F5F7F3]"
      aria-label="BAUET Hero Introduction"
    >
      {/* Full-bleed authentic BAUET panoramic campus photography */}
      <div className="absolute inset-0">
        <img
          src="/images/bauet/campus-hero.jpg"
          alt="Bangladesh Army University of Engineering & Technology (BAUET) Permanent Campus at Qadirabad Cantonment"
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Deep architectural scrim balancing editorial legibility and campus architecture */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(102deg, rgba(15, 53, 41, 0.94) 0%, rgba(23, 76, 60, 0.85) 38%, rgba(25, 59, 85, 0.62) 68%, rgba(15, 53, 41, 0.45) 100%)',
          }}
        />
        {/* Subtle bottom architectural vignette */}
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background: 'linear-gradient(to top, rgba(15, 53, 41, 0.88), transparent)',
          }}
        />
      </div>

      {/* Subtle vertical architectural hairline grid accent */}
      <div
        className="pointer-events-none absolute inset-y-0 left-[8%] w-px bg-[#C5A052]/15 hidden xl:block"
        aria-hidden="true"
      />

      <div className="relative z-10 editorial-container pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Primary Editorial Left Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-[1.5px] w-10 bg-[#C5A052]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#D9BA76]">
                Bangladesh Army University of Engineering &amp; Technology
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4.35rem] font-semibold leading-[1.05] tracking-tight text-[#F5F7F3] max-w-3xl">
              Knowledge Today.{' '}
              <span className="block mt-1.5 font-normal italic text-[#D9BA76]">
                Innovation for Tomorrow.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#E5EDE7]/90 leading-relaxed max-w-xl font-normal">
              Building a future through engineering excellence, academic discovery, and
              technological innovation at Qadirabad Cantonment, Natore.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#admissions-programs"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#C5A052] text-[#0F3529] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-[#D9BA76] transition-all duration-300"
              >
                <span>Explore Academic Programs</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#about-bauet"
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#F5F7F3]/45 text-[#F5F7F3] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:border-[#C5A052] hover:bg-[#F5F7F3]/10 transition-all duration-300"
              >
                <span>Discover BAUET</span>
              </a>
            </div>

            {/* Subtle Campus Coordinate Line */}
            <div className="mt-10 pt-6 border-t border-[#F5F7F3]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#E5EDE7]/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A052]" />
                Qadirabad Cantonment, Dayarampur, Natore-6431
              </span>
              <span className="hidden sm:inline text-[#F5F7F3]/25">·</span>
              <span>Established 2015 · UGC Approved Curricula</span>
            </div>
          </div>

          {/* Right Column: Integrated Verified Admission Announcement Panel */}
          <div className="lg:col-span-5 xl:col-span-4 lg:pb-2">
            {ADMISSION_WINTER_2026.isOpen && (
              <div className="bg-[#193B55]/92 backdrop-blur-md border border-[#C5A052]/45 border-l-4 border-l-[#C5A052] p-6 sm:p-7 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#D9BA76]">
                    <span className="w-2 h-2 rounded-full bg-[#C5A052] animate-pulse" />
                    Admission Open — {ADMISSION_WINTER_2026.semester}
                  </span>
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#F5F7F3] leading-snug">
                  Undergraduate &amp; Graduate Admissions
                </h2>

                <p className="mt-2 text-xs sm:text-[13px] text-[#E5EDE7]/85 leading-relaxed">
                  Applications open across 8 Bachelor’s (B.Sc. Engineering, BBA, English, LL.B)
                  and 2 Master’s (MBA, M.A.) programs.
                </p>

                <dl className="mt-5 pt-4 border-t border-[#F5F7F3]/15 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#E5EDE7]/70 inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C5A052]" />
                      Application Deadline
                    </dt>
                    <dd className="font-semibold text-[#F5F7F3] tabular-nums">
                      {ADMISSION_WINTER_2026.lastDateApplication}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#E5EDE7]/70">Admission Test</dt>
                    <dd className="font-semibold text-[#F5F7F3] tabular-nums">
                      10 January 2027
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#E5EDE7]/70">Special Waivers</dt>
                    <dd className="font-semibold text-[#D9BA76]">Up to 40% – 100%</dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={ADMISSION_WINTER_2026.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 px-4 bg-[#F5F7F3] text-[#193B55] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#D9BA76] hover:text-[#0F3529] transition-colors"
                  >
                    Apply Online
                  </a>
                  <a
                    href="#admissions-programs"
                    className="py-2.5 px-3 text-xs font-semibold text-[#D9BA76] hover:text-[#F5F7F3] inline-flex items-center gap-1 transition-colors"
                  >
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
