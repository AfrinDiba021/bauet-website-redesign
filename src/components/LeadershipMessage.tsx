import { useState } from 'react';
import { ArrowRight, Quote, X } from 'lucide-react';
import { VC_MESSAGE } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

export function LeadershipMessage() {
  const [fullOpen, setFullOpen] = useState(false);

  return (
    <section
      id="leadership-message"
      className="bg-[#F5F7F3] py-20 sm:py-28 border-y border-[#174C3C]/10"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Portrait Composition (blend cleanly on Soft Sage backdrop) */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative max-w-md mx-auto lg:mx-0">
                <div
                  className="hidden sm:block absolute top-4 left-4 right-0 bottom-0 border border-[#C5A052]/60 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative bg-[#E5EDE7] pt-8 px-6 pb-0 overflow-hidden border border-[#174C3C]/12">
                  <img
                    src={VC_MESSAGE.portrait}
                    alt={`${VC_MESSAGE.name}, Vice Chancellor of BAUET`}
                    className="w-full max-h-[380px] object-contain object-bottom mx-auto mix-blend-multiply"
                  />
                </div>
                <div className="relative bg-[#174C3C] text-[#F5F7F3] px-6 py-4 border-l-4 border-l-[#C5A052]">
                  <div className="font-serif text-lg font-semibold text-[#F5F7F3]">
                    {VC_MESSAGE.name}
                  </div>
                  <div className="text-xs text-[#D9BA76] mt-0.5">
                    Vice Chancellor, BAUET
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial Pull-Quote & Message Excerpt */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <SectionEyebrow text="Message from University Leadership" />

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26332D] leading-tight">
                A Shared Commitment to Academic Excellence &amp; Character
              </h2>

              <div className="mt-8 relative pl-6 sm:pl-8 border-l-2 border-[#C5A052]">
                <Quote
                  className="w-7 h-7 text-[#C5A052]/70 mb-3"
                  aria-hidden="true"
                />
                <blockquote className="font-editorial italic text-lg sm:text-xl text-[#174C3C] leading-relaxed">
                  “{VC_MESSAGE.excerpt}”
                </blockquote>
              </div>

              <p className="mt-6 text-sm sm:text-[15px] text-[#55645D] leading-relaxed">
                Serving as the 5th Vice Chancellor since July 2025, Brig Gen S M Lutfor Rahman
                leads BAUET’s mission to unite rigorous engineering curricula, active research, and
                a serene residential campus lifestyle into a nationally respected Centre of
                Excellence.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setFullOpen(true)}
                  className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#193B55] transition-colors"
                >
                  <span>Read Full Message</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="text-xs text-[#55645D]">
                  {VC_MESSAGE.designation}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Full Vice Chancellor Message Modal */}
      {fullOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setFullOpen(false)}
        >
          <div
            className="bg-[#F5F7F3] max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-[#174C3C]/20 border-t-4 border-t-[#C5A052] p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#174C3C]/12 pb-4">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#C5A052]">
                  Office of the Vice Chancellor
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#174C3C] mt-1">
                  {VC_MESSAGE.name}
                </h3>
                <p className="text-xs text-[#55645D]">{VC_MESSAGE.designation}</p>
              </div>
              <button
                type="button"
                onClick={() => setFullOpen(false)}
                aria-label="Close message"
                className="p-1.5 text-[#55645D] hover:text-[#174C3C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm sm:text-[15px] text-[#26332D] leading-relaxed font-editorial">
              {VC_MESSAGE.fullParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-[#174C3C]/12 flex items-center justify-between">
              <a
                href={VC_MESSAGE.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174C3C] hover:text-[#C5A052]"
              >
                View on Official BAUET Website →
              </a>
              <button
                type="button"
                onClick={() => setFullOpen(false)}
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
