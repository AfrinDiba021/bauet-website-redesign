import { useState } from 'react';
import { ArrowUpRight, Bell, Calendar } from 'lucide-react';
import { FEATURED_NEWS, NOTICES, type NoticeItem } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

type NoticeFilter = 'All' | 'Admission' | 'Examination' | 'Tender';

export function NewsNotices() {
  const [filter, setFilter] = useState<NoticeFilter>('All');

  const leadNews = FEATURED_NEWS[0];
  const secondaryNews = FEATURED_NEWS.slice(1);

  const filteredNotices: NoticeItem[] =
    filter === 'All'
      ? NOTICES
      : NOTICES.filter((n) =>
          filter === 'Tender'
            ? n.category === 'Tender' || n.category === 'Career'
            : n.category === filter
        );

  return (
    <section id="news-notices" className="bg-[#E5EDE7]/40 py-20 sm:py-28 border-t border-[#174C3C]/10">
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <SectionEyebrow text="News & Official Notices" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.14] text-[#26332D]">
                Campus Chronicles &amp; Academic Circulars
              </h2>
            </div>
            <div className="flex flex-wrap gap-5 text-xs font-semibold uppercase tracking-[0.14em]">
              <a
                href="https://bauet.ac.bd/category/news-events/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#174C3C] hover:text-[#193B55] inline-flex items-center gap-1"
              >
                All News &amp; Events <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A052]" />
              </a>
              <a
                href="https://bauet.ac.bd/category/notice/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#174C3C] hover:text-[#193B55] inline-flex items-center gap-1"
              >
                All Notices <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A052]" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 cols: Featured News & Campus Stories */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <article className="group bg-white border border-[#174C3C]/12 grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
                <div className="sm:col-span-6 overflow-hidden bg-[#174C3C]">
                  <img
                    src={leadNews.image}
                    alt={leadNews.title}
                    className="w-full h-full min-h-[220px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#C5A052]">
                      <span>{leadNews.category}</span>
                      <span className="text-[#26332D]/25">·</span>
                      <span className="text-[#55645D] tabular-nums">{leadNews.date}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#174C3C] leading-snug group-hover:text-[#193B55] transition-colors">
                      {leadNews.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-[13px] text-[#55645D] leading-relaxed">
                      {leadNews.excerpt}
                    </p>
                  </div>
                  <a
                    href={leadNews.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#174C3C] hover:text-[#C5A052]"
                  >
                    Read Story <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {secondaryNews.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 60}>
                  <article className="group h-full bg-white border border-[#174C3C]/12 flex flex-col">
                    <div className="overflow-hidden aspect-[16/10] bg-[#174C3C]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C5A052] tabular-nums">
                        {item.date}
                      </div>
                      <h4 className="mt-1.5 font-serif text-base font-semibold text-[#174C3C] leading-snug group-hover:text-[#193B55]">
                        {item.title}
                      </h4>
                      <div className="mt-auto pt-3">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#174C3C]"
                        >
                          Read More <ArrowUpRight className="w-3 h-3 text-[#C5A052]" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Official Compact Notice Board */}
          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="bg-white border border-[#174C3C]/18">
              <div className="bg-[#174C3C] text-[#F5F7F3] px-5 py-4 flex items-center justify-between border-b-2 border-b-[#C5A052]">
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-[#C5A052]" />
                  <h3 className="font-serif text-lg font-semibold">Official Notice Board</h3>
                </div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#D9BA76] font-semibold">
                  2026 Circulars
                </span>
              </div>

              {/* Filter Tabs */}
              <div className="flex border-b border-[#174C3C]/12 bg-[#F5F7F3]">
                {(['All', 'Admission', 'Examination', 'Tender'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`flex-1 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      filter === tab
                        ? 'bg-white text-[#174C3C] border-b-2 border-b-[#C5A052]'
                        : 'text-[#55645D] hover:text-[#174C3C]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Notice List */}
              <div className="divide-y divide-[#174C3C]/10 max-h-[450px] overflow-y-auto">
                {filteredNotices.map((notice) => (
                  <a
                    key={notice.id}
                    href={notice.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block px-5 py-4 hover:bg-[#E5EDE7]/45 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#193B55]">
                        {notice.important && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A052]" />
                        )}
                        {notice.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#55645D] tabular-nums">
                        <Calendar className="w-3 h-3 text-[#C5A052]" />
                        {notice.date}
                      </span>
                    </div>
                    <h4 className="text-[13.5px] font-semibold text-[#174C3C] group-hover:text-[#193B55] leading-snug">
                      {notice.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#55645D] line-clamp-2">
                      {notice.summary}
                    </p>
                  </a>
                ))}
              </div>

              <div className="px-5 py-3.5 bg-[#F5F7F3] border-t border-[#174C3C]/12 flex items-center justify-between text-xs">
                <a
                  href="https://bauet.ac.bd/category/exam-notice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#193B55] hover:text-[#174C3C]"
                >
                  Exam Notices →
                </a>
                <a
                  href="https://bauet.ac.bd/category/notice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#174C3C] hover:text-[#C5A052]"
                >
                  View All Notices →
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
