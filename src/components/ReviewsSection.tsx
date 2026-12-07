import React from 'react';
import { motion } from 'motion/react';
import { Star, ExternalLink, CheckCircle2 } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gold-divider mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="rounded-sm card-surface p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Verified Google Rating Metric */}
            <div className="lg:col-span-5 space-y-5 lg:border-r lg:border-[#C8A45D]/15 lg:pr-10">
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
                06. Guest Rating &amp; Trust
              </p>

              <div className="flex items-baseline gap-3">
                <span className="font-serif text-6xl sm:text-7xl font-semibold text-[#F5EFE6] tabular-nums leading-none">
                  {CAFE_INFO.googleRating}
                </span>
                <span className="text-lg text-[#B6ADA0] tabular-nums">/ 5.0</span>
              </div>

              <div
                className="flex items-center gap-1.5"
                aria-label={`Rated ${CAFE_INFO.googleRating} out of 5 stars`}
              >
                {[1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-5 h-5 fill-[#D95D24] text-[#D95D24]"
                    aria-hidden="true"
                  />
                ))}
                <div className="relative w-5 h-5">
                  <Star className="w-5 h-5 text-[#C8A45D]/35" aria-hidden="true" />
                  <div className="absolute inset-0 overflow-hidden w-[45%]">
                    <Star className="w-5 h-5 fill-[#D95D24] text-[#D95D24]" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#B6ADA0] leading-relaxed">
                Verified Google Business Profile rating across{' '}
                <strong className="text-[#F5EFE6] font-semibold tabular-nums">
                  {CAFE_INFO.googleReviewCount} guest reviews
                </strong>{' '}
                in Naroda, Ahmedabad.
              </p>
            </div>

            {/* Verified Profile Highlights & Direct Google Link */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE6]">
                  Consistently Rated Across Naroda&apos;s Dining Community
                </h2>
                <p className="text-sm sm:text-base text-[#B6ADA0] leading-relaxed">
                  Guests visit Black Bird&apos;s Cafe for Dine-in meals, quick Takeaway, and evening
                  celebrations—backed by hundreds of verified ratings on Google Maps.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="rounded-sm bg-[#0D0D10] border border-white/[0.08] p-4 space-y-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A45D]" />
                  <p className="text-sm font-medium text-[#F5EFE6]">479 Google Reviews</p>
                  <p className="text-xs text-[#B6ADA0]">Verified Google Business Profile</p>
                </div>

                <div className="rounded-sm bg-[#0D0D10] border border-white/[0.08] p-4 space-y-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A45D]" />
                  <p className="text-sm font-medium text-[#F5EFE6] tabular-nums">
                    {CAFE_INFO.priceRange}
                  </p>
                  <p className="text-xs text-[#B6ADA0]">Reported guest spend range</p>
                </div>

                <div className="rounded-sm bg-[#0D0D10] border border-white/[0.08] p-4 space-y-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A45D]" />
                  <p className="text-sm font-medium text-[#F5EFE6]">Dine-in &amp; Takeaway</p>
                  <p className="text-xs text-[#B6ADA0]">Open daily until 11:00 PM</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F5EFE6] border border-[#C8A45D]/40 hover:border-[#D95D24] hover:bg-white/[0.04] rounded-sm transition-colors whitespace-nowrap"
                >
                  Read Verified Reviews on Google Maps
                  <ExternalLink className="w-4 h-4 text-[#C8A45D]" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
