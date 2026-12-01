import { useState } from 'react';
import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { FEATURED_NEWS, NOTICES, type NoticeItem } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

type NoticeFilter = 'Latest' | 'Admission' | 'Exam' | 'Tender';

const EVENT_LOCATIONS: Record<string, string> = {
  'sports-achievement-2026': 'National Judo Championship, Dhaka',
  'armed-forces-day-2026': 'BAUET Campus, Qadirabad',
  'founder-vc-visit-2026': 'Qadirabad Cantonment, Natore',
  'academic-council-29': 'BAUET Conference Hall, Natore',
};

function splitDate(dateStr: string): { day: string; month: string } {
  const parts = dateStr.trim().split(/\s+/);
  return {
    day: parts[0] || '',
    month: parts[1] || '',
  };
}

export function NewsNotices() {
  const [filter, setFilter] = useState<NoticeFilter>('Latest');

  const filteredNotices: NoticeItem[] =
    filter === 'Latest'
      ? NOTICES
      : NOTICES.filter((n) => {
          if (filter === 'Exam') return n.category === 'Examination';
          if (filter === 'Tender') return n.category === 'Tender' || n.category === 'Career';
          return n.category === filter;
        });

  return (
    <section
      id="news-notices"
      className="bg-[#E5EDE7]/35 py-20 sm:py-28 border-t border-[#174C3C]/10"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionEyebrow text="Events & Notice" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 7 cols: Events List with Outlined Numbers */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center justify-between gap-4 mb-7">
                <h2 className="font-serif text-3xl sm:text-[2.35rem] font-normal text-[#174C3C] leading-none">
                  Events
                </h2>
                <a
                  href="https://bauet.ac.bd/category/news-events/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-semibold text-[#26332D] hover:text-[#174C3C] transition-colors"
                >
                  <span>All Events</span>
                  <span className="w-7 h-7 rounded-full border border-[#174C3C]/25 flex items-center justify-center group-hover:bg-[#174C3C] group-hover:border-[#174C3C] group-hover:text-[#F5F7F3] transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </Reveal>

            <div className="space-y-4">
              {FEATURED_NEWS.map((eventItem, idx) => (
                <Reveal key={eventItem.id} delayMs={idx * 60}>
                  <a
                    href={eventItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 bg-white border border-[#174C3C]/10 rounded-lg p-5 sm:p-7 transition-all duration-300 hover:border-[#C5A052]/65 hover:shadow-[0_16px_38px_-22px_rgba(15,53,41,0.28)]"
                  >
                    {/* Hollow Outlined Number */}
                    <div
                      className="font-serif text-5xl sm:text-[3.35rem] font-semibold leading-none tabular-nums select-none shrink-0 sm:w-16"
                      style={{
                        color: 'transparent',
                        WebkitTextStroke: '1.25px rgba(23, 76, 60, 0.36)',
                      }}
                    >
                      0{idx + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-lg sm:text-[1.22rem] font-semibold text-[#174C3C] group-hover:text-[#193B55] leading-snug transition-colors">
                        {eventItem.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#55645D]">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-[#174C3C]/75" />
                          {eventItem.date}
                        </span>
                        <span className="text-[#C5A052] font-semibold">
                          {eventItem.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-[#174C3C]/25">
                          <MapPin className="w-3.5 h-3.5 text-[#174C3C]/75 shrink-0" />
                          {EVENT_LOCATIONS[eventItem.id] || 'BAUET Campus, Natore'}
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Notice with Pill Tabs & Scrollable List */}
          <Reveal delayMs={90} className="lg:col-span-5">
            <div>
              {/* Header: Notice + See All */}
              <div className="flex items-center justify-between gap-4 mb-7">
                <h2 className="font-serif text-3xl sm:text-[2.35rem] font-normal text-[#174C3C] leading-none">
                  Notice
                </h2>
                <a
                  href="https://bauet.ac.bd/category/notice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-xs font-semibold text-[#26332D] hover:text-[#174C3C] transition-colors"
                >
                  <span>See All</span>
                  <span className="w-8 h-8 rounded-full bg-[#174C3C] text-[#F5F7F3] flex items-center justify-center transition-colors group-hover:bg-[#C5A052] group-hover:text-[#0F3529]">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </div>

              {/* Pill Filter Tabs */}
              <div
                className="flex flex-wrap items-center gap-2.5 mb-6"
                role="tablist"
                aria-label="Filter university notices"
              >
                {(['Latest', 'Admission', 'Exam', 'Tender'] as const).map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(tab)}
                      className={`px-5 py-2 rounded-full text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-[#174C3C] text-[#F5F7F3] border-[#174C3C] shadow-sm'
                          : 'bg-white text-[#26332D] border-[#174C3C]/12 hover:border-[#174C3C]/40 hover:text-[#174C3C]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Scrollable Clean Hairline-Divided Notice Feed */}
              <div className="max-h-[430px] overflow-y-auto pr-3 divide-y divide-[#174C3C]/12">
                {filteredNotices.map((notice) => {
                  const { day, month } = splitDate(notice.date);
                  return (
                    <a
                      key={notice.id}
                      href={notice.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-5 py-4 first:pt-2 hover:bg-white/60 px-2 -mx-2 rounded transition-colors"
                    >
                      <div className="w-11 shrink-0 tabular-nums">
                        <div className="font-serif text-lg font-semibold text-[#174C3C] leading-none">
                          {day}
                        </div>
                        <div className="text-[11px] font-medium text-[#55645D] mt-1">
                          {month}
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[13.5px] sm:text-sm font-medium text-[#26332D] group-hover:text-[#174C3C] leading-relaxed transition-colors">
                          {notice.title}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 mt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#55645D]">
                          {notice.important && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A052]" />
                          )}
                          {notice.category}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
