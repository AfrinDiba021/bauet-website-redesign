import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  PUBLICATION_TYPES,
  RESEARCH_DEPARTMENTS,
  RESEARCH_PUBLICATIONS,
  RESEARCH_TOPICS,
  RESEARCHER_TYPES,
  type PublicationType,
  type ResearcherType,
} from '../data/researchPublications';
import { Reveal, SectionEyebrow } from '../components/RevealSection';

const PAGE_SIZE = 12;
type SortOrder = 'latest' | 'oldest' | 'title';

export function ResearchPage() {
  const [query, setQuery] = useState('');
  const [researcherType, setResearcherType] = useState<ResearcherType | ''>('');
  const [topic, setTopic] = useState('');
  const [department, setDepartment] = useState('');
  const [publicationType, setPublicationType] = useState<PublicationType | ''>('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('latest');
  const [page, setPage] = useState(1);
  const topicTabsRef = useRef<HTMLDivElement>(null);

  const filteredPublications = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = RESEARCH_PUBLICATIONS.filter((publication) => {
      const searchable = [
        publication.title,
        ...publication.authors,
        ...publication.keywords,
        publication.topic,
        publication.department,
        publication.publicationType,
        publication.abstract,
        publication.journalName ?? '',
        publication.conferenceName ?? '',
      ].join(' ').toLowerCase();
      return (!normalizedQuery || searchable.includes(normalizedQuery))
        && (!researcherType || publication.researcherType === researcherType)
        && (!topic || publication.topic === topic)
        && (!department || publication.department === department)
        && (!publicationType || publication.publicationType === publicationType);
    });

    return matches.sort((a, b) => {
      if (sortOrder === 'title') return a.title.localeCompare(b.title);
      return sortOrder === 'latest'
        ? b.publicationYear - a.publicationYear || a.title.localeCompare(b.title)
        : a.publicationYear - b.publicationYear || a.title.localeCompare(b.title);
    });
  }, [query, researcherType, topic, department, publicationType, sortOrder]);

  const pageCount = Math.ceil(filteredPublications.length / PAGE_SIZE);
  const visiblePublications = filteredPublications.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hasFilters = Boolean(query.trim() || researcherType || topic || department || publicationType);
  const resetPage = () => setPage(1);
  const clearFilters = () => {
    setQuery('');
    setResearcherType('');
    setTopic('');
    setDepartment('');
    setPublicationType('');
    setSortOrder('latest');
    setPage(1);
  };

  const selectClass = 'block h-full min-w-0 w-full border-0 bg-transparent pr-2 text-xs text-[#26332D] outline-none';

  return (
    <div className="bg-[#F5F7F3] text-[#26332D]">
      <section className="relative isolate overflow-hidden bg-[#0F3529] bg-cover bg-center py-20 text-[#F5F7F3] sm:py-28" style={{ backgroundImage: "linear-gradient(rgba(10, 38, 30, 0.78), rgba(10, 38, 30, 0.84)), url('/images/bauet/campus-hero.jpg')" }}>
        <div className="editorial-container relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <div className="flex justify-center"><SectionEyebrow text="Research & Innovation" light /></div>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">Discover Research.<br /><span className="text-[#D9BA76]">Explore Knowledge.</span></h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#E5EDE7]/90 sm:text-base">Explore research publications, academic studies, and innovative work contributed by BAUET students, faculty members, and researchers.</p>
          </Reveal>
        </div>
      </section>
      <section id="research-library" className="min-h-[70vh] py-6 sm:py-8">
        <div className="editorial-container">
          <Reveal className="pb-5 sm:pb-6">
            <h1 className="flex items-center justify-center gap-3 text-center font-sans text-2xl font-normal tracking-tight text-[#172B27] sm:text-3xl lg:text-4xl"><span className="h-px w-9 bg-[#C5A052] sm:w-12" aria-hidden="true" />Research library</h1>
          </Reveal>

          <div className="grid items-end gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-[minmax(250px,2.1fr)_repeat(4,minmax(130px,1fr))]">
            <div className="sm:col-span-2 lg:col-span-1">
              <label htmlFor="research-search" className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Search</label>
              <div className="relative flex h-11 items-center rounded-[6px] bg-[#E9ECE8] px-3">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#174C3C]" aria-hidden="true" />
                <input id="research-search" value={query} onChange={(event) => { setQuery(event.target.value); resetPage(); }} placeholder="Titles, authors, keywords..." className="h-full w-full border-0 bg-transparent pl-6 pr-2 text-sm text-[#26332D] outline-none placeholder:text-[#55645D]" />
              </div>
            </div>
            <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Sort by</span>
              <span className="block h-11 overflow-hidden rounded-[6px] bg-[#E9ECE8] px-3"><select aria-label="Sort by" value={sortOrder} onChange={(event) => { setSortOrder(event.target.value as SortOrder); resetPage(); }} className={selectClass}>
                <option value="latest">Latest published</option><option value="oldest">Oldest published</option><option value="title">Title A–Z</option>
              </select></span>
            </label>
            <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Researcher</span>
              <span className="block h-11 overflow-hidden rounded-[6px] bg-[#E9ECE8] px-3"><select aria-label="Researcher" value={researcherType} onChange={(event) => { setResearcherType(event.target.value as ResearcherType | ''); resetPage(); }} className={selectClass}>
                <option value="">All researchers</option>{RESEARCHER_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select></span>
            </label>
            <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Department</span>
              <span className="block h-11 overflow-hidden rounded-[6px] bg-[#E9ECE8] px-3"><select aria-label="Department" value={department} onChange={(event) => { setDepartment(event.target.value); resetPage(); }} className={selectClass}>
                <option value="">All departments</option>{RESEARCH_DEPARTMENTS.map((item) => <option key={item}>{item}</option>)}
              </select></span>
            </label>
            <label className="block"><span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#718078]">Publication type</span>
              <span className="block h-11 overflow-hidden rounded-[6px] bg-[#E9ECE8] px-3"><select aria-label="Publication type" value={publicationType} onChange={(event) => { setPublicationType(event.target.value as PublicationType | ''); resetPage(); }} className={selectClass}>
                <option value="">All publication types</option>{PUBLICATION_TYPES.map((item) => <option key={item}>{item}</option>)}
              </select></span>
            </label>
          </div>

          <div className="mt-5 flex items-center gap-3 border-b border-[#174C3C]/12 pb-4">
            <button type="button" aria-label="Scroll topics left" onClick={() => topicTabsRef.current?.scrollBy({ left: -280, behavior: 'smooth' })} className="grid h-8 w-8 shrink-0 place-items-center border border-[#174C3C]/20 text-[#174C3C] transition-colors hover:bg-[#174C3C] hover:text-white"><ChevronLeft className="h-4 w-4" /></button>
            <div ref={topicTabsRef} role="tablist" aria-label="Research topic" className="flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[{ label: 'All topics', value: '' }, ...RESEARCH_TOPICS.map((item) => ({ label: item, value: item }))].map((item) => <button key={item.value || 'all'} type="button" role="tab" aria-selected={topic === item.value} onClick={() => { setTopic(item.value); resetPage(); }} className={`shrink-0 rounded-[5px] border px-4 py-2.5 text-xs transition-colors ${topic === item.value ? 'border-[#174C3C] bg-[#174C3C] font-semibold text-white' : 'border-[#174C3C]/25 bg-transparent text-[#55645D] hover:border-[#174C3C] hover:text-[#174C3C]'}`}>{item.label}</button>)}
            </div>
            <button type="button" aria-label="Scroll topics right" onClick={() => topicTabsRef.current?.scrollBy({ left: 280, behavior: 'smooth' })} className="grid h-8 w-8 shrink-0 place-items-center border border-[#174C3C]/20 text-[#174C3C] transition-colors hover:bg-[#174C3C] hover:text-white"><ChevronRight className="h-4 w-4" /></button>
          </div>

          <div className="mb-2 mt-2 flex flex-wrap items-center gap-2">
            {query.trim() && <button type="button" onClick={() => { setQuery(''); resetPage(); }} className="inline-flex items-center gap-1.5 border border-[#174C3C]/15 bg-white px-2.5 py-1.5 text-[10px] text-[#174C3C]">Search: {query}<X className="h-3 w-3" /></button>}
            {topic && <button type="button" onClick={() => { setTopic(''); resetPage(); }} className="inline-flex items-center gap-1.5 border border-[#174C3C]/15 bg-white px-2.5 py-1.5 text-[10px] text-[#174C3C]">Topic: {topic}<X className="h-3 w-3" /></button>}
            {researcherType && <button type="button" onClick={() => { setResearcherType(''); resetPage(); }} className="inline-flex items-center gap-1.5 border border-[#174C3C]/15 bg-white px-2.5 py-1.5 text-[10px] text-[#174C3C]">Researcher: {researcherType}<X className="h-3 w-3" /></button>}
            {department && <button type="button" onClick={() => { setDepartment(''); resetPage(); }} className="inline-flex items-center gap-1.5 border border-[#174C3C]/15 bg-white px-2.5 py-1.5 text-[10px] text-[#174C3C]">Department: {department}<X className="h-3 w-3" /></button>}
            {publicationType && <button type="button" onClick={() => { setPublicationType(''); resetPage(); }} className="inline-flex items-center gap-1.5 border border-[#174C3C]/15 bg-white px-2.5 py-1.5 text-[10px] text-[#174C3C]">Type: {publicationType}<X className="h-3 w-3" /></button>}
            {!hasFilters && <span className="text-[10px] text-[#718078]">No filters applied · showing all publications</span>}
            {hasFilters && <button type="button" onClick={clearFilters} className="ml-auto text-[10px] font-semibold text-[#174C3C] underline decoration-[#C5A052] underline-offset-4">Clear all</button>}
          </div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-xs text-[#55645D]"><strong className="text-[#174C3C]">{filteredPublications.length}</strong> matching {filteredPublications.length === 1 ? 'publication' : 'publications'} <span className="text-[#55645D]/70">· Page {pageCount ? page : 0} of {pageCount}</span></p>
          </div>

          {visiblePublications.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePublications.map((publication, index) => <Reveal key={publication.id} delayMs={(index % 3) * 45} className="h-full">
              <a href={`#/research/${publication.id}`} className="group flex h-full min-h-[370px] flex-col overflow-hidden rounded-[15px] border border-[#174C3C]/12 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A052]/60 hover:shadow-[0_18px_45px_-28px_rgba(15,53,41,0.38)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-[#E5EDE7]">
                  <img src={publication.thumbnail || '/images/bauet/research-ocr.jpg'} alt={`${publication.topic} research`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[6px] bg-[#F5F7F3]/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#174C3C]"><BookOpen className="h-3.5 w-3.5 text-[#C5A052]" />{publication.topic}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="mt-4 line-clamp-3 font-serif text-xl font-semibold leading-snug text-[#193B55] transition-colors group-hover:text-[#174C3C]">{publication.title}</h3>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#55645D]">{publication.abstract}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#174C3C]/10 pt-5 text-[10px] text-[#718078]"><span className="flex min-w-0 items-center gap-2"><img src={publication.authorImage} alt="" loading="lazy" className="h-8 w-8 shrink-0 rounded-full object-cover" /><span className="line-clamp-2">By {publication.authors.join(', ')}</span></span><span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#174C3C]">Read publication <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A052]" /></span></div>
                </div>
              </a>
            </Reveal>)}
          </div> : <div className="border border-dashed border-[#174C3C]/20 bg-white px-6 py-16 text-center"><Search className="mx-auto h-7 w-7 text-[#C5A052]" /><h3 className="mt-4 font-serif text-xl font-semibold text-[#174C3C]">No publications found</h3><p className="mt-2 text-sm text-[#55645D]">Try another title, author, keyword, or filter selection.</p><button type="button" onClick={clearFilters} className="mt-5 border-b border-[#C5A052] pb-1 text-xs font-semibold text-[#174C3C]">Clear search and filters</button></div>}

          {pageCount > 1 && <nav aria-label="Research publication pages" className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-[#174C3C]/12 pt-7">
            <button type="button" disabled={page === 1} onClick={() => { setPage((current) => Math.max(1, current - 1)); document.getElementById('research-library')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#174C3C] disabled:cursor-not-allowed disabled:opacity-40"><ArrowLeft className="h-3.5 w-3.5" />Previous</button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => <button key={pageNumber} type="button" aria-current={pageNumber === page ? 'page' : undefined} onClick={() => { setPage(pageNumber); document.getElementById('research-library')?.scrollIntoView({ behavior: 'smooth' }); }} className={`h-9 min-w-9 border px-3 text-xs font-semibold ${pageNumber === page ? 'border-[#174C3C] bg-[#174C3C] text-white' : 'border-[#174C3C]/15 bg-white text-[#174C3C] hover:border-[#C5A052]'}`}>{pageNumber}</button>)}
            <button type="button" disabled={page === pageCount} onClick={() => { setPage((current) => Math.min(pageCount, current + 1)); document.getElementById('research-library')?.scrollIntoView({ behavior: 'smooth' }); }} className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#174C3C] disabled:cursor-not-allowed disabled:opacity-40">Next<ArrowRight className="h-3.5 w-3.5" /></button>
          </nav>}
        </div>
      </section>
    </div>
  );
}

export function ResearchDetailPage({ publicationId }: { publicationId: string }) {
  const publication = RESEARCH_PUBLICATIONS.find((item) => item.id === publicationId);
  if (!publication) return <main className="editorial-container py-24"><SectionEyebrow text="Research Library" /><h1 className="mt-4 font-serif text-3xl font-semibold text-[#174C3C]">Research record not found</h1><a href="#/research" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#174C3C]"><ArrowLeft className="h-4 w-4" />Back to Research Library</a></main>;

  return <article className="min-h-[70vh] bg-[#F5F7F3] py-14 sm:py-20">
    <div className="editorial-container max-w-4xl">
      <a href="#/research" className="inline-flex items-center gap-2 text-xs font-semibold text-[#174C3C] hover:text-[#193B55]"><ArrowLeft className="h-4 w-4" />Back to Research Library</a>
      <div className="mt-10 border-b border-[#174C3C]/15 pb-8"><SectionEyebrow text={publication.topic} /><div className="mt-4 flex flex-wrap gap-2"><span className="bg-[#E5EDE7] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#174C3C]">{publication.researcherType}</span><span className="bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#55645D]">Illustrative placeholder</span></div><h1 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#193B55] sm:text-5xl">{publication.title}</h1></div>
      <div className="mt-8 border-l-2 border-[#C5A052] bg-white p-4 text-xs leading-relaxed text-[#55645D]"><strong className="text-[#174C3C]">Development data notice:</strong> this entry is an illustrative placeholder, not a verified BAUET publication. Replace with verified publication metadata before launch.</div>
      <section className="mt-10"><h2 className="font-serif text-2xl font-semibold text-[#174C3C]">Abstract</h2><p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#55645D]">{publication.abstract}</p></section>
      <dl className="mt-10 grid gap-x-10 gap-y-6 border-t border-[#174C3C]/12 pt-7 sm:grid-cols-2">
        <div><dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C5A052]">Author names</dt><dd className="mt-2 text-sm text-[#26332D]">{publication.authors.join(', ')}</dd></div>
        <div><dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C5A052]">Researcher type</dt><dd className="mt-2 text-sm text-[#26332D]">{publication.researcherType}</dd></div>
        <div><dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C5A052]">Department</dt><dd className="mt-2 text-sm text-[#26332D]">{publication.department}</dd></div>
        <div><dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C5A052]">Research topic</dt><dd className="mt-2 text-sm text-[#26332D]">{publication.topic}</dd></div>
        <div><dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C5A052]">Publication type</dt><dd className="mt-2 text-sm text-[#26332D]">{publication.publicationType}</dd></div>
        <div><dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C5A052]">Publication year</dt><dd className="mt-2 text-sm text-[#26332D]">{publication.publicationYear} (sample)</dd></div>
      </dl>
      {publication.journalName && <p className="mt-6 text-sm text-[#55645D]"><strong className="text-[#174C3C]">Journal:</strong> {publication.journalName}</p>}
      {publication.conferenceName && <p className="mt-3 text-sm text-[#55645D]"><strong className="text-[#174C3C]">Conference:</strong> {publication.conferenceName}</p>}
      {publication.doi && <p className="mt-3 text-sm text-[#55645D]"><strong className="text-[#174C3C]">DOI:</strong> {publication.doi}</p>}
      <div className="mt-9 flex flex-wrap gap-4">{publication.externalUrl && <a href={publication.externalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#174C3C] px-5 py-3 text-xs font-semibold text-white">Open external publication <ArrowUpRight className="h-4 w-4" /></a>}{publication.pdfUrl && <a href={publication.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-[#174C3C]/20 bg-white px-5 py-3 text-xs font-semibold text-[#174C3C]">Download PDF <ArrowUpRight className="h-4 w-4" /></a>}</div>
    </div>
  </article>;
}
