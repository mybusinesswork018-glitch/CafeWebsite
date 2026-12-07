export interface FoodCategory {
  id: string;
  name: string;
  subtitle: string;
  serviceNote: string;
  aspectLabel: string;
  photoSrc?: string;
}

export interface MenuItemEntry {
  id: string;
  name: string;
  categoryId: string;
  price?: string;
  note?: string;
}

export interface CelebrationOffering {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  whatsappPreset: string;
  photoSrc?: string;
}

export interface GalleryPlate {
  id: string;
  title: string;
  category: 'Signature Dishes' | 'Shakes & Coffee' | 'Cafe Ambience' | 'Celebrations';
  caption: string;
  photoSrc?: string;
  spanClass?: string;
}

export const CAFE_INFO = {
  name: "Black Bird's Cafe",
  businessType: 'Cafe & Restaurant',
  shortLocation: 'Naroda, Ahmedabad',
  address: '325, Pearl Villa and Plaza, Near Shalby Hospital, Naroda, Ahmedabad, Gujarat 382350, India',
  phoneDisplay: '+91 93166 76958',
  phoneHref: 'tel:+919316676958',
  whatsappBase: 'https://wa.me/919316676958',
  googleRating: 4.4,
  googleReviewCount: 479,
  openingHours: 'Monday – Sunday, 10:00 AM – 11:00 PM',
  openingDays: 'Monday to Sunday',
  openingTime: '10:00 AM – 11:00 PM',
  services: ['Dine-in', 'Takeaway'] as const,
  priceRange: '₹1–1,200 per person',
  mapsUrl: 'https://maps.app.goo.gl/irsnTZGZz3AUNiVLA',
  mapsEmbedQuery:
    'https://maps.google.com/maps?q=Black%20Bird%27s%20Cafe%20Pearl%20Villa%20and%20Plaza%20Naroda%20Ahmedabad&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const FOOD_CATEGORIES: FoodCategory[] = [
  {
    id: 'pizza',
    name: 'Pizza',
    subtitle: 'Oven-baked crusts & molten cheese layers',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Signature Kitchen',
  },
  {
    id: 'burgers',
    name: 'Burgers',
    subtitle: 'Toasted brioche buns & crisp gourmet patties',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'House Grill',
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    subtitle: 'Layered grilled club & café-style melts',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Artisan Toast',
  },
  {
    id: 'thick-shakes',
    name: 'Thick Shakes',
    subtitle: 'Velvety blended shakes & dessert pours',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Cold Bar',
  },
  {
    id: 'maggi',
    name: 'Maggi',
    subtitle: 'Classic & loaded late-evening comfort bowls',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Hot Bowl',
  },
  {
    id: 'pasta',
    name: 'Pasta',
    subtitle: 'Rich creamy alfredo, arrabbiata & baked specials',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Warm Kitchen',
  },
  {
    id: 'frankie',
    name: 'Frankie',
    subtitle: 'Spiced wraps seared fresh to order',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Street Craft',
  },
  {
    id: 'chinese-fast-food',
    name: 'Chinese / Fast Food',
    subtitle: 'Wok-tossed noodles, Manchurian & starters',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'High-Flame Wok',
  },
  {
    id: 'coffee',
    name: 'Coffee',
    subtitle: 'Hot brews, cold coffees & espresso pours',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Espresso Bar',
  },
  {
    id: 'mocktails',
    name: 'Mocktails',
    subtitle: 'Chilled citrus, mint & sparkling coolers',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'Craft Coolers',
  },
];

/**
 * Verified menu items extracted directly from Black Bird's Cafe menu photographs.
 * Kept intentionally empty of fabricated prices until original menu photos are supplied.
 */
export const VERIFIED_MENU_ITEMS: MenuItemEntry[] = [];

export const CELEBRATION_OFFERINGS: CelebrationOffering[] = [
  {
    id: 'birthday-party',
    title: 'Birthday Party',
    subtitle: 'Private Tables & Group Dining',
    description:
      "Host memorable birthday gatherings in the warm, moody ambience of Black Bird's Cafe with curated food platters, thick shakes, and dedicated seating.",
    whatsappPreset:
      "Hello Black Bird's Cafe, I would like to inquire about hosting a Birthday Party at your Naroda cafe.",
  },
  {
    id: 'anniversary',
    title: 'Anniversary Celebration',
    subtitle: 'Intimate Evening Setting',
    description:
      'Celebrate milestone evenings with cozy table arrangements, freshly brewed coffees, mocktails, and signature café dining open until 11:00 PM.',
    whatsappPreset:
      "Hello Black Bird's Cafe, I would like to inquire about an Anniversary Celebration table booking.",
  },
  {
    id: 'all-celebrations',
    title: 'All Types of Celebrations',
    subtitle: 'Farewells, Reunions & Team Meetups',
    description:
      'From college reunions and surprise get-togethers to family dinners, our Naroda space welcomes every occasion with Dine-in hospitality.',
    whatsappPreset:
      "Hello Black Bird's Cafe, I would like to inquire about booking a celebration gathering.",
  },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-wings-emblem',
    title: "Black Bird's Cafe Signboard Identity",
    category: 'Cafe Ambience',
    caption: 'Matte obsidian & burnt-orange winged identity at Pearl Villa and Plaza, Naroda.',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'plate-pizza-craft',
    title: 'Artisan Pizzas & Melts',
    category: 'Signature Dishes',
    caption: 'Freshly baked pizzas and grilled sandwiches served for Dine-in & Takeaway.',
  },
  {
    id: 'plate-thick-shakes',
    title: 'Thick Shakes & Cold Bar',
    category: 'Shakes & Coffee',
    caption: 'Rich blended thick shakes, espresso pours, and chilled craft mocktails.',
  },
  {
    id: 'plate-wok-burgers',
    title: 'Burgers, Pasta & Wok Specials',
    category: 'Signature Dishes',
    caption: 'Gourmet burgers, creamy pastas, loaded Maggi, Frankie & Chinese fast food.',
  },
  {
    id: 'plate-celebrations',
    title: 'Birthday & Anniversary Hosting',
    category: 'Celebrations',
    caption: 'Dedicated hospitality for Birthday Parties, Anniversaries, and private events.',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'plate-evening-lounge',
    title: 'Evening Lounge Atmosphere',
    category: 'Cafe Ambience',
    caption: 'Open Monday to Sunday from 10:00 AM – 11:00 PM near Shalby Hospital.',
  },
];
