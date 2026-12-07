import React from 'react';
import { ArrowRight, MapPin, Phone, Star, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { CAFE_INFO, CAFE_MEDIA } from '../data/cafeData';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroSectionProps {
  heroPhotoSrc?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroPhotoSrc = CAFE_MEDIA.heroLounge,
}) => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden"
    >
      {/* Home Page Background Image: Official Black Bird's Cafe Glass Entrance */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={CAFE_MEDIA.entranceSignboard}
          alt=""
          className="w-full h-full object-cover object-center opacity-40 sm:opacity-45"
          fetchPriority="high"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/92 via-[#0B0B0C]/76 to-[#0B0B0C]/68" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/75 via-transparent to-[#0B0B0C]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_20%,rgba(217,93,36,0.16),transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-[0.16em] uppercase text-[#C8A45D] font-medium">
              <span>{t.hero.businessType}</span>
              <span aria-hidden="true" className="text-[#D95D24]">
                ·
              </span>
              <span>{t.hero.location}</span>
            </div>

            <h1 className="font-serif text-[clamp(1.95rem,4.4vw,4.35rem)] leading-[1.08] font-semibold tracking-tight text-[#F5EFE6]">
              {t.hero.headlinePrefix}{' '}
              <span className="italic font-medium text-[#D95D24]">{t.hero.headlineBrand}</span>
            </h1>

            <p className="text-base sm:text-lg text-[#F5EFE6]/82 leading-relaxed max-w-xl">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-all duration-200 shadow-[0_12px_32px_-8px_rgba(217,93,36,0.5)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D]"
              >
                {t.hero.exploreMenu}
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F5EFE6] bg-[#0B0B0C]/60 backdrop-blur-sm border border-[#C8A45D]/45 hover:border-[#D95D24] hover:bg-white/[0.06] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24]"
              >
                {t.hero.contactUs}
              </a>
            </div>
          </motion.div>

          {/* Right Signature Visual Composition with Gentle Continuous Float */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="animate-float-hero relative rounded-sm overflow-hidden card-surface p-2.5 sm:p-4 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)]">
              <div className="relative w-full rounded-sm overflow-hidden border border-[#C8A45D]/20 bg-[#0D0D10]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={heroPhotoSrc}
                    alt="Black Bird's Cafe interior lounge"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-[#0B0B0C]/15 to-transparent" />

                  <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#F5EFE6]/90">
                    <span className="px-2 py-1 bg-[#0B0B0C]/75 backdrop-blur-sm border border-[#C8A45D]/25 rounded-sm truncate">
                      {t.hero.badgePlaza}
                    </span>
                    <span className="px-2 py-1 bg-[#0B0B0C]/75 backdrop-blur-sm border border-[#C8A45D]/25 rounded-sm tabular-nums shrink-0">
                      {t.hero.badgeHours}
                    </span>
                  </div>
                </div>

                <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 p-3.5 sm:p-5 bg-[#0B0B0C]/90 sm:bg-[#0B0B0C]/80 backdrop-blur-sm border-t border-[#C8A45D]/20 flex items-center justify-between gap-3 sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-xs text-[#B6ADA0] truncate">{t.hero.cardAddress}</p>
                    <p className="text-xs sm:text-sm font-medium text-[#F5EFE6] mt-0.5 tabular-nums">
                      {t.hero.cardService} · {CAFE_INFO.priceRange}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="inline-flex items-center gap-1 text-[#C8A45D] font-semibold text-sm tabular-nums">
                      <Star className="w-4 h-4 fill-[#C8A45D] text-[#C8A45D]" />
                      <span>{CAFE_INFO.googleRating}</span>
                    </div>
                    <p className="text-[11px] text-[#B6ADA0] tabular-nums">
                      {CAFE_INFO.googleReviewCount} {t.hero.reviewsWord}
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
                {CAFE_INFO.googleRating} {t.hero.factRatingLabel}
              </p>
              <p className="text-xs text-[#B6ADA0] mt-0.5">{t.hero.factRatingSub}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-[#D95D24] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#F5EFE6] tabular-nums">
                {CAFE_INFO.openingTime}
              </p>
              <p className="text-xs text-[#B6ADA0] mt-0.5">{t.hero.factHoursSub}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-[#D95D24] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#F5EFE6]">{t.hero.factLocationTitle}</p>
              <p className="text-xs text-[#B6ADA0] mt-0.5">{t.hero.factLocationSub}</p>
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
              <p className="text-xs text-[#B6ADA0] mt-0.5">{t.hero.factServicesSub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
