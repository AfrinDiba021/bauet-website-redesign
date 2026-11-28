import { ArrowUpRight, BookMarked, Cpu, Globe2 } from 'lucide-react';
import { RESEARCH_ITEMS } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

export function ResearchInnovation() {
  const conference = RESEARCH_ITEMS[0];
  const journal = RESEARCH_ITEMS[1];
  const publications = RESEARCH_ITEMS.slice(2);

  return (
    <section
      id="research-innovation"
      className="bg-[#193B55] text-[#F5F7F3] py-20 sm:py-28"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <SectionEyebrow text="Research & Innovation" light />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#F5F7F3]">
                Advancing Applied Engineering, Publications &amp; Discovery
              </h2>
            </div>
            <a
              href="https://bauet.ac.bd/research/major-research-areas/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BA76] hover:text-[#F5F7F3] transition-colors shrink-0"
            >
              <span>Explore Faculty Research Areas</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        {/* Top Asymmetric Duo: SPICSON 2026 IEEE Conference + BAUET Journal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-10">
          {/* Conference Highlight */}
          <Reveal className="lg:col-span-7">
            <article className="h-full bg-[#10283B] border border-[#F5F7F3]/12 flex flex-col">
              <div className="relative overflow-hidden aspect-[16/8] bg-[#0F3529]">
                <img
                  src={conference.image}
                  alt={conference.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9BA76]">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>{conference.type}</span>
                  <span className="text-[#F5F7F3]/30">·</span>
                  <span>{conference.date}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-[#F5F7F3] leading-snug">
                  {conference.title}
                </h3>
                <p className="mt-3 text-sm text-[#E5EDE7]/80 leading-relaxed">
                  {conference.summary}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-[#F5F7F3]/10 text-xs">
                  <span className="text-[#E5EDE7]/70">{conference.department}</span>
                  <a
                    href={conference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#D9BA76] hover:text-[#F5F7F3] inline-flex items-center gap-1 shrink-0"
                  >
                    Conference Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* BAUET Journal Feature */}
          <Reveal delayMs={80} className="lg:col-span-5">
            <article className="h-full bg-[#174C3C] border border-[#C5A052]/35 border-t-4 border-t-[#C5A052] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9BA76]">
                  <BookMarked className="w-4 h-4" />
                  ISSN 2521-5256 · Peer-Reviewed
                </div>
                <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#F5F7F3] leading-snug">
                  BAUET Journal
                </h3>
                <p className="mt-1 text-xs font-medium text-[#D9BA76]">
                  {journal.date} · {journal.department}
                </p>
                <p className="mt-5 text-sm text-[#E5EDE7]/90 leading-relaxed">
                  {journal.summary}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 pt-5 border-t border-[#F5F7F3]/15 text-xs">
                  <div>
                    <div className="text-[#D9BA76] font-semibold">DOI Indexed</div>
                    <div className="text-[#E5EDE7]/75 mt-0.5">Open Access · APC Free</div>
                  </div>
                  <div>
                    <div className="text-[#D9BA76] font-semibold">Disciplines</div>
                    <div className="text-[#E5EDE7]/75 mt-0.5">Engineering, Science &amp; Law</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F5F7F3]/15 flex items-center justify-between">
                <a
                  href={journal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F5F7F3] text-[#174C3C] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#D9BA76] hover:text-[#0F3529] transition-colors"
                >
                  <span>Access BAUET Journal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Verified Faculty Research Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {publications.map((pub, idx) => (
            <Reveal key={pub.id} delayMs={idx * 70}>
              <article className="h-full bg-[#10283B]/75 border border-[#F5F7F3]/12 hover:border-[#C5A052]/50 transition-colors flex flex-col">
                <div className="overflow-hidden aspect-[16/9] bg-[#0F3529]">
                  <img
                    src={pub.image}
                    alt={pub.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D9BA76]">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{pub.department}</span>
                  </div>
                  <h4 className="mt-2.5 font-serif text-lg font-semibold text-[#F5F7F3] leading-snug">
                    {pub.title}
                  </h4>
                  <p className="mt-2.5 text-xs text-[#E5EDE7]/75 leading-relaxed">
                    {pub.summary}
                  </p>
                  <div className="mt-auto pt-4">
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9BA76] hover:text-[#F5F7F3]"
                    >
                      Read Research Abstract <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
