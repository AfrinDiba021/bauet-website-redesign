import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { FEATURED_NEWS, NOTICES, type NewsItem, type NoticeItem } from '../data/bauetData';
import { Reveal, SectionEyebrow } from './RevealSection';

type NoticeFilter = 'Latest' | 'Admission' | 'Exam' | 'Tender';

const EVENTS_PER_PAGE = 3;
const NOTICES_PER_PAGE = 5;

function splitDate(dateStr: string): { day: string; month: string } {
  const parts = dateStr.trim().split(/\s+/);
  return {
    day: parts[0] || '',
    month: parts[1] || '',
  };
}

function formatIndex(num: number): string {
  return num < 10 ? `0${num}` : `${num}`;
}

export function NewsNotices() {
  const [eventPage, setEventPage] = useState(0);
  const [noticePage, setNoticePage] = useState(0);
  const [filter, setFilter] = useState<NoticeFilter>('Latest');
  const [activeEvent, setActiveEvent] = useState<NewsItem | null>(null);
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null);

  const totalEventPages = Math.ceil(FEATURED_NEWS.length / EVENTS_PER_PAGE);
  const visibleEvents = FEATURED_NEWS.slice(
    eventPage * EVENTS_PER_PAGE,
    (eventPage + 1) * EVENTS_PER_PAGE
  );

  const filteredNotices: NoticeItem[] =
    filter === 'Latest'
      ? NOTICES
      : NOTICES.filter((n) => {
          if (filter === 'Exam') return n.category === 'Examination';
          if (filter === 'Tender') return n.category === 'Tender' || n.category === 'Career';
          return n.category === filter;
        });

  const totalNoticePages = Math.max(1, Math.ceil(filteredNotices.length / NOTICES_PER_PAGE));
  const safeNoticePage = Math.min(noticePage, totalNoticePages - 1);
  const visibleNotices = filteredNotices.slice(
    safeNoticePage * NOTICES_PER_PAGE,
    (safeNoticePage + 1) * NOTICES_PER_PAGE
  );

  const handleFilterChange = (tab: NoticeFilter) => {
    setFilter(tab);
    setNoticePage(0);
  };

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
          {/* Left 7 cols: Events with Left/Right Arrow Pagination */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center justify-between gap-4 mb-7">
                <h2 className="font-serif text-3xl sm:text-[2.35rem] font-normal text-[#174C3C] leading-none">
                  Events
                </h2>

                {/* Left & Right Arrow Controls (replacing All Events CTA) */}
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-medium text-[#55645D] tabular-nums mr-1">
                    {eventPage + 1} / {totalEventPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEventPage((p) => Math.max(0, p - 1))}
                    disabled={eventPage === 0}
                    aria-label="Previous events"
                    className="w-9 h-9 rounded-full border border-[#174C3C]/25 bg-white text-[#174C3C] flex items-center justify-center transition-colors hover:bg-[#174C3C] hover:text-[#F5F7F3] hover:border-[#174C3C] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#174C3C]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEventPage((p) => Math.min(totalEventPages - 1, p + 1))}
                    disabled={eventPage >= totalEventPages - 1}
                    aria-label="Next events"
                    className="w-9 h-9 rounded-full border border-[#174C3C]/25 bg-white text-[#174C3C] flex items-center justify-center transition-colors hover:bg-[#174C3C] hover:text-[#F5F7F3] hover:border-[#174C3C] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#174C3C]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>

            <div className="space-y-4">
              {visibleEvents.map((eventItem, idx) => {
                const globalIndex = eventPage * EVENTS_PER_PAGE + idx + 1;
                return (
                  <button
                    key={eventItem.id}
                    type="button"
                    onClick={() => setActiveEvent(eventItem)}
                    className="group w-full text-left flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 bg-white border border-[#174C3C]/10 rounded-lg p-5 sm:p-7 transition-all duration-300 hover:border-[#C5A052]/65 hover:shadow-[0_16px_38px_-22px_rgba(15,53,41,0.28)] focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
                  >
                    {/* Hollow Outlined Number */}
                    <div
                      className="font-serif text-5xl sm:text-[3.35rem] font-semibold leading-none tabular-nums select-none shrink-0 sm:w-16"
                      style={{
                        color: 'transparent',
                        WebkitTextStroke: '1.25px rgba(23, 76, 60, 0.36)',
                      }}
                    >
                      {formatIndex(globalIndex)}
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
                          {eventItem.location}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 cols: Notice with Pill Tabs & Left/Right Arrow Pagination */}
          <Reveal delayMs={90} className="lg:col-span-5">
            <div>
              {/* Header: Notice + Arrow Controls */}
              <div className="flex items-center justify-between gap-4 mb-7">
                <h2 className="font-serif text-3xl sm:text-[2.35rem] font-normal text-[#174C3C] leading-none">
                  Notice
                </h2>

                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-medium text-[#55645D] tabular-nums mr-1">
                    {safeNoticePage + 1} / {totalNoticePages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNoticePage((p) => Math.max(0, p - 1))}
                    disabled={safeNoticePage === 0}
                    aria-label="Previous notices"
                    className="w-9 h-9 rounded-full border border-[#174C3C]/25 bg-white text-[#174C3C] flex items-center justify-center transition-colors hover:bg-[#174C3C] hover:text-[#F5F7F3] hover:border-[#174C3C] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#174C3C]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNoticePage((p) => Math.min(totalNoticePages - 1, p + 1))
                    }
                    disabled={safeNoticePage >= totalNoticePages - 1}
                    aria-label="Next notices"
                    className="w-9 h-9 rounded-full border border-[#174C3C]/25 bg-white text-[#174C3C] flex items-center justify-center transition-colors hover:bg-[#174C3C] hover:text-[#F5F7F3] hover:border-[#174C3C] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#174C3C]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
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
                      onClick={() => handleFilterChange(tab)}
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

              {/* Clean Hairline-Divided Notice List (In-Page Click Preview) */}
              <div className="divide-y divide-[#174C3C]/12">
                {visibleNotices.map((notice) => {
                  const { day, month } = splitDate(notice.date);
                  return (
                    <button
                      key={notice.id}
                      type="button"
                      onClick={() => setActiveNotice(notice)}
                      className="group w-full text-left flex items-start gap-5 py-4 first:pt-2 hover:bg-white/70 px-2 -mx-2 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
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
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* On-Page Event Detail Modal (No Navigation Away) */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="bg-[#F5F7F3] max-w-xl w-full max-h-[88vh] overflow-y-auto border border-[#174C3C]/20 border-t-4 border-t-[#C5A052] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 overflow-hidden bg-[#174C3C]">
              <img
                src={activeEvent.image}
                alt={activeEvent.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F3529]/85 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                aria-label="Close event details"
                className="absolute top-4 right-4 p-2 bg-[#0F3529]/80 text-[#F5F7F3] hover:bg-[#C5A052] hover:text-[#0F3529] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D9BA76]">
                  {activeEvent.category} · {activeEvent.date}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#174C3C] leading-snug">
                {activeEvent.title}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#55645D]">
                <MapPin className="w-3.5 h-3.5 text-[#C5A052]" />
                {activeEvent.location}
              </p>
              <p className="mt-4 text-sm text-[#26332D] leading-relaxed">
                {activeEvent.excerpt}
              </p>
              <div className="mt-7 pt-4 border-t border-[#174C3C]/12 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveEvent(null)}
                  className="px-5 py-2 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* On-Page Notice Detail Modal (No Navigation Away) */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="bg-[#F5F7F3] max-w-lg w-full border border-[#174C3C]/20 border-t-4 border-t-[#C5A052] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#174C3C]/12 pb-4">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#C5A052]">
                  {activeNotice.category} · {activeNotice.date}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#174C3C] mt-1 leading-snug">
                  {activeNotice.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                aria-label="Close notice details"
                className="p-1.5 text-[#55645D] hover:text-[#174C3C] shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-5 text-sm text-[#26332D] leading-relaxed">
              {activeNotice.summary}
            </p>

            <div className="mt-7 pt-4 border-t border-[#174C3C]/12 flex items-center justify-between text-xs text-[#55645D]">
              <span>Issued by BAUET Administration</span>
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="px-5 py-2 bg-[#174C3C] text-[#F5F7F3] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
