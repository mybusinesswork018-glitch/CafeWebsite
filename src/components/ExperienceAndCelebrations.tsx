import React from 'react';
import { motion } from 'motion/react';
import { Cake, Heart, Users, MessageCircle, Clock, Sparkles } from 'lucide-react';
import {
  CAFE_INFO,
  CELEBRATION_DECOR_LOOKBOOK,
  CELEBRATION_OFFERINGS,
  EXPERIENCE_PHOTOS,
  buildWhatsAppUrl,
} from '../data/cafeData';
import { TiltCard } from './TiltCard';
import { useLanguage } from '../i18n/LanguageContext';

function getCelebrationIcon(id: string) {
  if (id === 'birthday-party') return Cake;
  if (id === 'anniversary') return Heart;
  return Users;
}

export const ExperienceAndCelebrations: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* Cafe Experience Section */}
      <section className="relative z-10 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-divider mb-16" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5 space-y-6"
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C8A45D] font-medium">
                {t.experience.kicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6] leading-[1.1]">
                {t.experience.headline}
              </h2>
              <p className="text-[#B6ADA0] text-base leading-relaxed">
                {t.experience.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-sm card-surface p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#C8A45D] text-xs uppercase tracking-[0.14em]">
                    <Clock className="w-4 h-4 text-[#D95D24] shrink-0" />
                    <span>{t.experience.dailySchedule}</span>
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#F5EFE6] tabular-nums">
                    {CAFE_INFO.openingTime}
                  </p>
                  <p className="text-xs text-[#B6ADA0]">{t.experience.openingDays}</p>
                </div>

                <div className="rounded-sm card-surface p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#C8A45D] text-xs uppercase tracking-[0.14em]">
                    <Sparkles className="w-4 h-4 text-[#D95D24] shrink-0" />
                    <span>{t.experience.diningFormat}</span>
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#F5EFE6]">
                    {t.experience.diningFormatValue}
                  </p>
                  <p className="text-xs text-[#B6ADA0] tabular-nums">{CAFE_INFO.priceRange}</p>
                </div>
              </div>
            </motion.div>

            {/* Real Interior Ambience Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {EXPERIENCE_PHOTOS.map((item) => {
                const localized = t.experience.photos[item.id];
                const title = localized?.title ?? item.title;
                const subtitle = localized?.subtitle ?? item.subtitle;

                return (
                  <div
                    key={item.id}
                    className="group relative aspect-[4/3] rounded-sm overflow-hidden card-surface card-surface-hover"
                  >
                    <img
                      src={item.photoSrc}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#C8A45D]">
                        {subtitle}
                      </p>
                      <h3 className="font-serif text-xl font-semibold text-[#F5EFE6] mt-0.5">
                        {title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Birthday & Celebration Section */}
      <section id="celebrations" className="relative z-10 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-divider mb-16" />

          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C8A45D] font-medium">
              {t.celebrations.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              {t.celebrations.headline}
            </h2>
            <p className="text-base text-[#B6ADA0] leading-relaxed">
              {t.celebrations.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CELEBRATION_OFFERINGS.map((offering, index) => {
              const Icon = getCelebrationIcon(offering.id);
              const floatClass =
                index === 0
                  ? 'animate-float-a'
                  : index === 1
                  ? 'animate-float-b'
                  : 'animate-float-c';
              const localized = t.celebrations.offerings[offering.id];
              const title = localized?.title ?? offering.title;
              const subtitle = localized?.subtitle ?? offering.subtitle;
              const description = localized?.description ?? offering.description;

              return (
                <motion.div
                  key={offering.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={floatClass}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <div className="h-full rounded-sm card-surface card-surface-hover overflow-hidden flex flex-col justify-between">
                      <div>
                        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#C8A45D]/15 bg-[#0D0D10]">
                          <img
                            src={offering.photoSrc}
                            alt={title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/80 via-transparent to-transparent" />
                          <div className="absolute top-3 left-3 w-9 h-9 rounded-sm border border-[#C8A45D]/35 bg-[#0B0B0C]/80 backdrop-blur-sm flex items-center justify-center text-[#D95D24]">
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>

                        <div className="p-6 space-y-2.5">
                          <p className="text-xs uppercase tracking-[0.16em] text-[#C8A45D]">
                            {subtitle}
                          </p>
                          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                            {title}
                          </h3>
                          <p className="text-sm text-[#B6ADA0] leading-relaxed">{description}</p>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-white/[0.07]">
                        <a
                          href={buildWhatsAppUrl(offering.whatsappPreset)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-colors text-center leading-tight"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" />
                          <span>
                            {t.celebrations.inquirePrefix}: {title}
                          </span>
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>

          {/* Celebration Decor Lookbook */}
          <div className="mt-14 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                  {t.celebrations.lookbookKicker}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                  {t.celebrations.lookbookTitle}
                </h3>
              </div>
              <a
                href="#gallery"
                className="text-xs font-semibold uppercase tracking-wider text-[#D95D24] hover:text-[#EA7339] shrink-0"
              >
                {t.celebrations.viewGalleryLink}
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CELEBRATION_DECOR_LOOKBOOK.map((decor) => {
                const localized = t.celebrations.decor[decor.id];
                const title = localized?.title ?? decor.title;
                const subtitle = localized?.subtitle ?? decor.subtitle;

                return (
                  <div
                    key={decor.id}
                    className="group relative aspect-[4/3.4] rounded-sm overflow-hidden card-surface card-surface-hover"
                  >
                    <img
                      src={decor.photoSrc}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/92 via-[#0B0B0C]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#C8A45D]">
                        {subtitle}
                      </p>
                      <h4 className="font-serif text-xl font-semibold text-[#F5EFE6] mt-0.5">
                        {title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
