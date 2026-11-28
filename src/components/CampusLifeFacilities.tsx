import { ArrowUpRight, BookOpen, Building2, Bus, HeartPulse, Users } from 'lucide-react';
import { CAMPUS_HIGHLIGHTS } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

const FACILITY_PILLARS = [
  {
    icon: BookOpen,
    title: 'Central Library & E-Resources',
    detail: '15,095+ books, ACM 1,448+ digital journals, UDL Consortium & broadband study hall.',
  },
  {
    icon: Building2,
    title: 'Residential & Smart Campus',
    detail: 'Bonolata & Boral residential halls, Wi-Fi zones, smart classrooms & modern labs.',
  },
  {
    icon: Users,
    title: '14+ Student Clubs & BNCC',
    detail: 'IEEE Student Branch, Robotics, Computer Society, Debating Society & Cultural Club.',
  },
  {
    icon: Bus,
    title: 'Transport, Bank & Health Care',
    detail: 'Dedicated bus fleet, on-campus banking, cafeteria & medical team care.',
  },
];

export function CampusLifeFacilities() {
  return (
    <section id="campus-life" className="bg-[#F5F7F3] py-20 sm:py-28">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <SectionEyebrow text="Campus Life & Facilities" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#26332D]">
                A Tranquil, Disciplined Residential Environment
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#55645D] max-w-md leading-relaxed">
              Situated inside Qadirabad Cantonment, BAUET pairs green campus architecture with
              residential halls, digital libraries, student clubs, and collegiate athletics.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Photo Mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {CAMPUS_HIGHLIGHTS.map((tile, idx) => (
            <Reveal
              key={tile.id}
              delayMs={idx * 50}
              className={`${tile.span}`}
            >
              <a
                href={tile.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block overflow-hidden bg-[#174C3C] ${tile.aspect}`}
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(15, 53, 41, 0.90) 0%, rgba(15, 53, 41, 0.32) 48%, rgba(15, 53, 41, 0.05) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#F5F7F3] group-hover:text-[#D9BA76] transition-colors">
                      {tile.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#E5EDE7]/85 max-w-md leading-relaxed">
                      {tile.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#C5A052] shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Architectural Facilities Strip */}
        <Reveal delayMs={120}>
          <div className="mt-10 pt-10 border-t border-[#174C3C]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {FACILITY_PILLARS.map((item) => {
              const Icon = item.icon || HeartPulse;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#E5EDE7] text-[#174C3C] shrink-0 border border-[#174C3C]/10">
                    <Icon className="w-4 h-4 text-[#174C3C]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-semibold text-[#174C3C]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#55645D] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
