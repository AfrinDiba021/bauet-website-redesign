import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Phone, X } from 'lucide-react';
import { FACULTIES, type Faculty } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

type DegreeLevel = 'bachelor' | 'masters';

export function ExploreFaculties() {
  const [activeLevel, setActiveLevel] = useState<DegreeLevel>('bachelor');
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);

  const bachelorFaculties = FACULTIES.filter((f) =>
    f.programs.some((p) => p.level === 'bachelor')
  );
  const mastersFaculties = FACULTIES.filter((f) =>
    f.programs.some((p) => p.level === 'masters')
  );

  const bachelorProgramCount = FACULTIES.reduce(
    (sum, f) => sum + f.programs.filter((p) => p.level === 'bachelor').length,
    0
  );
  const mastersProgramCount = FACULTIES.reduce(
    (sum, f) => sum + f.programs.filter((p) => p.level === 'masters').length,
    0
  );

  const visibleFaculties =
    activeLevel === 'bachelor' ? bachelorFaculties : mastersFaculties;

  return (
    <section
      id="faculties"
      className="bg-[#F5F7F3] py-20 sm:py-28 border-b border-[#174C3C]/10"
    >
      <div className="editorial-container">
        {/* Top Heading + Total Faculty Count Summary */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow text="Academic Structure" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold uppercase tracking-tight leading-[1.08] text-[#26332D]">
                Explore Our Faculties
              </h2>
              <p className="mt-3 text-xs sm:text-[13px] font-medium uppercase tracking-[0.12em] text-[#55645D] max-w-xl leading-relaxed">
                Explore BAUET’s {FACULTIES.length} specialized academic faculties spanning
                engineering, business, law, and the humanities under UGC-approved curricula.
              </p>
            </div>

            {/* Total Count Indicator: Overall, Bachelor's & Master's */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 border-t lg:border-t-0 lg:border-l border-[#174C3C]/15 pt-5 lg:pt-0 lg:pl-8">
              <div>
                <div className="font-serif text-3xl font-semibold text-[#174C3C] tabular-nums leading-none">
                  0{FACULTIES.length}
                </div>
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#55645D] mt-1.5">
                  Total Faculties
                </div>
              </div>
              <div className="h-8 w-px bg-[#174C3C]/15" aria-hidden="true" />
              <div>
                <div className="font-serif text-3xl font-semibold text-[#174C3C] tabular-nums leading-none">
                  0{bachelorFaculties.length}
                </div>
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#55645D] mt-1.5">
                  Bachelor ({bachelorProgramCount} Degrees)
                </div>
              </div>
              <div className="h-8 w-px bg-[#174C3C]/15" aria-hidden="true" />
              <div>
                <div className="font-serif text-3xl font-semibold text-[#174C3C] tabular-nums leading-none">
                  0{mastersFaculties.length}
                </div>
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#55645D] mt-1.5">
                  Masters ({mastersProgramCount} Degrees)
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Reference-Style /Bachelor & /Masters Slash Tabs */}
        <Reveal delayMs={40}>
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-9 pb-4 border-b border-[#174C3C]/12">
            <div className="flex items-center gap-7 sm:gap-10" role="tablist" aria-label="Filter faculties by degree level">
              <button
                type="button"
                role="tab"
                aria-selected={activeLevel === 'bachelor'}
                onClick={() => setActiveLevel('bachelor')}
                className={`group inline-flex items-baseline gap-2 text-2xl sm:text-3xl font-medium tracking-tight transition-colors ${
                  activeLevel === 'bachelor'
                    ? 'text-[#174C3C]'
                    : 'text-[#55645D]/45 hover:text-[#174C3C]/80'
                }`}
              >
                <span>/Bachelor</span>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    activeLevel === 'bachelor' ? 'text-[#C5A052]' : 'text-[#55645D]/45'
                  }`}
                >
                  ({bachelorFaculties.length})
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeLevel === 'masters'}
                onClick={() => setActiveLevel('masters')}
                className={`group inline-flex items-baseline gap-2 text-2xl sm:text-3xl font-medium tracking-tight transition-colors ${
                  activeLevel === 'masters'
                    ? 'text-[#174C3C]'
                    : 'text-[#55645D]/45 hover:text-[#174C3C]/80'
                }`}
              >
                <span>/Masters</span>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    activeLevel === 'masters' ? 'text-[#C5A052]' : 'text-[#55645D]/45'
                  }`}
                >
                  ({mastersFaculties.length})
                </span>
              </button>
            </div>

            <div className="text-xs font-medium text-[#55645D] tabular-nums">
              Showing{' '}
              <strong className="text-[#174C3C]">
                {visibleFaculties.length}{' '}
                {visibleFaculties.length === 1 ? 'Faculty' : 'Faculties'}
              </strong>{' '}
              ·{' '}
              {activeLevel === 'bachelor'
                ? `${bachelorProgramCount} Undergraduate Programs`
                : `${mastersProgramCount} Graduate Programs`}
            </div>
          </div>
        </Reveal>

        {/* Minimal Typographic Cards — No Images, Inverted Dark Green Color on Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleFaculties.map((faculty, idx) => {
            const levelPrograms = faculty.programs.filter(
              (p) => p.level === activeLevel
            );

            return (
              <Reveal key={`${activeLevel}-${faculty.id}`} delayMs={idx * 50}>
                <button
                  type="button"
                  onClick={() => setSelectedFaculty(faculty)}
                  className="group w-full h-full min-h-[255px] sm:min-h-[275px] rounded-xl border border-[#174C3C]/25 bg-[#F5F7F3] p-6 sm:p-7 flex flex-col justify-between text-left transition-all duration-300 hover:bg-[#0F3529] hover:border-[#0F3529] hover:shadow-[0_20px_45px_-20px_rgba(15,53,41,0.45)] focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A052] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-medium text-[#55645D] group-hover:text-[#E5EDE7]/75 transition-colors">
                        {levelPrograms.length}{' '}
                        {levelPrograms.length === 1 ? 'Program' : 'Programs'}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-[1.4rem] font-medium leading-[1.25] tracking-tight text-[#26332D] group-hover:text-[#F5F7F3] transition-colors">
                      {faculty.name}
                    </h3>

                    <p className="mt-3 text-xs sm:text-[13px] text-[#55645D] group-hover:text-[#E5EDE7]/80 leading-relaxed transition-colors">
                      {levelPrograms.map((p) => p.name).join(' · ')}
                    </p>
                  </div>

                  {/* Bottom Pill + Circular Arrow Row */}
                  <div className="mt-8 pt-2 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#174C3C]/30 text-xs font-medium text-[#26332D] group-hover:border-[#C5A052]/70 group-hover:text-[#D9BA76] transition-colors">
                      {activeLevel === 'bachelor' ? '/Bachelor' : '/Masters'}
                    </span>

                    <span
                      className="w-9 h-9 rounded-full border border-[#174C3C]/30 text-[#174C3C] flex items-center justify-center transition-all duration-300 group-hover:border-[#C5A052] group-hover:bg-[#C5A052] group-hover:text-[#0F3529] group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Typographic Faculty Details Modal (Image-Free) */}
      {selectedFaculty && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            className="bg-[#F5F7F3] max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-[#174C3C]/20 border-t-4 border-t-[#C5A052] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#174C3C] text-[#F5F7F3] px-6 py-6 sm:px-8 flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76]">
                  Academic Faculty Overview
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#F5F7F3] mt-1">
                  {selectedFaculty.name}
                </h3>
                <p className="text-xs text-[#E5EDE7]/80 mt-1">
                  {selectedFaculty.departments.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                aria-label="Close faculty overview"
                className="p-2 bg-[#0F3529]/70 text-[#F5F7F3] hover:bg-[#C5A052] hover:text-[#0F3529] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm text-[#26332D] leading-relaxed">
                {selectedFaculty.description}
              </p>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#174C3C] mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#C5A052]" />
                  Offered Degree Programs ({selectedFaculty.programs.length})
                </h4>
                <div className="divide-y divide-[#174C3C]/10 border border-[#174C3C]/12 bg-white">
                  {selectedFaculty.programs.map((prog) => (
                    <div
                      key={prog.name}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="px-2 py-0.5 rounded-full border border-[#174C3C]/20 text-[10px] font-semibold text-[#174C3C]">
                          {prog.level === 'bachelor' ? '/Bachelor' : '/Masters'}
                        </span>
                        <span className="font-semibold text-[#174C3C]">{prog.name}</span>
                      </div>
                      <span className="text-[#55645D] tabular-nums">
                        {prog.credits} · {prog.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#174C3C] mb-2.5">
                  Key Research Focus Areas
                </h4>
                <ul className="space-y-1.5 text-xs text-[#26332D]">
                  {selectedFaculty.researchFocus.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A052] shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#174C3C]/12 flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs text-[#55645D]">
                  <Phone className="w-3.5 h-3.5 text-[#C5A052]" />
                  Dept. Hotline:{' '}
                  <strong className="text-[#26332D]">{selectedFaculty.hotline}</strong>
                </span>
                <a
                  href={selectedFaculty.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#193B55] transition-colors"
                >
                  <span>Visit Official Dept. Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
