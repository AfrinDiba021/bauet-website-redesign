import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { Reveal, SectionEyebrow } from './RevealSection';

export function AboutBauet() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="about-bauet" className="bg-[#E5EDE7]/45 py-20 sm:py-28">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Architectural Campus Composition */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative">
                {/* Offset gold architectural frame */}
                <div
                  className="hidden sm:block absolute -top-4 -left-4 w-full h-full border border-[#C5A052]/55 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden bg-[#174C3C]">
                  <img
                    src="/images/bauet/campus-arch.jpg"
                    alt="BAUET Permanent Academic Buildings and Central Pond at Qadirabad Cantonment"
                    className="w-full aspect-[16/11] object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* Emblem & Heritage Plaque */}
                <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-7 sm:right-6 bg-[#174C3C] text-[#F5F7F3] px-6 py-4 border-l-4 border-l-[#C5A052] shadow-xl max-w-sm">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/bauet/logo.png"
                      alt="BAUET Emblem"
                      className="w-11 h-11 object-contain bg-[#F5F7F3]/95 p-1"
                    />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#D9BA76] font-semibold">
                        Institutional Crest
                      </div>
                      <div className="font-serif text-sm font-semibold text-[#F5F7F3]">
                        Motto: “Knowledge &amp; Technology”
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Institutional Narrative */}
          <div className="lg:col-span-6 lg:pt-2">
            <Reveal delayMs={100}>
              <SectionEyebrow text="About BAUET" />

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.14] text-[#26332D]">
                An Institution Built on Knowledge, Discipline &amp; Innovation.
              </h2>

              <p className="mt-6 text-[15.5px] text-[#26332D]/85 leading-relaxed">
                Bangladesh Army University of Engineering &amp; Technology (BAUET) commenced its
                academic journey on <strong>15 January 2015</strong> at Qadirabad Cantonment in
                Dayarampur, Natore—a serene educational hub linking Rajshahi, Pabna, Bogura, and
                Kushtia. Established under the sponsorship of the Bangladesh Army, BAUET operates on
                its own permanent campus with UGC-approved curricula.
              </p>

              <p className="mt-4 text-[15.5px] text-[#55645D] leading-relaxed">
                Combining modern engineering laboratories, smart classrooms, broadband campus Wi-Fi,
                and 100% residential hall facilities, BAUET cultivates technologically advanced
                intellectual leaders grounded in ethics, discipline, and national purpose.
              </p>

              {/* Mission & Vision Architectural Highlight */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-7 border-t border-[#174C3C]/15">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#174C3C] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C5A052]" />
                    Our Vision
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-[#55645D] leading-relaxed">
                    To transform into a leading center of excellence in Science, Engineering, and
                    Technology through innovative multidisciplinary education and extensive research.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#174C3C] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#C5A052]" />
                    Our Mission
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-[#55645D] leading-relaxed">
                    To produce ethical, technologically advanced leaders and foster academia-industry
                    research collaboration for sustainable national and global progress.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#193B55] transition-colors"
                >
                  <span>Explore Our University</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#174C3C]">
                  <ShieldCheck className="w-4 h-4 text-[#C5A052]" />
                  Permanent Campus · 100% Residential
                </span>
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
