import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BriefcaseBusiness, MapPin, Search, UsersRound } from 'lucide-react';
import { ALUMNI_DEMO_STORIES } from '../data/bauetData';
import { Reveal, SectionEyebrow } from '../components/RevealSection';

type AlumniSort = 'year-newest' | 'year-oldest' | 'name' | 'department';

const inputBox = 'block h-11 w-full rounded-[6px] border-0 bg-[#E9ECE8] px-3 text-xs text-[#26332D] outline-none focus:ring-1 focus:ring-[#C5A052]';
const PAGE_SIZE = 10;

export function AlumniPage() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');
  const [batch, setBatch] = useState('');
  const [year, setYear] = useState('');
  const [sort, setSort] = useState<AlumniSort>('year-newest');
  const [page, setPage] = useState(1);

  const departments = [...new Set(ALUMNI_DEMO_STORIES.map((person) => person.department))].sort();
  const batches = [...new Set(ALUMNI_DEMO_STORIES.map((person) => person.batch))].sort();
  const years = [...new Set(ALUMNI_DEMO_STORIES.map((person) => String(person.graduationYear)))].sort((a, b) => Number(b) - Number(a));

  const alumni = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return ALUMNI_DEMO_STORIES.filter((person) => {
      const searchable = [person.name, person.department, person.batch, person.designation, person.organization, person.currentLocation].join(' ').toLowerCase();
      return (!needle || searchable.includes(needle))
        && (!department || person.department === department)
        && (!batch || person.batch === batch)
        && (!year || String(person.graduationYear) === year);
    }).sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'department') return a.department.localeCompare(b.department) || a.name.localeCompare(b.name);
      return sort === 'year-newest'
        ? b.graduationYear - a.graduationYear || a.name.localeCompare(b.name)
        : a.graduationYear - b.graduationYear || a.name.localeCompare(b.name);
    });
  }, [query, department, batch, year, sort]);

  const pageCount = Math.ceil(alumni.length / PAGE_SIZE);
  const visibleAlumni = alumni.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hasFilters = Boolean(query.trim() || department || batch || year);
  const clearFilters = () => {
    setQuery('');
    setDepartment('');
    setBatch('');
    setYear('');
    setSort('year-newest');
    setPage(1);
  };

  return (
    <div className="bg-[#F5F7F3] text-[#26332D]">
      <section className="relative isolate overflow-hidden bg-cover bg-center py-20 text-white sm:py-28" style={{ backgroundImage: "linear-gradient(rgba(10,38,30,.78),rgba(10,38,30,.84)),url('/images/bauet/campus-hero.jpg')" }}>
        <div className="editorial-container relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center"><SectionEyebrow text="BAUET Alumni Network" light /></div>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">A Community Beyond<br /><span className="text-[#D9BA76]">Graduation</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">Find alumni by name, department, batch, and graduation year.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="editorial-container">
          <Reveal>
            <div className="mb-7 flex items-end justify-between gap-4 border-b border-[#174C3C]/12 pb-5">
              <div><SectionEyebrow text="Alumni Directory" /><h2 className="mt-2 font-serif text-2xl font-semibold text-[#193B55] sm:text-3xl">Meet Our Graduates</h2></div>
              <div className="hidden items-center gap-2 text-xs text-[#718078] sm:flex"><UsersRound className="h-4 w-4 text-[#C5A052]" />{alumni.length} profiles</div>
            </div>

            <div className="grid items-end gap-x-5 gap-y-4 sm:grid-cols-2 lg:grid-cols-[minmax(230px,1.8fr)_repeat(4,minmax(140px,1fr))]">
              <label className="block sm:col-span-2 lg:col-span-1"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Search alumni</span>
                <span className="relative block"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#174C3C]" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Name, role, department..." className={`${inputBox} pl-9`} /></span>
              </label>
              <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Sort by</span>
                <select value={sort} onChange={(event) => setSort(event.target.value as AlumniSort)} className={inputBox}><option value="year-newest">Graduation: newest</option><option value="year-oldest">Graduation: oldest</option><option value="name">Name A–Z</option><option value="department">Department A–Z</option></select>
              </label>
              <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Department</span>
                <select value={department} onChange={(event) => { setDepartment(event.target.value); setPage(1); }} className={inputBox}><option value="">All departments</option>{departments.map((item) => <option key={item}>{item}</option>)}</select>
              </label>
              <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Batch</span>
                <select value={batch} onChange={(event) => { setBatch(event.target.value); setPage(1); }} className={inputBox}><option value="">All batches</option>{batches.map((item) => <option key={item}>{item}</option>)}</select>
              </label>
              <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Graduation year</span>
                <select value={year} onChange={(event) => { setYear(event.target.value); setPage(1); }} className={inputBox}><option value="">All years</option>{years.map((item) => <option key={item}>{item}</option>)}</select>
              </label>
            </div>

            <div className="mb-5 mt-6 flex items-center justify-between gap-3 border-t border-[#174C3C]/10 pt-4 text-xs text-[#55645D]">
              <p aria-live="polite"><strong className="text-[#174C3C]">{alumni.length}</strong> alumni profiles <span className="text-[#718078]">· Page {pageCount ? page : 0} of {pageCount} · Showing up to {PAGE_SIZE} per page</span></p>
              {hasFilters && <button type="button" onClick={clearFilters} className="font-semibold text-[#174C3C] underline decoration-[#C5A052] underline-offset-4">Clear filters</button>}
            </div>

            {alumni.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleAlumni.map((person, index) => <Reveal key={person.id} delayMs={(index % 2) * 40}>
                <article className="group flex h-full flex-col rounded-[15px] border border-[#174C3C]/12 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A052]/60 hover:shadow-[0_14px_36px_-28px_rgba(15,53,41,0.4)] sm:p-6">
                  <div className="flex flex-col items-center text-center">
                    <img src={person.image} alt={`${person.name}, alumni profile`} loading="lazy" className="h-24 w-24 rounded-full border-2 border-white object-cover object-center shadow-[0_0_0_1px_rgba(197,160,82,0.55)] transition-transform duration-500 group-hover:scale-[1.04] sm:h-28 sm:w-28" />
                    <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-[#193B55] sm:text-xl">{person.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#55645D]">{person.department}</p>
                    <span className="mt-2 inline-flex rounded-[6px] bg-[#E5EDE7] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.06em] text-[#174C3C]">{person.batch}</span>
                  </div>
                  <div className="mt-5 grid grid-cols-3 border-y border-[#174C3C]/10 py-3.5">
                    <div className="border-r border-[#174C3C]/10 pr-2 sm:pr-3"><p className="text-[9px] leading-tight text-[#718078]">Publications</p><p className="mt-1 font-serif text-xl font-semibold text-[#174C3C]">{person.publicationCount ?? 0}</p></div>
                    <div className="border-r border-[#174C3C]/10 px-2 sm:px-3"><p className="text-[9px] leading-tight text-[#718078]">Work experience</p><p className="mt-1 font-serif text-xl font-semibold text-[#174C3C]">{person.experienceYears ?? 0} <span className="font-sans text-[10px] font-medium">yrs</span></p></div>
                    <div className="pl-2 sm:pl-3"><p className="text-[9px] leading-tight text-[#718078]">Graduation year</p><p className="mt-1 font-serif text-xl font-semibold text-[#174C3C]">{person.graduationYear}</p></div>
                  </div>
                  <div className="mt-4 grid gap-3">
                    <div><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Current position</p><p className="mt-1 inline-flex items-start gap-2 text-sm font-medium leading-relaxed text-[#174C3C]"><BriefcaseBusiness className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A052]" />{person.designation}</p></div>
                    <div><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Lived in</p><p className="mt-1 inline-flex items-start gap-2 text-sm leading-relaxed text-[#26332D]"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A052]" />{person.currentLocation}</p></div>
                  </div>
                </article>
              </Reveal>)}
            </div> : <div className="border border-dashed border-[#174C3C]/20 bg-white px-6 py-14 text-center"><UsersRound className="mx-auto h-7 w-7 text-[#C5A052]" /><h3 className="mt-4 font-serif text-xl font-semibold text-[#174C3C]">No alumni found</h3><p className="mt-2 text-sm text-[#55645D]">Try changing your search or filters.</p><button type="button" onClick={clearFilters} className="mt-5 border-b border-[#C5A052] pb-1 text-xs font-semibold text-[#174C3C]">Clear filters</button></div>}
            {pageCount > 1 && <nav aria-label="Alumni directory pages" className="mt-8 flex items-center justify-center gap-2 border-t border-[#174C3C]/12 pt-6">
              <button type="button" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#174C3C] disabled:opacity-40"><ArrowLeft className="h-3.5 w-3.5" />Previous</button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => <button key={pageNumber} type="button" aria-current={pageNumber === page ? 'page' : undefined} onClick={() => setPage(pageNumber)} className={`h-9 min-w-9 border px-3 text-xs font-semibold ${pageNumber === page ? 'border-[#174C3C] bg-[#174C3C] text-white' : 'border-[#174C3C]/15 bg-white text-[#174C3C] hover:border-[#C5A052]'}`}>{pageNumber}</button>)}
              <button type="button" disabled={page === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#174C3C] disabled:opacity-40">Next<ArrowRight className="h-3.5 w-3.5" /></button>
            </nav>}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
