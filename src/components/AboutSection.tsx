import React from 'react';
import { motion } from 'motion/react';
import { UtensilsCrossed, ShoppingBag, Sparkles } from 'lucide-react';
import { CAFE_INFO, CAFE_MEDIA } from '../data/cafeData';

interface AboutSectionProps {
  aboutPhotoSrc?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  aboutPhotoSrc = CAFE_MEDIA.entranceSignboard,
}) => {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Editorial Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-sm card-surface p-3.5 sm:p-4 flex flex-col">
              <div className="relative flex-1 min-h-[420px] lg:min-h-full rounded-sm overflow-hidden border border-[#C8A45D]/18 bg-[#0D0D10]">
                <img
                  src={aboutPhotoSrc}
                  alt="Black Bird's Cafe official glass entrance doors with red winged bird emblem"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-transparent to-[#0B0B0C]/20" />

                <div className="absolute bottom-0 inset-x-0 p-5 border-t border-[#C8A45D]/20 bg-[#0B0B0C]/75 backdrop-blur-sm flex items-center justify-between text-xs text-[#B6ADA0]">
                  <span>Official Entrance · Pearl Villa &amp; Plaza</span>
                  <span className="text-[#F5EFE6] font-medium">Naroda, Ahmedabad</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Storytelling Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center space-y-7"
          >
            <div className="space-y-3">
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
                01. About the Cafe
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6] leading-[1.08]">
                A Contemporary Dining Destination in the Heart of Naroda
              </h2>
            </div>

            <div className="space-y-4 text-[#B6ADA0] text-base leading-relaxed">
              <p>
                <strong className="text-[#F5EFE6] font-medium">Black Bird&apos;s Cafe</strong> brings
                together fresh café favorites, vibrant coolers, and cozy brick-and-canopy seating at
                325, Pearl Villa and Plaza, near Shalby Hospital.
              </p>
              <p>
                Step through our winged-emblem glass doors for relaxed afternoon coffees, share
                freshly baked pizzas and chilled mocktails with friends, pick up a quick takeaway
                order, or host milestone birthday and anniversary celebrations with accessible
                pricing ({CAFE_INFO.priceRange}).
              </p>
            </div>

            {/* Secondary authentic brand wall preview */}
            <div className="rounded-sm card-surface p-3 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-36 aspect-[4/3] rounded-sm overflow-hidden shrink-0 border border-[#C8A45D]/15">
                <img
                  src={CAFE_MEDIA.brickWallBalloons}
                  alt="Black Bird's Cafe brick feature wall with celebration balloons"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-1 text-center sm:text-left pr-2">
                <p className="text-xs uppercase tracking-[0.18em] text-[#C8A45D]">
                  Inside Black Bird&apos;s Cafe
                </p>
                <p className="font-serif text-xl font-semibold text-[#F5EFE6]">
                  Botanical Canopy, Brick Feature Wall &amp; Celebration Zones
                </p>
                <p className="text-xs text-[#B6ADA0]">
                  Thoughtfully styled for casual dining, group hangouts, and private parties.
                </p>
              </div>
            </div>

            <div className="gold-divider" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-1">
              <div className="space-y-2">
                <UtensilsCrossed className="w-5 h-5 text-[#D95D24]" />
                <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">Dine-In Lounge</h3>
                <p className="text-sm text-[#B6ADA0] leading-relaxed">
                  Relaxed sofa seating open daily from 10:00 AM to 11:00 PM for meals and long
                  conversations.
                </p>
              </div>

              <div className="space-y-2">
                <ShoppingBag className="w-5 h-5 text-[#D95D24]" />
                <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">Fresh Takeaway</h3>
                <p className="text-sm text-[#B6ADA0] leading-relaxed">
                  Convenient takeaway packing for pizzas, burgers, sandwiches, wraps, and cold
                  beverages.
                </p>
              </div>

              <div className="space-y-2">
                <Sparkles className="w-5 h-5 text-[#D95D24]" />
                <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">Private Events</h3>
                <p className="text-sm text-[#B6ADA0] leading-relaxed">
                  Custom balloon arches and decorated tables for birthdays, anniversaries, and
                  celebrations.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
