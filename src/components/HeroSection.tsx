import { useState } from 'react';
import { ArrowRight, Calendar, Maximize2, Play, X } from 'lucide-react';
import { ADMISSION_WINTER_2026 } from '../data/bauetData';

export function HeroSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <section
      id="top"
      aria-label="BAUET Hero Introduction"
      className="bg-[#174C3C] p-2.5 sm:p-4 lg:p-5"
    >
      {/* Inner Framed Architectural Stage */}
      <div className="relative rounded-2xl overflow-hidden min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] bg-[#0F3529] flex flex-col justify-between">
        {/* Authentic BAUET Campus Panoramic Photograph */}
        <img
          src="/images/bauet/campus-hero.jpg"
          alt="Bangladesh Army University of Engineering & Technology (BAUET) Permanent Campus at Qadirabad Cantonment"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle Atmospheric Vignette preserving bright campus architecture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(15, 53, 41, 0.58) 0%, rgba(15, 53, 41, 0.14) 48%, rgba(15, 53, 41, 0.22) 100%)',
          }}
        />

        {/* TOP ROW: Top-Left Notched Ivory Admission Tab */}
        <div className="relative z-10 flex items-start justify-between">
          {ADMISSION_WINTER_2026.isOpen ? (
            <div className="relative bg-[#F5F7F3] text-[#26332D] pr-5 pl-4 py-3 sm:px-6 sm:py-3.5 rounded-br-2xl shadow-sm">
              {/* Concave corner fillet right of the top-left tab */}
              <span
                className="hidden sm:block absolute top-0 -right-4 w-4 h-4 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 100% 100%, transparent 16px, #F5F7F3 16.5px)',
                }}
                aria-hidden="true"
              />
              {/* Concave corner fillet below the top-left tab */}
              <span
                className="hidden sm:block absolute -bottom-4 left-0 w-4 h-4 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 100% 100%, transparent 16px, #F5F7F3 16.5px)',
                }}
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A052] animate-pulse" />
                  <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#174C3C]">
                    Admission Open — {ADMISSION_WINTER_2026.semester}
                  </span>
                </div>
                <span className="hidden md:inline text-[#174C3C]/25">|</span>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#55645D] tabular-nums">
                  <Calendar className="w-3 h-3 text-[#C5A052]" />
                  Apply by {ADMISSION_WINTER_2026.lastDateApplication}
                </span>
                <a
                  href={ADMISSION_WINTER_2026.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#193B55] hover:text-[#174C3C] underline underline-offset-4 decoration-[#C5A052]"
                >
                  Apply Online <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ) : (
            <div />
          )}

          {/* Subtle Top-Right Institutional Stamp */}
          <div className="hidden lg:flex items-center gap-2 m-5 px-3.5 py-1.5 bg-[#0F3529]/75 backdrop-blur-sm border border-[#F5F7F3]/20 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#F5F7F3]">
            <span className="w-1.5 h-1.5 bg-[#C5A052]" />
            Qadirabad Cantonment · Est. 2015
          </div>
        </div>

        {/* CENTER: Frosted Campus Film Play Trigger */}
        <div className="relative z-10 flex items-center justify-center my-8 sm:my-0">
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            aria-label="Play official BAUET campus film"
            className="group flex flex-col items-center gap-2.5 focus:outline-none"
          >
            <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F5F7F3]/85 backdrop-blur-sm border-2 border-[#C5A052]/80 flex items-center justify-center shadow-[0_14px_40px_rgba(15,53,41,0.38)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F5F7F3]">
              <Play className="w-6 h-6 sm:w-7 sm:h-7 text-[#174C3C] fill-[#174C3C] ml-1" />
            </span>
            <span className="px-3 py-1 bg-[#0F3529]/75 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F7F3] opacity-90 group-hover:text-[#D9BA76] transition-colors">
              Campus Film
            </span>
          </button>
        </div>

        {/* BOTTOM ROW: Bottom-Left Notched Headline Block + Bottom-Right Controls */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          {/* Bottom-Left Architectural Cutout Block (seamless #174C3C with outer frame) */}
          <div className="relative bg-[#174C3C] text-[#F5F7F3] pt-6 pr-6 pb-5 pl-5 sm:pt-8 sm:pr-10 sm:pb-7 sm:pl-8 md:rounded-tr-3xl max-w-full md:max-w-[660px] lg:max-w-[760px]">
            {/* Inverse concave curve above top-left of block */}
            <span
              className="hidden md:block absolute -top-5 left-0 w-5 h-5 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 100% 0%, transparent 20px, #174C3C 20.5px)',
              }}
              aria-hidden="true"
            />
            {/* Inverse concave curve to the right of bottom-left block */}
            <span
              className="hidden md:block absolute bottom-0 -right-5 w-5 h-5 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 100% 0%, transparent 20px, #174C3C 20.5px)',
              }}
              aria-hidden="true"
            />

            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[1.5px] w-7 bg-[#C5A052]" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76]">
                Bangladesh Army University of Engineering &amp; Technology
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.15rem] font-semibold uppercase leading-[1.06] tracking-tight text-[#F5F7F3]">
              Knowledge Today.
              <span className="block text-[#D9BA76] font-normal italic normal-case mt-1">
                Innovation for Tomorrow.
              </span>
            </h1>

            <p className="mt-3.5 text-xs sm:text-sm text-[#E5EDE7]/90 leading-relaxed max-w-xl">
              Building a future through engineering excellence, academic discovery, and
              technological innovation.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#admissions-programs"
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 sm:px-6 sm:py-3 bg-[#C5A052] text-[#0F3529] text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#D9BA76] transition-colors"
              >
                <span>Explore Academic Programs</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#about-bauet"
                className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 border border-[#F5F7F3]/40 text-[#F5F7F3] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#C5A052] hover:bg-[#F5F7F3]/10 transition-colors"
              >
                <span>Discover BAUET</span>
              </a>
            </div>
          </div>

          {/* Bottom-Right Minimal Visual Controls */}
          <div className="hidden md:flex flex-col items-end gap-3 p-6">
            <button
              type="button"
              onClick={() => setPhotoOpen(true)}
              aria-label="View full campus panorama"
              title="Expand Campus Panorama"
              className="w-11 h-11 rounded-full bg-[#F5F7F3]/90 text-[#174C3C] flex items-center justify-center shadow-lg hover:bg-[#C5A052] hover:text-[#0F3529] transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label="Open BAUET campus video"
              title="Watch Campus Video"
              className="w-11 h-11 rounded-full bg-[#0F3529]/80 border border-[#F5F7F3]/30 text-[#F5F7F3] flex items-center justify-center shadow-lg hover:border-[#C5A052] hover:text-[#D9BA76] transition-colors"
            >
              <Play className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Official BAUET Campus Video Modal */}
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
                BAUET Official Campus Gallery Film
              </span>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video modal"
                className="p-1 text-[#F5F7F3]/80 hover:text-[#D9BA76]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/o7rYSG6H_do?autoplay=1"
                title="BAUET Campus Video Gallery"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* Full Campus Panorama Lightbox */}
      {photoOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPhotoOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full bg-[#0F3529] border border-[#C5A052]/50 p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPhotoOpen(false)}
              aria-label="Close panorama view"
              className="absolute top-4 right-4 z-10 p-2 bg-[#0F3529]/85 text-[#F5F7F3] hover:text-[#D9BA76]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src="/images/bauet/campus-hero.jpg"
              alt="BAUET Permanent Campus Panorama at Qadirabad Cantonment"
              className="w-full max-h-[82vh] object-contain"
            />
            <div className="px-4 py-2.5 text-xs text-[#E5EDE7]/85 flex justify-between items-center">
              <span>BAUET Academic Complex &amp; Central Pond — Qadirabad Cantonment, Natore</span>
              <span className="text-[#D9BA76]">Official Campus Photography</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
