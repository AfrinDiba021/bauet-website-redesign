import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Phone, X } from 'lucide-react';
import { FACULTIES, type Faculty } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

export function ExploreFaculties() {
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);

  return (
    <section id="faculties" className="bg-[#F5F7F3] py-20 sm:py-28 border-b border-[#174C3C]/10">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <SectionEyebrow text="Academic Structure" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#26332D]">
                Explore Our Faculties &amp; Disciplines
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#55645D] max-w-md leading-relaxed">
              Six specialized faculties uniting engineering rigor, applied sciences, business
              leadership, legal scholarship, and the humanities under UGC-approved curricula.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
          {FACULTIES.map((faculty, idx) => (
            <Reveal key={faculty.id} delayMs={idx * 60}>
              <article className="group h-full flex flex-col bg-white border border-[#174C3C]/12 hover:border-[#174C3C]/40 transition-all duration-300">
                <div className="relative overflow-hidden aspect-[16/10] bg-[#174C3C]">
                  <img
                    src={faculty.image}
                    alt={faculty.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0F3529]/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#C5A052] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <span className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F7F3]/95 bg-[#0F3529]/80 px-2.5 py-1">
                    0{idx + 1} · {faculty.departments.length}{' '}
                    {faculty.departments.length === 1 ? 'Department' : 'Departments'}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl sm:text-[1.32rem] font-semibold text-[#174C3C] leading-snug group-hover:text-[#193B55] transition-colors">
                    {faculty.name}
                  </h3>

                  <p className="mt-3 text-[13.5px] text-[#55645D] leading-relaxed">
                    {faculty.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#174C3C]/10">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A052] mb-2">
                      Departments
                    </div>
                    <ul className="space-y-1">
                      {faculty.departments.map((dept) => (
                        <li
                          key={dept}
                          className="text-xs font-medium text-[#26332D] flex items-center gap-2"
                        >
                          <span className="w-1 h-1 bg-[#174C3C] shrink-0" />
                          <span>{dept}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedFaculty(faculty)}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#174C3C] group-hover:text-[#193B55] transition-colors"
                    >
                      <span>Explore Faculty</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A052] transition-transform duration-300 group-hover:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Faculty Details Modal */}
      {selectedFaculty && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            className="bg-[#F5F7F3] max-w-2xl w-full max-h-[88vh] overflow-y-auto border border-[#174C3C]/20 border-t-4 border-t-[#C5A052] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 overflow-hidden bg-[#174C3C]">
              <img
                src={selectedFaculty.image}
                alt={selectedFaculty.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F3529]/90 via-[#0F3529]/45 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
                aria-label="Close faculty overview"
                className="absolute top-4 right-4 p-2 bg-[#0F3529]/80 text-[#F5F7F3] hover:bg-[#C5A052] hover:text-[#0F3529] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76]">
                  Academic Faculty Overview
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[#F5F7F3] mt-0.5">
                  {selectedFaculty.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm text-[#26332D] leading-relaxed">
                {selectedFaculty.description}
              </p>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#174C3C] mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#C5A052]" />
                  Offered Degree Programs
                </h4>
                <div className="divide-y divide-[#174C3C]/10 border border-[#174C3C]/12 bg-white">
                  {selectedFaculty.programs.map((prog) => (
                    <div
                      key={prog.name}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-semibold text-[#174C3C]">{prog.name}</span>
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
                  Dept. Hotline: <strong className="text-[#26332D]">{selectedFaculty.hotline}</strong>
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
