import React from 'react';
import { motion } from 'motion/react';
import { UtensilsCrossed, ShoppingBag, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { BrandMark } from './BrandMark';

interface AboutSectionProps {
  aboutPhotoSrc?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ aboutPhotoSrc }) => {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full rounded-sm card-surface p-4 sm:p-5 flex flex-col">
              <div className="relative flex-1 min-h-[340px] lg:min-h-full rounded-sm overflow-hidden border border-[#C8A45D]/18 bg-[#0D0D10] flex flex-col justify-between p-7">
                {aboutPhotoSrc ? (
                  <>
                    <img
                      src={aboutPhotoSrc}
                      alt="Black Bird's Cafe exterior signboard and entrance in Naroda"
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-[#0B0B0C]/20 to-transparent" />
                  </>
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,164,93,0.12),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(217,93,36,0.14),transparent_65%)]"
                  />
                )}

                <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#C8A45D]">
                  <span>Pearl Villa &amp; Plaza</span>
                  <span>Suite 325</span>
                </div>

                {!aboutPhotoSrc && (
                  <div className="relative z-10 my-auto py-10 flex flex-col items-center text-center">
                    <BrandMark size="lg" showWordmark={false} />
                    <div className="gold-divider w-28 my-6" />
                    <p className="font-serif text-2xl text-[#F5EFE6]">
                      Crafted for Gatherings &amp; Everyday Cravings
                    </p>
                    <p className="mt-2 text-xs text-[#B6ADA0] max-w-xs leading-relaxed">
                      Serving Naroda with freshly prepared café classics, specialty shakes, and
                      evening dining until 11:00 PM.
                    </p>
                  </div>
                )}

                <div className="relative z-10 pt-4 border-t border-[#C8A45D]/15 flex items-center justify-between text-xs text-[#B6ADA0]">
                  <span>Near Shalby Hospital</span>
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
                together comfort food classics, rich beverages, and an inviting evening atmosphere at
                325, Pearl Villa and Plaza, near Shalby Hospital.
              </p>
              <p>
                Whether you stop by for an afternoon espresso, share oven-fresh pizzas and loaded
                thick shakes with friends, pick up a quick takeaway order, or reserve tables for a
                family celebration, every visit is anchored by attentive service and accessible
                pricing ({CAFE_INFO.priceRange}).
              </p>
            </div>

            <div className="gold-divider" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-1">
              <div className="space-y-2">
                <UtensilsCrossed className="w-5 h-5 text-[#D95D24]" />
                <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">Dine-In Lounge</h3>
                <p className="text-sm text-[#B6ADA0] leading-relaxed">
                  Relaxed seating open daily from 10:00 AM to 11:00 PM for casual meals and long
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
                  Welcoming arrangements for birthday parties, anniversary dinners, and group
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
