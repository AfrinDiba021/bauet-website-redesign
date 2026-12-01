import { ArrowUpRight } from 'lucide-react';
import { RESEARCH_ITEMS, UNIVERSITY_INFO } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

export function ResearchInnovation() {
  const featuredResearch = RESEARCH_ITEMS.slice(0, 3);

  return (
    <section
      id="research-innovation"
      className="bg-[#F5F7F3] py-20 sm:py-28 border-t border-[#174C3C]/10"
    >
      <div className="editorial-container">
        {/* Top Editorial Split Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-6">
              <SectionEyebrow text="Academic Discovery" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold uppercase tracking-tight leading-[1.08] text-[#26332D]">
                Research &amp;
                <span className="block">Innovation</span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-6">
              <p className="text-xs sm:text-[13.5px] text-[#55645D] leading-relaxed max-w-lg">
                Advancing engineering and scientific inquiry through the peer-reviewed,
                DOI-indexed BAUET Journal (ISSN: 2521-5256), IEEE international conferences
                hosted on campus, and faculty-led applied research.
              </p>

              <div className="mt-4">
                <a
                  href={UNIVERSITY_INFO.journalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174C3C] pb-0.5 border-b border-[#174C3C]/40 hover:border-[#C5A052] hover:text-[#193B55] transition-colors"
                >
                  <span>View All</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A052]" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Clean 3-Column Editorial Photo & Typography Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {featuredResearch.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="overflow-hidden aspect-[16/11] bg-[#E5EDE7]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      idx === 0 ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>

                <div className="mt-4">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#C5A052]">
                    {item.type} · {item.date}
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg sm:text-[1.2rem] font-semibold text-[#174C3C] group-hover:text-[#193B55] leading-snug transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#55645D] leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
