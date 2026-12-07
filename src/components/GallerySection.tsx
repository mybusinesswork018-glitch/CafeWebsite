import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_PLATES, GalleryPlate } from '../data/cafeData';

const GALLERY_FILTERS = [
  'All',
  'Food & Drinks',
  'Cafe Interior & Brand',
  'Celebrations & Decor',
] as const;

type GalleryFilter = (typeof GALLERY_FILTERS)[number];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePlates = useMemo(() => {
    if (filter === 'All') return GALLERY_PLATES;
    return GALLERY_PLATES.filter((plate) => plate.category === filter);
  }, [filter]);

  const activePlate: GalleryPlate | null =
    lightboxIndex !== null && visiblePlates[lightboxIndex] ? visiblePlates[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePlates.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePlates.length) % visiblePlates.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePlates.length]);

  const handleFilterChange = (next: GalleryFilter) => {
    setFilter(next);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gold-divider mb-16" />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
              07. Complete Photo Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Atmosphere, Food &amp; Celebrations
            </h2>
            <p className="text-sm sm:text-base text-[#B6ADA0]">
              Explore every photograph from Black Bird&apos;s Cafe—tap any photo to open the
              full-resolution gallery viewer.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-sm bg-[#131316] border border-[#C8A45D]/18 self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleFilterChange(tab)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D95D24] text-[#F5EFE6]'
                      : 'text-[#B6ADA0] hover:text-[#F5EFE6] hover:bg-white/[0.04]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Bento Grid of All 21 Photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 auto-rows-[250px] sm:auto-rows-[270px]">
          {visiblePlates.map((plate, idx) => (
            <motion.button
              key={plate.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: Math.min((idx % 6) * 0.04, 0.2) }}
              className={`group relative rounded-sm overflow-hidden card-surface card-surface-hover text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24] ${
                filter === 'All' && plate.spanClass ? plate.spanClass : ''
              }`}
            >
              <img
                src={plate.photoSrc}
                alt={plate.title}
                className={`w-full h-full object-cover ${
                  plate.objectPosition || 'object-center'
                } transition-transform duration-500 group-hover:scale-105`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/92 via-[#0B0B0C]/20 to-transparent" />

              <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-sm bg-[#0B0B0C]/75 border border-[#C8A45D]/25 flex items-center justify-center text-[#F5EFE6] opacity-75 group-hover:opacity-100 group-hover:border-[#D95D24] transition-all">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                  {plate.category}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F5EFE6] mt-0.5">
                  {plate.title}
                </h3>
                <p className="text-xs text-[#B6ADA0] mt-1 line-clamp-2">{plate.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePlate && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePlate.title}
          className="fixed inset-0 z-50 bg-[#0B0B0C]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-sm card-surface overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#C8A45D]/15">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                  {activePlate.category}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6]">
                  {activePlate.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-sm border border-[#C8A45D]/25 flex items-center justify-center text-[#F5EFE6] hover:border-[#D95D24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-[58vh] sm:h-[66vh] bg-[#0B0B0C] flex items-center justify-center p-2">
              <img
                src={activePlate.photoSrc}
                alt={activePlate.title}
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />

              {visiblePlates.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePlates.length) % visiblePlates.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#0B0B0C]/85 border border-[#C8A45D]/25 flex items-center justify-center text-[#F5EFE6] hover:border-[#D95D24] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePlates.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#0B0B0C]/85 border border-[#C8A45D]/25 flex items-center justify-center text-[#F5EFE6] hover:border-[#D95D24] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 border-t border-white/[0.06] flex items-center justify-between gap-4 text-xs text-[#B6ADA0]">
              <span>{activePlate.caption}</span>
              <span className="tabular-nums shrink-0">
                {lightboxIndex + 1} / {visiblePlates.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
