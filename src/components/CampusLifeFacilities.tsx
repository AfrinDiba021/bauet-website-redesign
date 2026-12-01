import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Reveal } from './RevealSection';

interface GalleryTile {
  id: string;
  label: string;
  caption: string;
  image: string;
}

const GALLERY_SETS: GalleryTile[][] = [
  [
    {
      id: 'classroom',
      label: 'Digital Lab',
      caption: 'Central Library computer workstations, smart classrooms & broadband campus Wi-Fi.',
      image: '/images/bauet/elibrary.jpg',
    },
    {
      id: 'campus',
      label: 'Campus',
      caption: 'Permanent green campus and academic buildings at Qadirabad Cantonment, Natore.',
      image: '/images/bauet/campus-arch.jpg',
    },
    {
      id: 'student-life',
      label: 'Student Life',
      caption: 'Disciplined student assembly, BNCC, and 14 active engineering & cultural clubs.',
      image: '/images/bauet/campus-eng.jpg',
    },
    {
      id: 'library',
      label: 'Library',
      caption: 'BAUET Central Library housing 15,095+ books, ACM journals & UDL e-resources.',
      image: '/images/bauet/library-main.jpg',
    },
  ],
  [
    {
      id: 'halls',
      label: 'Residential Halls',
      caption: '100% residential hall facilities including Bonolata Hall and Boral Hall.',
      image: '/images/bauet/hostel.jpg',
    },
    {
      id: 'cafeteria',
      label: 'Cafeteria',
      caption: 'Hygienic on-campus dining, student commons, stationery point & campus banking.',
      image: '/images/bauet/cafe.jpg',
    },
    {
      id: 'cultural',
      label: 'Cultural Life',
      caption: 'Annual cultural festivals, parliamentary debate, and national collegiate athletics.',
      image: '/images/bauet/cultural.jpg',
    },
    {
      id: 'ieee',
      label: 'IEEE & Clubs',
      caption: 'IEEE BAUET Student Branch, Robotics & Automation Club, and Computer Society.',
      image: '/images/bauet/ieee-day.jpg',
    },
  ],
];

export function CampusLifeFacilities() {
  const [setIndex, setSetIndex] = useState(0);
  const [lightboxTile, setLightboxTile] = useState<GalleryTile | null>(null);

  const currentTiles = GALLERY_SETS[setIndex];
  const allTiles = GALLERY_SETS.flat();

  return (
    <section
      id="campus-life"
      className="relative overflow-hidden bg-[#174C3C] text-[#F5F7F3] py-20 sm:py-28"
    >
      {/* Subtle BAUET Emblem Watermark in Bottom-Right Open Architectural Space */}
      <img
        src="/images/bauet/logo.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute -bottom-12 right-8 w-80 h-80 object-contain opacity-[0.045] grayscale brightness-200"
      />

      <div className="relative z-10 editorial-container">
        {/* Top Row: Left Eyebrow + Right Editorial Headline */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-12 sm:mb-14">
            <div className="lg:col-span-4 pt-1">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9BA76]">
                <span className="w-1.5 h-1.5 bg-[#C5A052]" aria-hidden="true" />
                <span>Campus Life &amp; Facilities</span>
              </div>
              <p className="mt-3 text-xs text-[#E5EDE7]/70 max-w-[240px] leading-relaxed">
                Varsity life at Qadirabad Cantonment, Dayarampur, Natore.
              </p>
            </div>

            <div className="lg:col-span-8">
              <h2 className="font-sans text-2xl sm:text-4xl lg:text-[2.65rem] font-normal uppercase tracking-tight leading-[1.14] text-[#F5F7F3] max-w-3xl">
                Education is not preparation for life; education is life itself
              </h2>
            </div>
          </div>
        </Reveal>

        {/* Staggered 3-Column Checkerboard Varsity Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Upper Row: Cols 2 & 3 on desktop (Col 1 intentionally open) */}
          {currentTiles.slice(0, 2).map((tile, idx) => (
            <Reveal
              key={tile.id}
              delayMs={idx * 60}
              className={idx === 0 ? 'lg:col-start-2' : 'lg:col-start-3'}
            >
              <button
                type="button"
                onClick={() => setLightboxTile(tile)}
                className="group relative block w-full overflow-hidden rounded-xl aspect-[4/4.1] bg-[#0F3529] text-left focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
              >
                <img
                  src={tile.image}
                  alt={tile.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(15, 53, 41, 0.84) 0%, rgba(15, 53, 41, 0.15) 45%, transparent 100%)',
                  }}
                />
                <span className="absolute bottom-4 left-5 text-sm sm:text-base font-medium text-[#F5F7F3] group-hover:text-[#D9BA76] transition-colors">
                  {tile.label}
                </span>
              </button>
            </Reveal>
          ))}

          {/* Lower Row: Cols 1 & 2 on desktop (Col 3 holds subtle gallery switcher) */}
          {currentTiles.slice(2, 4).map((tile, idx) => (
            <Reveal
              key={tile.id}
              delayMs={(idx + 2) * 60}
              className={idx === 0 ? 'lg:col-start-1' : 'lg:col-start-2'}
            >
              <button
                type="button"
                onClick={() => setLightboxTile(tile)}
                className="group relative block w-full overflow-hidden rounded-xl aspect-[4/4.1] bg-[#0F3529] text-left focus:outline-none focus:ring-2 focus:ring-[#C5A052]"
              >
                <img
                  src={tile.image}
                  alt={tile.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(15, 53, 41, 0.84) 0%, rgba(15, 53, 41, 0.15) 45%, transparent 100%)',
                  }}
                />
                <span className="absolute bottom-4 left-5 text-sm sm:text-base font-medium text-[#F5F7F3] group-hover:text-[#D9BA76] transition-colors">
                  {tile.label}
                </span>
              </button>
            </Reveal>
          ))}

          {/* Bottom-Right Open Architectural Space: Subtle Gallery Set Switcher */}
          <div className="sm:col-span-2 lg:col-span-1 lg:col-start-3 flex flex-col justify-end items-start lg:items-end pt-2 lg:pb-2">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E5EDE7]/75 tabular-nums">
                Gallery 0{setIndex + 1} / 0{GALLERY_SETS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSetIndex((prev) => (prev - 1 + GALLERY_SETS.length) % GALLERY_SETS.length)
                }
                aria-label="Previous campus gallery photos"
                className="w-9 h-9 rounded-full border border-[#F5F7F3]/30 text-[#F5F7F3] flex items-center justify-center hover:bg-[#C5A052] hover:border-[#C5A052] hover:text-[#0F3529] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSetIndex((prev) => (prev + 1) % GALLERY_SETS.length)}
                aria-label="Next campus gallery photos"
                className="w-9 h-9 rounded-full border border-[#F5F7F3]/30 text-[#F5F7F3] flex items-center justify-center hover:bg-[#C5A052] hover:border-[#C5A052] hover:text-[#0F3529] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Campus Gallery Lightbox Modal */}
      {lightboxTile && (
        <div
          className="fixed inset-0 z-50 bg-[#0F3529]/88 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxTile(null)}
        >
          <div
            className="bg-[#0F3529] border border-[#C5A052]/45 max-w-3xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F5F7F3]/12">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9BA76]">
                {lightboxTile.label} · BAUET Campus Gallery
              </span>
              <button
                type="button"
                onClick={() => setLightboxTile(null)}
                aria-label="Close gallery lightbox"
                className="p-1 text-[#F5F7F3]/80 hover:text-[#D9BA76]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black/40">
              <img
                src={lightboxTile.image}
                alt={lightboxTile.label}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#E5EDE7]/90">{lightboxTile.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = allTiles.findIndex((t) => t.id === lightboxTile.id);
                    setLightboxTile(allTiles[(idx - 1 + allTiles.length) % allTiles.length]);
                  }}
                  aria-label="Previous photo"
                  className="p-2 border border-[#F5F7F3]/25 text-[#F5F7F3] hover:border-[#C5A052] hover:text-[#D9BA76]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = allTiles.findIndex((t) => t.id === lightboxTile.id);
                    setLightboxTile(allTiles[(idx + 1) % allTiles.length]);
                  }}
                  aria-label="Next photo"
                  className="p-2 border border-[#F5F7F3]/25 text-[#F5F7F3] hover:border-[#C5A052] hover:text-[#D9BA76]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
