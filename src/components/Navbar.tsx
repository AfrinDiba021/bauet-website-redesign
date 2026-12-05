import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X, ArrowUpRight } from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
  FACULTIES,
  NAV_ITEMS,
  NOTICES,
  RESEARCH_ITEMS,
  UNIVERSITY_INFO,
} from '../data/bauetData';

interface NavbarProps {
  onNavigate?: (target: 'home' | 'about' | 'faculties' | 'admission' | 'research' | 'alumni', sectionHash?: string) => void;
  currentPage?: 'home' | 'about' | 'faculties' | 'admission' | 'research' | 'alumni';
}

export function Navbar({ onNavigate, currentPage = 'home' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const trimmed = query.trim().toLowerCase();
  const searchResults = trimmed
    ? [
        ...ACADEMIC_PROGRAMS.filter(
          (p) =>
            p.program.toLowerCase().includes(trimmed) ||
            p.department.toLowerCase().includes(trimmed)
        ).map((p) => ({
          type: 'Program',
          title: p.program,
          sub: `${p.department} · ${p.duration} · ${p.totalCost}`,
          href: '#admissions-programs',
          external: false,
        })),
        ...FACULTIES.filter(
          (f) =>
            f.name.toLowerCase().includes(trimmed) ||
            f.departments.some((d) => d.toLowerCase().includes(trimmed))
        ).map((f) => ({
          type: 'Faculty',
          title: f.name,
          sub: f.departments.join(' · '),
          href: '#faculties',
          external: false,
        })),
        ...NOTICES.filter(
          (n) =>
            n.title.toLowerCase().includes(trimmed) ||
            n.category.toLowerCase().includes(trimmed)
        ).map((n) => ({
          type: n.category,
          title: n.title,
          sub: n.date,
          href: n.url,
          external: true,
        })),
        ...RESEARCH_ITEMS.filter(
          (r) =>
            r.title.toLowerCase().includes(trimmed) ||
            r.department.toLowerCase().includes(trimmed)
        ).map((r) => ({
          type: r.type,
          title: r.title,
          sub: r.department,
          href: '#research-innovation',
          external: false,
        })),
      ].slice(0, 8)
    : [];

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F7F3]/95 backdrop-blur-md shadow-[0_6px_28px_-14px_rgba(23,76,60,0.22)] border-b border-[#174C3C]/15'
            : 'bg-[#F5F7F3] border-b border-[#174C3C]/10'
        }`}
      >
        <div className="editorial-container flex items-center justify-between gap-4 py-3.5">
          {/* Official Emblem + BAUET Brand */}
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('home');
              }
            }}
            className="flex items-center gap-3 group shrink-0"
          >
            <img
              src="/images/bauet/logo.png"
              alt="Official Emblem of Bangladesh Army University of Engineering & Technology (BAUET)"
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#174C3C]">
              BAUET
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <nav aria-label="Main navigation" className="flex items-center">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = item.items.length > 0;
                const isOpen = hasDropdown && openDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                    onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (item.label === 'About' && onNavigate) {
                          onNavigate('about');
                          setOpenDropdown(null);
                        } else if (item.label === 'Academics' && onNavigate) {
                          onNavigate('faculties');
                          setOpenDropdown(null);
                        } else if (item.label === 'Admissions' && onNavigate) {
                          onNavigate('admission');
                          setOpenDropdown(null);
                        } else if (item.label === 'Research' && onNavigate) {
                          onNavigate('research');
                          setOpenDropdown(null);
                        } else if (item.label === 'Alumni' && onNavigate) {
                          onNavigate('alumni');
                          setOpenDropdown(null);
                        } else if (hasDropdown) {
                          setOpenDropdown(isOpen ? null : item.label);
                        }
                      }}
                      aria-expanded={hasDropdown ? isOpen : undefined}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 text-[13.5px] font-medium tracking-wide transition-colors ${
                        (item.label === 'About' && currentPage === 'about') ||
                        (item.label === 'Academics' && currentPage === 'faculties') ||
                        (item.label === 'Admissions' && currentPage === 'admission') || isOpen
                        || (item.label === 'Research' && currentPage === 'research')
                        || (item.label === 'Alumni' && currentPage === 'alumni')
                          ? 'text-[#174C3C]'
                          : 'text-[#26332D] hover:text-[#174C3C]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-[#C5A052] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </button>

                    {isOpen && (
                      <div className="absolute right-0 top-full pt-2 w-80 z-50">
                        <div className="bg-[#F5F7F3] border border-[#174C3C]/15 border-t-2 border-t-[#C5A052] shadow-[0_20px_45px_-18px_rgba(15,53,41,0.28)] p-2">
                          {item.items.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              target={sub.external ? '_blank' : undefined}
                              rel={sub.external ? 'noopener noreferrer' : undefined}
                              onClick={(e) => {
                                setOpenDropdown(null);
                                if (!sub.external && onNavigate) {
                                  if (sub.href === '#/about') {
                                    e.preventDefault();
                                    onNavigate('about');
                                  } else if (sub.href === '#/faculties') {
                                    e.preventDefault();
                                    onNavigate('faculties');
                                  } else if (sub.href.startsWith('#/research')) {
                                    e.preventDefault();
                                    onNavigate('research');
                                  } else if (sub.href.startsWith('#')) {
                                    e.preventDefault();
                                    onNavigate('home', sub.href);
                                  }
                                }
                              }}
                              className="group/item flex items-start justify-between gap-3 px-3.5 py-2.5 hover:bg-[#E5EDE7]/75 transition-colors"
                            >
                              <div>
                                <div className="text-[13px] font-semibold text-[#174C3C] group-hover/item:text-[#193B55] flex items-center gap-1">
                                  {sub.label}
                                  {sub.external && (
                                    <ArrowUpRight className="w-3 h-3 text-[#C5A052]" />
                                  )}
                                </div>
                                <div className="text-[11.5px] text-[#55645D] mt-0.5 leading-snug">
                                  {sub.desc}
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="h-5 w-px bg-[#174C3C]/15 mx-2" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search BAUET programs, faculties, and notices"
              className="p-2.5 text-[#174C3C] hover:text-[#193B55] hover:bg-[#E5EDE7] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href={UNIVERSITY_INFO.admissionPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#193B55] transition-colors border border-[#174C3C]"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile Action Controls */}
          <div className="flex lg:hidden items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 text-[#174C3C] hover:bg-[#E5EDE7]"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 text-[#174C3C] hover:bg-[#E5EDE7]"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#174C3C]/15 bg-[#F5F7F3] max-h-[80vh] overflow-y-auto">
            <div className="editorial-container py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = item.items.length > 0;
                const expanded = hasDropdown && mobileExpanded === item.label;
                return (
                  <div key={item.label} className="border-b border-[#174C3C]/10 pb-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (item.label === 'About' && onNavigate) {
                          onNavigate('about');
                          setMobileOpen(false);
                        } else if (item.label === 'Academics' && onNavigate) {
                          onNavigate('faculties');
                          setMobileOpen(false);
                        } else if (item.label === 'Admissions' && onNavigate) {
                          onNavigate('admission');
                          setMobileOpen(false);
                        } else if (item.label === 'Research' && onNavigate) {
                          onNavigate('research');
                          setMobileOpen(false);
                        } else if (item.label === 'Alumni' && onNavigate) {
                          onNavigate('alumni');
                          setMobileOpen(false);
                        } else if (item.label === 'Research' && hasDropdown) {
                          setMobileExpanded(expanded ? null : item.label);
                        } else if (hasDropdown) {
                          setMobileExpanded(expanded ? null : item.label);
                        }
                      }}
                      className="w-full flex items-center justify-between py-2.5 text-left font-medium text-[#174C3C]"
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <ChevronDown
                          className={`w-4 h-4 text-[#C5A052] transition-transform ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </button>
                    {expanded && (
                      <div className="pl-3 pb-2 space-y-1.5">
                        {item.items.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target={sub.external ? '_blank' : undefined}
                            rel={sub.external ? 'noopener noreferrer' : undefined}
                            onClick={(e) => {
                              setMobileOpen(false);
                              if (!sub.external && onNavigate && sub.href === '#/faculties') {
                                e.preventDefault();
                                onNavigate('faculties');
                              } else if (!sub.external && onNavigate && sub.href.startsWith('#/research')) {
                                e.preventDefault();
                                onNavigate('research');
                              } else if (!sub.external && onNavigate && sub.href === '#/about') {
                                e.preventDefault();
                                onNavigate('about');
                              }
                            }}
                            className="block py-1.5 text-sm text-[#26332D] hover:text-[#174C3C]"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="pt-3 flex gap-3">
                <a
                  href={UNIVERSITY_INFO.admissionPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2.5 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  Apply Winter-2026
                </a>
                <a
                  href="#admissions-programs"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 border border-[#174C3C] text-[#174C3C] text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  Programs
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Editorial Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#F5F7F3] border border-[#174C3C]/20 border-t-4 border-t-[#C5A052] shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#174C3C]">
                Search BAUET Academic Directory
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1 text-[#55645D] hover:text-[#174C3C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <Search className="w-5 h-5 text-[#C5A052] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search departments, degrees, tuition, notices, or research..."
                className="w-full bg-white border border-[#174C3C]/25 pl-11 pr-4 py-3 text-sm text-[#26332D] placeholder:text-[#55645D]/70 focus:outline-none focus:border-[#174C3C]"
              />
            </div>

            {!trimmed && (
              <div className="mt-5 flex flex-wrap gap-2">
                {['CSE', 'Civil Engineering', 'Winter-2026', 'BAUET Journal', 'Law', 'MBA'].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setQuery(suggestion)}
                      className="px-3 py-1 bg-[#E5EDE7] text-[#174C3C] text-xs font-medium hover:bg-[#174C3C] hover:text-[#F5F7F3] transition-colors"
                    >
                      {suggestion}
                    </button>
                  )
                )}
              </div>
            )}

            {trimmed && (
              <div className="mt-5 max-h-72 overflow-y-auto divide-y divide-[#174C3C]/10">
                {searchResults.length > 0 ? (
                  searchResults.map((res, i) => (
                    <a
                      key={`${res.title}-${i}`}
                      href={res.href}
                      target={res.external ? '_blank' : undefined}
                      rel={res.external ? 'noopener noreferrer' : undefined}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-start justify-between gap-4 py-3 hover:bg-[#E5EDE7]/50 px-2 transition-colors"
                    >
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A052]">
                          {res.type}
                        </span>
                        <p className="text-sm font-semibold text-[#174C3C]">{res.title}</p>
                        <p className="text-xs text-[#55645D]">{res.sub}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#174C3C] shrink-0 mt-1" />
                    </a>
                  ))
                ) : (
                  <p className="py-6 text-sm text-[#55645D] text-center">
                    No matching records found for “{query}”.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
