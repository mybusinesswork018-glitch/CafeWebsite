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
import {
  CAFE_MEDIA,
  FOOD_CATEGORIES,
  FoodCategory,
  SIGNATURE_DISHES,
} from '../data/cafeData';
import { TiltCard } from './TiltCard';
import { useLanguage } from '../i18n/LanguageContext';

interface CategoriesAndShowcaseProps {
  onSelectCategoryForMenu: (categoryId: string) => void;
}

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
  const { t } = useLanguage();
  const [activeGroup, setActiveGroup] = useState<'all' | 'kitchen' | 'beverages'>('all');

  const categoryGroups = [
    { id: 'all' as const, label: t.showcase.filterAll },
    { id: 'kitchen' as const, label: t.showcase.filterKitchen },
    { id: 'beverages' as const, label: t.showcase.filterBeverages },
  ];

  const visibleCategories = FOOD_CATEGORIES.filter((cat) => {
    if (activeGroup === 'beverages') return BEVERAGE_IDS.has(cat.id);
    if (activeGroup === 'kitchen') return !BEVERAGE_IDS.has(cat.id);
    return true;
  });

  const handleCategoryClick = (categoryId: string) => {
    onSelectCategoryForMenu(categoryId);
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
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#C8A45D] font-medium">
              {t.showcase.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              {t.showcase.headline}
            </h2>
            <p className="text-[#B6ADA0] text-sm sm:text-base">{t.showcase.subtitle}</p>
          </div>

          {/* Filter Control */}
          <div
            role="tablist"
            aria-label={t.showcase.browseTitle}
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-sm bg-[#131316] border border-[#C8A45D]/18 self-start md:self-auto"
          >
            {categoryGroups.map((group) => {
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

        {/* Signature Food & Beverage Photography Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SIGNATURE_DISHES.map((dish, idx) => {
            const floatClass =
              idx % 3 === 0
                ? 'animate-float-a'
                : idx % 3 === 1
                ? 'animate-float-b'
                : 'animate-float-c';
            const dishText = t.showcase.dishes[dish.id];
            const dishTitle = dishText?.title ?? dish.title;
            const dishLabel = dishText?.categoryLabel ?? dish.categoryLabel;
            const dishDesc = dishText?.description ?? dish.description;

            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                className={floatClass}
              >
                <TiltCard maxTilt={5} className="h-full">
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(dish.categoryId)}
                    className="w-full h-full text-left rounded-sm card-surface card-surface-hover overflow-hidden flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0E11] border-b border-[#C8A45D]/14">
                      <img
                        src={dish.photoSrc}
                        alt={dishTitle}
                        className={`w-full h-full object-cover ${
                          dish.objectPosition || 'object-center'
                        } transition-transform duration-500 group-hover:scale-105`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 text-[11px] uppercase tracking-[0.18em] text-[#C8A45D] font-medium">
                        {dishLabel}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-serif text-2xl font-semibold text-[#F5EFE6] group-hover:text-[#EA7339] transition-colors">
                            {dishTitle}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-[#C8A45D] opacity-60 group-hover:opacity-100 shrink-0" />
                        </div>
                        <p className="mt-1.5 text-sm text-[#B6ADA0] leading-relaxed">{dishDesc}</p>
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* 10 Category Navigation Cards */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
            {t.showcase.browseTitle}
          </h3>
          <span className="text-xs text-[#B6ADA0] tabular-nums shrink-0">
            {visibleCategories.length} {t.showcase.categoriesCountLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {visibleCategories.map((cat: FoodCategory, idx) => {
            const IconComponent = getCategoryIcon(cat.id);
            const catText = t.showcase.categories[cat.id];
            const catName = catText?.name ?? cat.name;
            const catSubtitle = catText?.subtitle ?? cat.subtitle;
            const catAspect = catText?.aspectLabel ?? cat.aspectLabel;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.2) }}
              >
                <button
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className="w-full h-full text-left rounded-sm card-surface card-surface-hover overflow-hidden flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D24]"
                >
                  <div className="relative h-32 w-full overflow-hidden bg-[#0E0E11] border-b border-[#C8A45D]/12">
                    {cat.photoSrc ? (
                      <>
                        <img
                          src={cat.photoSrc}
                          alt={catName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/80 via-transparent to-transparent" />
                      </>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-[radial-gradient(circle_at_50%_40%,rgba(217,93,36,0.12),rgba(12,12,15,0.95)_75%)]">
                        <div className="w-11 h-11 rounded-full border border-[#C8A45D]/25 bg-[#151519] flex items-center justify-center text-[#D95D24] group-hover:border-[#D95D24]/60 transition-colors">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#C8A45D]/80 text-center">
                          {catAspect}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-serif text-xl font-semibold text-[#F5EFE6] group-hover:text-[#EA7339] transition-colors">
                          {catName}
                        </h4>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D] opacity-60 group-hover:opacity-100 shrink-0" />
                      </div>
                      <p className="mt-1 text-xs text-[#B6ADA0] leading-relaxed line-clamp-2">
                        {catSubtitle}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated Drinks & Cold Bar Editorial Highlight */}
        <div className="mt-14 rounded-sm card-surface p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3">
              <div className="animate-float-a aspect-[4/4.3] rounded-sm overflow-hidden border border-[#C8A45D]/20">
                <img
                  src={CAFE_MEDIA.mintMocktails}
                  alt={t.showcase.drinksHeadline}
                  className="w-full h-full object-cover object-right"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-medium">
                {t.showcase.drinksKicker}
              </p>
              <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-[#F5EFE6]">
                {t.showcase.drinksHeadline}
              </h3>
              <p className="text-sm sm:text-base text-[#B6ADA0] leading-relaxed">
                {t.showcase.drinksDesc}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {FOOD_CATEGORIES.filter((c) => BEVERAGE_IDS.has(c.id)).map((drink) => (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => handleCategoryClick(drink.id)}
                  className="px-4 py-2.5 rounded-sm border border-[#C8A45D]/25 bg-[#0E0E11] hover:border-[#D95D24] text-sm font-medium text-[#F5EFE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t.showcase.categories[drink.id]?.name ?? drink.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
