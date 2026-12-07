import React, { useMemo, useState } from 'react';
import { Search, MessageCircle, Phone } from 'lucide-react';
import {
  CAFE_INFO,
  FOOD_CATEGORIES,
  VERIFIED_MENU_ITEMS,
  buildWhatsAppUrl,
} from '../data/cafeData';

interface DigitalMenuSectionProps {
  selectedCategoryId: string;
  onSelectCategoryId: (id: string) => void;
}

export const DigitalMenuSection: React.FC<DigitalMenuSectionProps> = ({
  selectedCategoryId,
  onSelectCategoryId,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = useMemo(
    () => FOOD_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? FOOD_CATEGORIES[0],
    [selectedCategoryId]
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return VERIFIED_MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategoryId === 'all' || item.categoryId === selectedCategoryId;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        (item.note && item.note.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategoryId, searchQuery]);

  const hasVerifiedItems = VERIFIED_MENU_ITEMS.length > 0;

  return (
    <section id="menu" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gold-divider mb-16" />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#C8A45D] font-medium">
              03. Digital Food &amp; Beverage Menu
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Explore the Black Bird&apos;s Menu
            </h2>
            <p className="text-sm sm:text-base text-[#B6ADA0]">
              Average spend <span className="text-[#F5EFE6] tabular-nums">{CAFE_INFO.priceRange}</span>{' '}
              · Available for Dine-in &amp; Takeaway daily from{' '}
              <span className="text-[#F5EFE6] tabular-nums">{CAFE_INFO.openingTime}</span>.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#B6ADA0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter category or dish..."
              aria-label="Filter menu items"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#131316] border border-[#C8A45D]/20 focus:border-[#D95D24] rounded-sm text-[#F5EFE6] placeholder:text-[#B6ADA0]/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-white/[0.08]"
        >
          {FOOD_CATEGORIES.filter((cat) =>
            !searchQuery.trim()
              ? true
              : cat.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
                cat.subtitle.toLowerCase().includes(searchQuery.trim().toLowerCase())
          ).map((cat) => {
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onSelectCategoryId(cat.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#D95D24] text-[#F5EFE6]'
                    : 'bg-[#131316] text-[#B6ADA0] border border-[#C8A45D]/14 hover:text-[#F5EFE6] hover:border-[#C8A45D]/35'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Menu Display Area */}
        {hasVerifiedItems ? (
          filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-sm card-surface p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#F5EFE6]">{item.name}</h3>
                    {item.note && <p className="text-xs text-[#B6ADA0] mt-1">{item.note}</p>}
                  </div>
                  {item.price && (
                    <span className="font-semibold text-base text-[#C8A45D] tabular-nums whitespace-nowrap shrink-0">
                      {item.price}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-sm card-surface p-8 text-center">
              <p className="text-[#F5EFE6] font-serif text-2xl">No matching dishes found</p>
              <p className="text-sm text-[#B6ADA0] mt-2">
                Clear your search query or choose another category above.
              </p>
            </div>
          )
        ) : (
          <div className="rounded-sm card-surface p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {activeCategory.photoSrc && (
                <div className="lg:col-span-3">
                  <div className="aspect-[4/3] lg:aspect-square rounded-sm overflow-hidden border border-[#C8A45D]/20 bg-[#0D0D10]">
                    <img
                      src={activeCategory.photoSrc}
                      alt={`${activeCategory.name} at Black Bird's Cafe`}
                      className={`w-full h-full object-cover ${
                        activeCategory.id === 'mocktails' ? 'object-right' : 'object-center'
                      }`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              )}

              <div className={`${activeCategory.photoSrc ? 'lg:col-span-5' : 'lg:col-span-8'} space-y-4`}>
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#C8A45D]">
                  <span>Selected Category</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCategory.serviceNote}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE6]">
                  {activeCategory.name}
                </h3>
                <p className="text-[#B6ADA0] text-base leading-relaxed max-w-2xl">
                  {activeCategory.subtitle}. Prepared fresh to order for Dine-in &amp; Takeaway.
                  Request today&apos;s complete {activeCategory.name} menu &amp; ₹ pricing directly
                  on WhatsApp or by calling our Naroda counter.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#B6ADA0]">
                  <span>Typical Spend: {CAFE_INFO.priceRange}</span>
                  <span aria-hidden="true">·</span>
                  <span>Hours: {CAFE_INFO.openingHours}</span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Black Bird's Cafe, please share today's ${activeCategory.name} menu and prices.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F5EFE6] bg-[#D95D24] hover:bg-[#EA7339] rounded-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  Request {activeCategory.name} Menu
                </a>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F5EFE6] border border-[#C8A45D]/35 hover:border-[#D95D24] rounded-sm transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C8A45D]" />
                  Call {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
