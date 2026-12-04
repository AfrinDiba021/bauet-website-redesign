import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { Reveal, SectionEyebrow } from './RevealSection';

interface AboutBauetProps {
  onExploreUniversity: () => void;
}

export function AboutBauet({ onExploreUniversity }: AboutBauetProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="about-bauet"
      className="bg-[#F5F7F3] py-20 sm:py-28 border-b border-[#174C3C]/10"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Staggered Dual-Photo Composition + Circular Stamp */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative max-w-xl mx-auto lg:mx-0 pb-4">
                {/* Primary Upper-Left Campus Photograph */}
                <div className="w-[78%] sm:w-[74%] overflow-hidden bg-[#174C3C] shadow-md">
                  <img
                    src="/images/bauet/campus-arch.jpg"
                    alt="BAUET Permanent Academic Buildings and Central Pond at Qadirabad Cantonment"
                    className="w-full aspect-[4/4.2] object-cover object-left transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* Secondary Overlapping Lower-Right Campus Photograph */}
                <div className="relative z-10 w-[56%] sm:w-[54%] ml-auto -mt-24 sm:-mt-32 border-[6px] border-[#F5F7F3] bg-[#174C3C] shadow-xl overflow-hidden">
                  <img
                    src="/images/bauet/armed-forces-day.jpeg"
                    alt="BAUET Campus Monument Courtyard at Qadirabad Cantonment"
                    className="w-full aspect-[4/3.6] object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>

                {/* Circular Rotating Stamp Badge at Photo Intersection */}
                <button
                  type="button"
                  onClick={onExploreUniversity}
                  aria-label="Explore BAUET institutional charter and emblem"
                  className="group absolute z-20 left-[38%] sm:left-[40%] top-[44%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#174C3C] text-[#F5F7F3] border-2 border-[#C5A052]/65 shadow-[0_18px_40px_-12px_rgba(15,53,41,0.55)] flex items-center justify-center transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="w-full h-full p-1.5 transition-transform duration-700 group-hover:rotate-45"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="bauet-circle-text"
                        d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      />
                    </defs>
                    <text
                      fill="#F5F7F3"
                      fontSize="9.2"
                      fontWeight="600"
                      letterSpacing="2.1"
                    >
                      <textPath href="#bauet-circle-text" startOffset="0%">
                        EXPLORE BAUET • EST. 2015 •
                      </textPath>
                    </text>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-[#D9BA76] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Heading, Intro, Outlined EST. 2015 & Link CTA */}
          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <SectionEyebrow text="About BAUET" />

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold uppercase leading-[1.1] tracking-tight text-[#26332D]">
                An Institution Built on Knowledge, Discipline &amp; Innovation
              </h2>

              <p className="mt-5 text-sm sm:text-[15px] text-[#55645D] leading-relaxed max-w-xl">
                Bangladesh Army University of Engineering &amp; Technology (BAUET) commenced its
                academic journey on <strong className="text-[#26332D]">15 January 2015</strong> at
                Qadirabad Cantonment in Dayarampur, Natore. Sponsored by the Bangladesh Army on a
                permanent green campus with UGC-approved curricula, modern laboratories, and 100%
                residential facilities, BAUET fosters engineering excellence and ethical leadership.
              </p>

              {/* Signature Outlined Display Watermark */}
              <div
                className="mt-8 mb-8 font-sans text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[0.06em] leading-none select-none"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1.25px rgba(23, 76, 60, 0.28)',
                }}
                aria-hidden="true"
              >
                EST. 2015
              </div>

              <div className="flex flex-wrap items-center gap-7">
                <a
                  href="#admissions-programs"
                  className="group inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold tracking-wide text-[#174C3C] pb-1 border-b border-[#174C3C]/45 hover:border-[#C5A052] hover:text-[#193B55] transition-colors"
                >
                  <span>View Our Programs</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A052] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={onExploreUniversity}
                  className="group inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold tracking-wide text-[#55645D] pb-1 border-b border-[#55645D]/35 hover:border-[#174C3C] hover:text-[#174C3C] transition-colors"
                >
                  <span>Explore Our University</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A052] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Institutional Charter & Emblem Symbolism Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-[#F5F7F3] max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-[#174C3C]/20 border-t-4 border-t-[#C5A052] p-6 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#174C3C]/12 pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A052]">
                  Institutional Charter &amp; Identity
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#174C3C] mt-1">
                  Bangladesh Army University of Engineering &amp; Technology
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 text-[#55645D] hover:text-[#174C3C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-[#26332D] leading-relaxed">
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#193B55] mb-2">
                  The Official BAUET Emblem
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#E5EDE7]/60 p-4 border border-[#174C3C]/10 text-xs">
                  <div>
                    <strong className="text-[#174C3C]">Crossed Swords &amp; Water Lily:</strong>{' '}
                    Symbol of the Bangladesh Army with the national flower, signifying Army sponsorship.
                  </div>
                  <div>
                    <strong className="text-[#174C3C]">Wheel:</strong> Signifies continuous technological progress.
                  </div>
                  <div>
                    <strong className="text-[#174C3C]">Bar &amp; Wave:</strong> Represents the principal branches of engineering.
                  </div>
                  <div>
                    <strong className="text-[#174C3C]">Green Field:</strong> Depicts the lush greeneries of Bangladesh.
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-semibold text-[#193B55] mb-2">
                  Core Institutional Values
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Integrity',
                    'Intellectual Curiosity',
                    'Commitment to Excellence',
                    'Self Discipline',
                    'Sense of Accountability',
                    'Teamwork',
                    'Creativity',
                  ].map((val) => (
                    <span
                      key={val}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#174C3C]/15 text-xs font-medium text-[#174C3C]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A052]" />
                      {val}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-serif text-lg font-semibold text-[#193B55] mb-2">
                  Founding Leadership (2015)
                </h4>
                <p className="text-xs text-[#55645D]">
                  Founding Vice Chancellor: Brig Gen Engr A H M Shahidullah (Retd), psc · Founding
                  Treasurer: Lt Col Engr G M Azizur Rahman (Retd), afwc, psc. All academic programs,
                  courses, and syllabi of BAUET are approved by the University Grants Commission
                  (UGC) of Bangladesh.
                </p>
              </div>
            </div>

            <div className="mt-7 pt-4 border-t border-[#174C3C]/12 flex justify-between items-center">
              <a
                href="https://bauet.ac.bd/about/about-us/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174C3C] hover:text-[#C5A052]"
              >
                Read Official About Page →
              </a>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-5 py-2 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
