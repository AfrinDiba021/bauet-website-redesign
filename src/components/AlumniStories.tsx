import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { ALUMNI_DEMO_STORIES, UNIVERSITY_INFO } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

export function AlumniStories() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = ALUMNI_DEMO_STORIES.length;
  const active = ALUMNI_DEMO_STORIES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="alumni-stories"
      className="bg-[#F5F7F3] py-20 sm:py-28 border-t border-[#174C3C]/10"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 lg:divide-x lg:divide-[#174C3C]/12">
            {/* Left Column: Preserved Exact Title + Subtle Demonstration Disclosure */}
            <div className="lg:col-span-4 lg:pr-12 flex flex-col justify-between gap-8">
              <div>
                <SectionEyebrow text="Alumni Success Stories" />
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.14] text-[#26332D]">
                  Graduates Shaping Engineering &amp; Industry
                </h2>
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-start gap-2 text-xs text-[#55645D] leading-relaxed">
                  <Info className="w-4 h-4 text-[#C5A052] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#26332D]">Demonstration Content:</strong> Sample
                    graduate profiles shown while BAUET’s official Alumni Portal is under
                    expansion.
                  </span>
                </div>

                <div>
                  <a
                    href={UNIVERSITY_INFO.alumniUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#174C3C] pb-1 border-b border-[#174C3C]/35 hover:border-[#C5A052] hover:text-[#193B55] transition-colors"
                  >
                    <span>Explore Alumni Network</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A052]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Reference-Aligned Editorial Quote + Avatar + Left/Right Arrows */}
            <div className="lg:col-span-8 lg:pl-14 flex flex-col justify-between">
              <div>
                <blockquote className="text-xl sm:text-2xl lg:text-[1.68rem] font-normal text-[#26332D] leading-[1.48] tracking-[-0.01em]">
                  “{active.quote}”
                </blockquote>

                <p className="mt-5 text-xs sm:text-[13.5px] text-[#55645D] leading-relaxed max-w-2xl">
                  <strong className="text-[#174C3C]">Career Achievement:</strong>{' '}
                  {active.achievement}
                </p>
              </div>

              <div className="mt-10 pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                {/* Graduate Profile Stack */}
                <div>
                  <div
                    className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#174C3C] via-[#193B55] to-[#0F3529] border border-[#C5A052]/45 flex flex-col items-center justify-center shadow-sm mb-4"
                    aria-hidden="true"
                  >
                    <span className="font-serif text-2xl font-semibold text-[#D9BA76] tracking-wide">
                      {active.initials}
                    </span>
                    <span className="text-[8.5px] uppercase tracking-[0.18em] text-[#E5EDE7]/75 mt-0.5">
                      Alumni
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#174C3C]">
                      {active.name}
                    </h3>
                    <span className="px-2 py-0.5 bg-[#E5EDE7] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#174C3C]">
                      Sample Profile
                    </span>
                  </div>
                  <p className="text-xs text-[#55645D] mt-1">
                    {active.designation} · {active.organization}
                  </p>
                  <p className="text-xs text-[#55645D] mt-0.5">
                    {active.department} · {active.batch}
                  </p>
                </div>

                {/* Circular Left / Right Arrow Navigation */}
                <div className="flex items-center gap-3 self-start sm:self-end">
                  <span className="text-xs font-medium text-[#55645D] tabular-nums mr-1">
                    0{activeIndex + 1} / 0{total}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous alumni story"
                    className="w-10 h-10 rounded-full bg-[#E5EDE7] text-[#174C3C] flex items-center justify-center transition-colors hover:bg-[#174C3C] hover:text-[#F5F7F3] focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next alumni story"
                    className="w-10 h-10 rounded-full bg-[#174C3C] text-[#F5F7F3] flex items-center justify-center transition-colors hover:bg-[#C5A052] hover:text-[#0F3529] focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
