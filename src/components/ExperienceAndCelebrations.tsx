import React from 'react';
import { motion } from 'motion/react';
import { Cake, Heart, Users, MessageCircle, Clock, Sparkles } from 'lucide-react';
import { CAFE_INFO, CELEBRATION_OFFERINGS, buildWhatsAppUrl } from '../data/cafeData';
import { TiltCard } from './TiltCard';

function getCelebrationIcon(id: string) {
  if (id === 'birthday-party') return Cake;
  if (id === 'anniversary') return Heart;
  return Users;
}

export const ExperienceAndCelebrations: React.FC = () => {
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
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
                04. The Cafe Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6] leading-[1.08]">
                Warm Ambience From Morning Coffee to Late-Evening Dining
              </h2>
              <p className="text-[#B6ADA0] text-base leading-relaxed">
                Designed for effortless comfort in Naroda, Black Bird&apos;s Cafe transitions
                naturally from sunlit daytime coffees and quick takeaway lunches to lively evening
                dining with thick shakes, pizzas, pasta, and Chinese fast food.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="rounded-sm card-surface p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#C8A45D] text-xs uppercase tracking-[0.16em]">
                    <Clock className="w-4 h-4 text-[#D95D24]" />
                    <span>Daily Schedule</span>
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#F5EFE6] tabular-nums">
                    {CAFE_INFO.openingTime}
                  </p>
                  <p className="text-xs text-[#B6ADA0]">{CAFE_INFO.openingDays}</p>
                </div>

                <div className="rounded-sm card-surface p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#C8A45D] text-xs uppercase tracking-[0.16em]">
                    <Sparkles className="w-4 h-4 text-[#D95D24]" />
                    <span>Dining Format</span>
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#F5EFE6]">
                    Dine-In &amp; Takeaway
                  </p>
                  <p className="text-xs text-[#B6ADA0] tabular-nums">{CAFE_INFO.priceRange}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="rounded-sm card-surface p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span className="font-serif text-2xl text-[#F5EFE6]">
                    Three Moments at Black Bird&apos;s
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                    Naroda Lounge
                  </span>
                </div>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <span className="font-serif text-2xl text-[#D95D24] font-semibold tabular-nums shrink-0">
                      01
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">
                        Daytime Coffee &amp; Sandwiches
                      </h3>
                      <p className="text-sm text-[#B6ADA0] mt-1 leading-relaxed">
                        Catch up over hot espresso, cold coffee, grilled sandwiches, and crisp
                        burgers starting at 10:00 AM.
                      </p>
                    </div>
                  </div>

                  <div className="gold-divider" />

                  <div className="flex gap-4">
                    <span className="font-serif text-2xl text-[#D95D24] font-semibold tabular-nums shrink-0">
                      02
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">
                        Evening Thick Shakes &amp; Comfort Plates
                      </h3>
                      <p className="text-sm text-[#B6ADA0] mt-1 leading-relaxed">
                        Share sizzling Chinese fast food, cheesy pizzas, Frankie wraps, loaded
                        Maggi, and signature thick shakes.
                      </p>
                    </div>
                  </div>

                  <div className="gold-divider" />

                  <div className="flex gap-4">
                    <span className="font-serif text-2xl text-[#D95D24] font-semibold tabular-nums shrink-0">
                      03
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">
                        Nighttime Mocktails &amp; Celebrations
                      </h3>
                      <p className="text-sm text-[#B6ADA0] mt-1 leading-relaxed">
                        Toast birthdays, anniversaries, and weekend reunions in a welcoming dining
                        setting open until 11:00 PM.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Birthday & Celebration Section */}
      <section id="celebrations" className="relative z-10 py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gold-divider mb-16" />

          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
              05. Private Gatherings &amp; Celebrations
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Celebrate Every Milestone With Us
            </h2>
            <p className="text-base text-[#B6ADA0] leading-relaxed">
              Black Bird&apos;s Cafe hosts Birthday Parties, Anniversary Celebrations, and All Types
              of Celebrations with tailored table hospitality and crowd-favorite dining.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CELEBRATION_OFFERINGS.map((offering, index) => {
              const Icon = getCelebrationIcon(offering.id);
              return (
                <motion.div
                  key={offering.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <div className="h-full rounded-sm card-surface card-surface-hover p-6 sm:p-7 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-sm border border-[#C8A45D]/25 bg-[#0D0D10] flex items-center justify-center text-[#D95D24]">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                            {offering.subtitle}
                          </p>
                          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                            {offering.title}
                          </h3>
                        </div>
                        <p className="text-sm text-[#B6ADA0] leading-relaxed">
                          {offering.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/[0.07]">
                        <a
                          href={buildWhatsAppUrl(offering.whatsappPreset)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Inquire for {offering.title}
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
