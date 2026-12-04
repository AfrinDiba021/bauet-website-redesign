import { ArrowUpRight, BookOpen, GraduationCap, Users } from 'lucide-react';
import { ACADEMIC_PROGRAMS, FACULTIES, GLANCE_STATS } from '../data/bauetData';
import { Reveal, SectionEyebrow } from '../components/RevealSection';

const facultyMemberStat = GLANCE_STATS.find((item) => item.label === 'Faculty Members');
const studentStat = GLANCE_STATS.find((item) => item.label === 'Students & Alumni');

function ProgramCards({ level }: { level: 'undergraduate' | 'graduate' }) {
  const programs = ACADEMIC_PROGRAMS.filter((program) => program.level === level);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
      {programs.map((program, index) => {
        const faculty = FACULTIES.find(
          (item) =>
            item.shortName === program.faculty ||
            item.name === program.faculty ||
            item.name.replace(/^Faculty of /, '') === program.faculty
        );
        const title = program.program.replace(/\s+\([^)]*\)$/, '');

        return (
          <Reveal key={program.id} delayMs={(index % 3) * 55} className="h-full">
            <a
              href={faculty?.officialUrl ?? 'https://bauet.ac.bd/'}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[390px] flex-col overflow-hidden border border-[#174C3C]/15 bg-white transition-colors duration-300 hover:border-[#C5A052]/80 focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
            >
              <div className="relative h-52 overflow-hidden bg-[#E5EDE7]">
                <img
                  src={faculty?.image ?? '/images/bauet/campus-arch.jpg'}
                  alt={faculty?.imageAlt ?? 'BAUET campus'}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 bg-[#F5F7F3]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#174C3C]">
                  {level === 'undergraduate' ? 'Honours Program' : 'Masters Program'}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A052]">
                  {program.department.replace(/^Dept\. of /, '')}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#174C3C]">
                  {title}
                </h3>
                <p className="mt-2 text-xs text-[#55645D]">
                  {faculty?.shortName ?? program.faculty}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#174C3C]/10 pt-5 mt-6">
                  <span className="text-xs font-semibold text-[#174C3C]">Explore Department</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#174C3C]/20 text-[#174C3C] transition-colors group-hover:border-[#C5A052] group-hover:bg-[#C5A052]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
        );
      })}
    </div>
  );
}

export function FacultyPage() {
  const stats = [
    { value: String(FACULTIES.length), label: 'Academic Faculties' },
    { value: facultyMemberStat?.value ?? '—', label: 'Faculty Members' },
    { value: studentStat?.sublabel.match(/[\d,]+\+/)?.[0] ?? '—', label: 'Currently Enrolled' },
    { value: String(ACADEMIC_PROGRAMS.length), label: 'Academic Programs' },
  ];

  return (
    <div className="bg-[#F5F7F3] text-[#26332D]">
      <section className="relative overflow-hidden bg-[#0F3529] text-[#F5F7F3]">
        <div className="grid min-h-[540px] grid-cols-1 lg:grid-cols-12">
          <div className="flex items-center py-16 sm:py-20 lg:col-span-6 lg:py-24">
            <div className="editorial-container lg:ml-auto lg:mr-0 lg:pl-10 lg:pr-12">
              <Reveal>
                <SectionEyebrow text="Academic Excellence" light />
                <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-[1.03] tracking-tight text-[#F5F7F3] sm:text-5xl lg:text-6xl">
                  Discover the disciplines shaping tomorrow.
                </h1>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#E5EDE7]/85 sm:text-base">
                  Across engineering, business, law, science, and the humanities, BAUET brings together rigorous learning, practical experience, and a close-knit academic community.
                </p>
                <a
                  href="#honours-programs"
                  className="mt-8 inline-flex items-center gap-3 border-b border-[#C5A052]/65 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D9BA76] hover:text-[#F5F7F3]"
                >
                  Explore our programs <ArrowUpRight className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </div>
          <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-full">
            <img
              src="/images/bauet/campus-hero.jpg"
              alt="Academic buildings at BAUET's Qadirabad campus"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F3529]/25 via-transparent to-[#0F3529]/10" />
            <div className="absolute bottom-6 right-6 border border-[#F5F7F3]/35 bg-[#0F3529]/80 px-4 py-3 backdrop-blur-sm sm:bottom-8 sm:right-8">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76]">Qadirabad Cantonment</span>
              <span className="mt-1 block font-serif text-sm text-[#F5F7F3]">Learning grounded in purpose</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#174C3C]/12 bg-[#E5EDE7]/55">
        <div className="editorial-container grid grid-cols-2 divide-x divide-y divide-[#174C3C]/15 py-2 sm:grid-cols-4 sm:divide-y-0">
          {stats.map((stat, index) => {
            const Icon = [BookOpen, Users, GraduationCap, BookOpen][index];
            return (
              <div key={stat.label} className="flex min-h-28 items-center gap-4 px-4 py-5 sm:justify-center sm:px-5">
                <Icon className="hidden h-5 w-5 shrink-0 text-[#C5A052] sm:block" aria-hidden="true" />
                <div>
                  <div className="font-serif text-3xl font-semibold leading-none text-[#174C3C] sm:text-4xl">{stat.value}</div>
                  <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#55645D] sm:text-[11px]">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="honours-programs" className="py-16 sm:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="mb-9 max-w-2xl border-b border-[#174C3C]/15 pb-7 sm:mb-10">
              <SectionEyebrow text="Undergraduate Study" />
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#26332D] sm:text-4xl">Explore Our Honours Programs</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#55645D]">
                Build a strong foundation through BAUET’s undergraduate degrees, combining disciplinary depth with practical and professional learning.
              </p>
            </div>
          </Reveal>
          <ProgramCards level="undergraduate" />
        </div>
      </section>

      <section id="masters-programs" className="border-y border-[#174C3C]/10 bg-[#E5EDE7]/45 py-16 sm:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="mb-9 max-w-2xl border-b border-[#174C3C]/15 pb-7 sm:mb-10">
              <SectionEyebrow text="Postgraduate Study" />
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#26332D] sm:text-4xl">Explore Our Masters Programs</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#55645D]">
                Continue your academic journey with postgraduate study in business administration or English at BAUET.
              </p>
            </div>
          </Reveal>
          <ProgramCards level="graduate" />
        </div>
      </section>
    </div>
  );
}
