import React from 'react';
import { ArrowRight, MapPin, Phone, Star, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { BrandMark } from './BrandMark';
import { CAFE_INFO } from '../data/cafeData';

interface HeroSectionProps {
  heroPhotoSrc?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ heroPhotoSrc }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden"
    >
      {/* Subtle architectural spotlight vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_50%_at_50%_20%,rgba(217,93,36,0.14),transparent_70%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#C8A45D] font-medium">
              <span>{CAFE_INFO.businessType}</span>
              <span aria-hidden="true" className="text-[#D95D24]">
                ·
              </span>
              <span>{CAFE_INFO.shortLocation}</span>
            </div>

            <h1 className="font-serif text-[clamp(2.6rem,5.4vw,4.85rem)] leading-[1.04] font-semibold tracking-tight text-[#F5EFE6]">
              Signature Dining &amp; Crafted Evenings at{' '}
              <span className="italic font-medium text-[#D95D24]">Black Bird&apos;s Cafe</span>
            </h1>

            <p className="text-base sm:text-lg text-[#B6ADA0] leading-relaxed max-w-2xl">
              Located at Pearl Villa and Plaza near Shalby Hospital in Naroda, Ahmedabad. Savor
              oven-fresh pizzas, gourmet burgers, thick shakes, artisan coffee, and warm table
              hospitality for Dine-in, Takeaway, and private celebrations.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-all duration-200 shadow-[0_12px_32px_-8px_rgba(217,93,36,0.5)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
              >
                Explore Menu
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F5EFE6] border border-[#C8A45D]/40 hover:border-[#D95D24] hover:bg-white/[0.04] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24]"
              >
                Contact Us
              </a>
            </div>
          </motion.div>

          {/* Right Signature Visual Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4.6] max-w-md mx-auto lg:max-w-none rounded-sm overflow-hidden card-surface p-4 sm:p-5">
              <div className="relative w-full h-full rounded-sm overflow-hidden border border-[#C8A45D]/20 bg-[#0D0D10] flex flex-col justify-between">
                {heroPhotoSrc ? (
                  <>
                    <img
                      src={heroPhotoSrc}
                      alt="Black Bird's Cafe signature dining presentation"
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      fetchPriority="high"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/30 to-transparent" />
                  </>
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(217,93,36,0.18),rgba(11,11,12,0.98)_72%)]"
                  />
                )}

                {/* Delicate architectural corner frame */}
                <div className="relative z-10 flex items-center justify-between px-5 pt-5 text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                  <span>Est. Naroda</span>
                  <span className="tabular-nums">10 AM – 11 PM</span>
                </div>

                {!heroPhotoSrc && (
                  <div className="relative z-10 flex flex-col items-center justify-center px-6 py-8 text-center">
                    <div className="p-5 rounded-full border border-[#C8A45D]/25 bg-[#0B0B0C]/80 shadow-[0_0_60px_rgba(217,93,36,0.2)] mb-6">
                      <BrandMark size="lg" showWordmark={false} />
                    </div>
                    <p className="font-serif text-2xl sm:text-3xl text-[#F5EFE6] tracking-wide">
                      Black Bird&apos;s Cafe
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#C8A45D]">
                      Cafe · Restaurant · Celebrations
                    </p>
                  </div>
                )}

                <div className="relative z-10 px-5 pb-5 pt-4 border-t border-[#C8A45D]/15 bg-[#0B0B0C]/75 backdrop-blur-sm flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#B6ADA0] truncate">
                      325, Pearl Villa &amp; Plaza, Near Shalby Hospital
                    </p>
                    <p className="text-sm font-medium text-[#F5EFE6] mt-0.5 tabular-nums">
                      {CAFE_INFO.priceRange}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="inline-flex items-center gap-1 text-[#C8A45D] font-semibold text-sm tabular-nums">
                      <Star className="w-4 h-4 fill-[#C8A45D] text-[#C8A45D]" />
                      <span>{CAFE_INFO.googleRating}</span>
                    </div>
                    <p className="text-[11px] text-[#B6ADA0] tabular-nums">
                      {CAFE_INFO.googleReviewCount} reviews
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Verified Quick Facts Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-14">
        <div className="gold-divider mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="flex items-start gap-3.5">
            <Star className="w-5 h-5 text-[#D95D24] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#F5EFE6] tabular-nums">
                {CAFE_INFO.googleRating} Stars · {CAFE_INFO.googleReviewCount} Reviews
              </p>
              <p className="text-xs text-[#B6ADA0] mt-0.5">Verified Google Business Rating</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-[#D95D24] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#F5EFE6] tabular-nums">
                {CAFE_INFO.openingTime}
              </p>
              <p className="text-xs text-[#B6ADA0] mt-0.5">{CAFE_INFO.openingDays} · All Week</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-[#D95D24] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#F5EFE6]">Naroda, Ahmedabad</p>
              <p className="text-xs text-[#B6ADA0] mt-0.5">Pearl Villa &amp; Plaza · Near Shalby</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Phone className="w-5 h-5 text-[#D95D24] shrink-0 mt-0.5" />
            <div>
              <a
                href={CAFE_INFO.phoneHref}
                className="text-sm font-semibold text-[#F5EFE6] hover:text-[#D95D24] transition-colors tabular-nums"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#B6ADA0] mt-0.5">Dine-in · Takeaway · Celebrations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
