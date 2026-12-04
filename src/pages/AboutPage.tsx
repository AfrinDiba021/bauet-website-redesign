import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Play, ShieldCheck, X } from 'lucide-react';
import {
  CHANCELLOR_INFO,
  HISTORY_MILESTONES,
  RECOGNITION_STANDARDS,
  VC_ABOUT_MESSAGE,
  VISION_MISSION_OBJECTIVES,
} from '../data/aboutData';
import { Reveal, SectionEyebrow } from '../components/RevealSection';

interface AboutPageProps {
  onNavigateHome: () => void;
}

export function AboutPage({ onNavigateHome }: AboutPageProps) {
  const [chancellorExpanded, setChancellorExpanded] = useState(false);
  const [vcExpanded, setVcExpanded] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="bg-[#F5F7F3] text-[#26332D]">
      {/* Breadcrumb Strip */}
      <div className="bg-[#E5EDE7]/55 border-b border-[#174C3C]/12">
        <div className="editorial-container py-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-[#55645D]">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 font-semibold text-[#174C3C] hover:text-[#193B55] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span className="text-[#174C3C]/30">/</span>
            <span className="font-medium text-[#26332D]">About the University</span>
          </div>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-[#55645D]">
            Qadirabad Cantonment · Est. 2015
          </span>
        </div>
      </div>

      {/* 1. UNIVERSITY OVERVIEW */}
      <section className="py-16 sm:py-24 border-b border-[#174C3C]/10">
        <div className="editorial-container">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <SectionEyebrow text="About the University" />
                <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.1] text-[#174C3C]">
                  Engineering Excellence Grounded in Discipline &amp; Purpose
                </h1>
                <p className="mt-6 text-base text-[#26332D]/90 leading-relaxed">
                  Bangladesh Army University of Engineering &amp; Technology (BAUET) is a
                  premier higher-education institution established under the sponsorship of the
                  Bangladesh Army at Qadirabad Cantonment, Dayarampur, Natore-6431.
                </p>
                <p className="mt-4 text-sm sm:text-[15px] text-[#55645D] leading-relaxed">
                  Operating on its own permanent campus with smart classrooms, modern
                  engineering laboratories, broadband Wi-Fi, and 100% residential facilities,
                  BAUET nurtures technologically capable graduates guided by integrity,
                  punctuality, and national responsibility.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden border border-[#174C3C]/15 bg-[#174C3C]">
                  <img
                    src="/images/bauet/campus-arch.jpg"
                    alt="BAUET Permanent Campus at Qadirabad Cantonment, Natore"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. HISTORY & ESTABLISHMENT */}
      <section className="bg-[#E5EDE7]/40 py-16 sm:py-24 border-b border-[#174C3C]/10">
        <div className="editorial-container">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <SectionEyebrow text="History & Establishment" />
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26332D] leading-tight">
                  From Inception in 2014 to a Permanent Campus
                </h2>
                <p className="mt-4 text-sm text-[#55645D] leading-relaxed">
                  Established under the Private Universities Act 2010 and initially set up by
                  the Engineer Centre &amp; School of Military Engineering (ECSME), BAUET
                  embarked on its mission to deliver quality technical education in northern
                  Bangladesh.
                </p>
                <div className="mt-7 overflow-hidden border border-[#174C3C]/15 bg-[#174C3C]">
                  <img
                    src="/images/bauet/inauguration.jpg"
                    alt="Inauguration Ceremony of BAUET at Qadirabad Cantonment"
                    className="w-full aspect-[16/10] object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <ol className="divide-y divide-[#174C3C]/12 border-t border-b border-[#174C3C]/12">
                  {HISTORY_MILESTONES.map((item) => (
                    <li
                      key={item.date}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <span className="sm:col-span-3 text-xs font-bold uppercase tracking-[0.16em] text-[#C5A052] tabular-nums">
                        {item.date}
                      </span>
                      <div className="sm:col-span-9">
                        <h3 className="font-serif text-lg font-semibold text-[#174C3C]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[13.5px] text-[#55645D] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. VISION, MISSION & OBJECTIVES */}
      <section className="py-16 sm:py-24 border-b border-[#174C3C]/10">
        <div className="editorial-container">
          <Reveal>
            <SectionEyebrow text="Institutional Philosophy" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26332D] mb-10">
              Vision, Mission &amp; Core Objectives
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-5 bg-[#174C3C] text-[#F5F7F3] p-8 border-t-4 border-t-[#C5A052]">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9BA76]">
                  Vision
                </span>
                <p className="mt-4 font-editorial italic text-lg leading-relaxed text-[#F5F7F3]">
                  “{VISION_MISSION_OBJECTIVES.vision}”
                </p>

                <div className="mt-8 pt-6 border-t border-[#F5F7F3]/15">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D9BA76]">
                    Core Values &amp; Objectives
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {VISION_MISSION_OBJECTIVES.objectives.map((obj) => (
                      <span
                        key={obj}
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0F3529] border border-[#C5A052]/35 text-xs text-[#E5EDE7]"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#C5A052]" />
                        {obj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#174C3C] mb-4">
                  Mission Pillars
                </span>
                <ul className="divide-y divide-[#174C3C]/12 border-t border-b border-[#174C3C]/12">
                  {VISION_MISSION_OBJECTIVES.missions.map((m, idx) => (
                    <li key={idx} className="py-4 flex items-start gap-4">
                      <span className="font-serif text-xl font-semibold text-[#C5A052] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-sm text-[#26332D] leading-relaxed">{m}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. RECOGNITION & ACADEMIC STANDARDS */}
      <section className="bg-[#E5EDE7]/40 py-16 sm:py-24 border-b border-[#174C3C]/10">
        <div className="editorial-container">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <SectionEyebrow text="Recognition & Academic Standards" />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#26332D]">
                Regulatory Standing &amp; Quality Assurance
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {RECOGNITION_STANDARDS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#174C3C]/12 border-t-2 border-t-[#C5A052] p-6"
                >
                  <ShieldCheck className="w-5 h-5 text-[#174C3C] mb-3" />
                  <h3 className="font-serif text-lg font-semibold text-[#174C3C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] text-[#55645D] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. MESSAGE FROM THE CHANCELLOR */}
      <section className="py-16 sm:py-24 border-b border-[#174C3C]/10">
        <div className="editorial-container">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4">
                <div className="bg-[#193B55] text-[#F5F7F3] p-8 border-b-4 border-b-[#C5A052] text-center">
                  <img
                    src="/images/bauet/logo.png"
                    alt="Official Chancellor Placeholder Crest"
                    className="w-24 h-24 object-contain mx-auto bg-[#F5F7F3]/95 p-2 mb-4"
                  />
                  <span className="inline-block px-2.5 py-0.5 border border-[#C5A052]/50 text-[10px] uppercase tracking-[0.18em] text-[#D9BA76] mb-2">
                    Official Portrait Placeholder
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#F5F7F3]">
                    {CHANCELLOR_INFO.name}
                  </h3>
                  <p className="text-xs text-[#E5EDE7]/80 mt-1">
                    {CHANCELLOR_INFO.designation}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8">
                <SectionEyebrow text="Message from the Chancellor" />
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#26332D]">
                  {CHANCELLOR_INFO.name}
                </h2>
                <p className="mt-4 font-editorial italic text-base sm:text-lg text-[#174C3C] leading-relaxed">
                  “{CHANCELLOR_INFO.excerpt}”
                </p>
                {chancellorExpanded && (
                  <p className="mt-4 text-sm text-[#55645D] leading-relaxed">
                    {CHANCELLOR_INFO.extended}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setChancellorExpanded(!chancellorExpanded)}
                  className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[#174C3C] pb-0.5 border-b border-[#C5A052] hover:text-[#193B55]"
                >
                  {chancellorExpanded ? 'Show Less' : 'Read More'}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. MESSAGE FROM THE VICE CHANCELLOR */}
      <section className="bg-[#E5EDE7]/40 py-16 sm:py-24 border-b border-[#174C3C]/10">
        <div className="editorial-container">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8 order-2 lg:order-1">
                <SectionEyebrow text="Message from the Vice Chancellor" />
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#26332D]">
                  {VC_ABOUT_MESSAGE.name}
                </h2>
                <p className="text-xs font-medium text-[#55645D] mt-1">
                  {VC_ABOUT_MESSAGE.designation}
                </p>
                <p className="mt-5 font-editorial italic text-base sm:text-lg text-[#174C3C] leading-relaxed">
                  “{VC_ABOUT_MESSAGE.excerpt}”
                </p>
                {vcExpanded && (
                  <p className="mt-4 text-sm text-[#55645D] leading-relaxed">
                    {VC_ABOUT_MESSAGE.extended}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setVcExpanded(!vcExpanded)}
                  className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[#174C3C] pb-0.5 border-b border-[#C5A052] hover:text-[#193B55]"
                >
                  {vcExpanded ? 'Show Less' : 'Read More'}
                </button>
              </div>

              <div className="lg:col-span-4 order-1 lg:order-2">
                <div className="bg-[#E5EDE7] border border-[#174C3C]/15 pt-6 px-6 pb-0">
                  <img
                    src={VC_ABOUT_MESSAGE.portrait}
                    alt={VC_ABOUT_MESSAGE.name}
                    className="w-full max-h-[320px] object-contain object-bottom mx-auto mix-blend-multiply"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CAMPUS OVERVIEW (VIDEO HIGHLIGHT) */}
      <section className="bg-[#202522] text-[#F5F7F3] py-16 sm:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <SectionEyebrow text="Campus Overview" light />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5F7F3]">
                Life &amp; Infrastructure at Qadirabad Cantonment
              </h2>
              <p className="mt-3 text-sm text-[#E5EDE7]/85 leading-relaxed">
                Explore BAUET’s serene permanent campus, academic buildings, central pond,
                residential halls, and student life in our official campus film.
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-video bg-[#0F3529] border border-[#C5A052]/35 shadow-2xl">
              <img
                src="/images/bauet/campus-hero.jpg"
                alt="BAUET Permanent Campus Overview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0F3529]/35 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Play BAUET campus overview video"
                  className="group flex flex-col items-center gap-3"
                >
                  <span className="w-20 h-20 rounded-full bg-[#F5F7F3]/90 border-2 border-[#C5A052] flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-105">
                    <Play className="w-8 h-8 text-[#174C3C] fill-[#174C3C] ml-1" />
                  </span>
                  <span className="px-3.5 py-1 bg-[#0F3529]/80 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76]">
                    Play Campus Overview Film
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Campus Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="bg-[#0F3529] border border-[#C5A052]/50 w-full max-w-4xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F5F7F3]/15">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9BA76]">
                BAUET Official Campus Overview
              </span>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="p-1 text-[#F5F7F3]/80 hover:text-[#D9BA76]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/o7rYSG6H_do?autoplay=1"
                title="BAUET Campus Overview Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
