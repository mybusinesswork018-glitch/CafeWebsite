import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Pizza,
  Sandwich,
  Coffee,
  CupSoda,
  Utensils,
  Flame,
  Wine,
  Soup,
  ArrowUpRight,
} from 'lucide-react';
import { FOOD_CATEGORIES, FoodCategory } from '../data/cafeData';
import { TiltCard } from './TiltCard';

interface CategoriesAndShowcaseProps {
  onSelectCategoryForMenu: (categoryId: string) => void;
}

const CATEGORY_GROUPS = [
  { id: 'all', label: 'All Offerings' },
  { id: 'kitchen', label: 'Kitchen & Savories' },
  { id: 'beverages', label: 'Shakes, Coffee & Mocktails' },
] as const;

const BEVERAGE_IDS = new Set(['thick-shakes', 'coffee', 'mocktails']);

function getCategoryIcon(categoryId: string) {
  switch (categoryId) {
    case 'pizza':
      return Pizza;
    case 'sandwiches':
    case 'burgers':
      return Sandwich;
    case 'thick-shakes':
      return CupSoda;
    case 'coffee':
      return Coffee;
    case 'mocktails':
      return Wine;
    case 'maggi':
    case 'pasta':
      return Soup;
    case 'chinese-fast-food':
      return Flame;
    default:
      return Utensils;
  }
}

export const CategoriesAndShowcase: React.FC<CategoriesAndShowcaseProps> = ({
  onSelectCategoryForMenu,
}) => {
  const [activeGroup, setActiveGroup] = useState<'all' | 'kitchen' | 'beverages'>('all');

  const visibleCategories = FOOD_CATEGORIES.filter((cat) => {
    if (activeGroup === 'beverages') return BEVERAGE_IDS.has(cat.id);
    if (activeGroup === 'kitchen') return !BEVERAGE_IDS.has(cat.id);
    return true;
  });

  const handleCategoryClick = (cat: FoodCategory) => {
    onSelectCategoryForMenu(cat.id);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="showcase" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
              02. Culinary &amp; Beverage Showcase
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Ten Curated Cravings, Crafted Fresh Daily
            </h2>
            <p className="text-[#B6ADA0] text-sm sm:text-base">
              Explore our complete kitchen &amp; beverage bar categories—from oven-baked pizzas and
              wok-tossed starters to indulgent thick shakes and craft mocktails.
            </p>
          </div>

          {/* Filter Control */}
          <div
            role="tablist"
            aria-label="Filter culinary categories"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-sm bg-[#131316] border border-[#C8A45D]/18 self-start md:self-auto"
          >
            {CATEGORY_GROUPS.map((group) => {
              const isActive = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D95D24] text-[#F5EFE6]'
                      : 'text-[#B6ADA0] hover:text-[#F5EFE6] hover:bg-white/[0.04]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleCategories.map((cat, idx) => {
            const IconComponent = getCategoryIcon(cat.id);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.25) }}
              >
                <TiltCard maxTilt={5} className="h-full">
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className="w-full h-full text-left rounded-sm card-surface card-surface-hover overflow-hidden flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24]"
                  >
                    {/* Visual header area */}
                    <div className="relative h-44 w-full overflow-hidden bg-[#0E0E11] border-b border-[#C8A45D]/12">
                      {cat.photoSrc ? (
                        <>
                          <img
                            src={cat.photoSrc}
                            alt={`${cat.name} at Black Bird's Cafe`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/80 via-transparent to-transparent" />
                        </>
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_50%_40%,rgba(217,93,36,0.12),rgba(12,12,15,0.95)_75%)]">
                          <div className="w-14 h-14 rounded-full border border-[#C8A45D]/25 bg-[#151519] flex items-center justify-center text-[#D95D24] group-hover:border-[#D95D24]/60 group-hover:scale-105 transition-all duration-300">
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <span className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]/80">
                            {cat.aspectLabel}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Details */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6] group-hover:text-[#EA7339] transition-colors">
                            {cat.name}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-[#C8A45D] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                        </div>
                        <p className="mt-1.5 text-sm text-[#B6ADA0] leading-relaxed">
                          {cat.subtitle}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#B6ADA0]">
                        <span>{cat.serviceNote}</span>
                        <span className="text-[#C8A45D] font-medium">View in Menu</span>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated Drinks & Cold Bar Editorial Highlight */}
        <div className="mt-14 rounded-sm card-surface p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
                Beverage Bar · Shakes, Coffee &amp; Mocktails
              </p>
              <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-[#F5EFE6]">
                From Velvety Thick Shakes to Midnight Espresso Pours
              </h3>
              <p className="text-sm sm:text-base text-[#B6ADA0] leading-relaxed">
                Pair your meal or unwind solo with rich blended Thick Shakes, freshly brewed Hot
                &amp; Cold Coffee, and sparkling citrus Mocktails—served all day from 10:00 AM to
                11:00 PM.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              {FOOD_CATEGORIES.filter((c) => BEVERAGE_IDS.has(c.id)).map((drink) => (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => handleCategoryClick(drink)}
                  className="px-4 py-2.5 rounded-sm border border-[#C8A45D]/25 bg-[#0E0E11] hover:border-[#D95D24] text-sm font-medium text-[#F5EFE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {drink.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
