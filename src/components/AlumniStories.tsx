import { useState } from 'react';
import { ArrowUpRight, Briefcase, GraduationCap, Info } from 'lucide-react';
import { ALUMNI_DEMO_STORIES, UNIVERSITY_INFO } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

export function AlumniStories() {
  const [selectedId, setSelectedId] = useState(ALUMNI_DEMO_STORIES[0].id);
  const active = ALUMNI_DEMO_STORIES.find((a) => a.id === selectedId) || ALUMNI_DEMO_STORIES[0];

  return (
    <section
      id="alumni-stories"
      className="bg-[#F5F7F3] py-20 sm:py-28 border-t border-[#174C3C]/10"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow text="Alumni Success Stories" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#26332D]">
                Graduates Shaping Engineering &amp; Industry
              </h2>
            </div>

            {/* Transparent disclosure badge per proposal integrity */}
            <div className="inline-flex items-start gap-2.5 px-4 py-2.5 bg-[#E5EDE7] border border-[#174C3C]/15 text-xs text-[#26332D] max-w-md">
              <Info className="w-4 h-4 text-[#C5A052] shrink-0 mt-0.5" />
              <span>
                <strong>Demonstration Content:</strong> Sample graduate profiles shown below as
                placeholder storytelling while BAUET’s official Alumni Portal is under expansion.
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Storyteller Narrative */}
          <Reveal className="lg:col-span-7">
            <div className="h-full bg-[#174C3C] text-[#F5F7F3] p-8 sm:p-10 border-l-4 border-l-[#C5A052] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#D9BA76]">
                    {active.batch} · Sample Alumni Profile
                  </span>
                  <span className="px-2.5 py-0.5 border border-[#C5A052]/40 text-[10px] uppercase tracking-[0.16em] text-[#D9BA76]">
                    Demonstration Profile
                  </span>
                </div>

                <blockquote className="font-editorial italic text-xl sm:text-2xl text-[#F5F7F3] leading-relaxed">
                  “{active.quote}”
                </blockquote>

                <p className="mt-6 text-sm text-[#E5EDE7]/85 leading-relaxed">
                  <strong className="text-[#D9BA76]">Career Milestone:</strong> {active.achievement}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F5F7F3]/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0F3529] border border-[#C5A052]/60 flex items-center justify-center font-serif text-lg font-semibold text-[#D9BA76]">
                    {active.initials}
                  </div>
                  <div>
                    <div className="font-serif text-lg font-semibold text-[#F5F7F3]">
                      {active.name}
                    </div>
                    <div className="text-xs text-[#E5EDE7]/80">
                      {active.designation} · {active.organization}
                    </div>
                    <div className="text-[11px] text-[#D9BA76] mt-0.5">{active.department}</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Selectable Graduate Index */}
          <Reveal delayMs={80} className="lg:col-span-5">
            <div className="h-full flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {ALUMNI_DEMO_STORIES.map((story) => {
                  const isSelected = story.id === active.id;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setSelectedId(story.id)}
                      className={`w-full text-left p-5 border transition-all duration-200 flex items-start gap-4 ${
                        isSelected
                          ? 'bg-white border-[#174C3C] border-l-4 border-l-[#C5A052] shadow-sm'
                          : 'bg-[#E5EDE7]/45 border-[#174C3C]/12 hover:bg-white'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 shrink-0 flex items-center justify-center font-serif font-semibold text-sm border ${
                          isSelected
                            ? 'bg-[#174C3C] text-[#D9BA76] border-[#174C3C]'
                            : 'bg-[#F5F7F3] text-[#174C3C] border-[#174C3C]/20'
                        }`}
                      >
                        {story.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-serif text-base font-semibold text-[#174C3C] truncate">
                            {story.name}
                          </h3>
                        </div>
                        <p className="text-xs font-medium text-[#26332D] mt-0.5 flex items-center gap-1.5">
                          <Briefcase className="w-3 h-3 text-[#C5A052] shrink-0" />
                          <span className="truncate">{story.designation}</span>
                        </p>
                        <p className="text-[11px] text-[#55645D] mt-0.5 flex items-center gap-1.5">
                          <GraduationCap className="w-3 h-3 text-[#174C3C] shrink-0" />
                          <span className="truncate">
                            {story.department} · {story.batch}
                          </span>
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#174C3C]/12">
                <span className="text-xs text-[#55645D]">
                  4,500+ students &amp; alumni community
                </span>
                <a
                  href={UNIVERSITY_INFO.alumniUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#193B55] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#174C3C] transition-colors"
                >
                  <span>Explore Alumni Network</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A052]" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
