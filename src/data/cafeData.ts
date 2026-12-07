export interface FoodCategory {
  id: string;
  name: string;
  subtitle: string;
  serviceNote: string;
  aspectLabel: string;
  photoSrc?: string;
}

export interface SignatureDish {
  id: string;
  title: string;
  categoryLabel: string;
  categoryId: string;
  description: string;
  photoSrc: string;
  objectPosition?: string;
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
  photoSrc: string;
}

export interface DecorPhoto {
  id: string;
  title: string;
  subtitle: string;
  photoSrc: string;
}

export interface GalleryPlate {
  id: string;
  title: string;
  category: 'Food & Drinks' | 'Cafe Interior & Brand' | 'Celebrations & Decor';
  caption: string;
  photoSrc: string;
  spanClass?: string;
  objectPosition?: string;
}

export const CAFE_INFO = {
  name: "Black Bird's Cafe",
  businessType: 'Cafe & Restaurant',
  shortLocation: 'Naroda, Ahmedabad',
  address:
    '325, Pearl Villa and Plaza, Near Shalby Hospital, Naroda, Ahmedabad, Gujarat 382350, India',
  phoneDisplay: '+91 93166 76958',
  phoneHref: 'tel:+919316676958',
  whatsappNumber: '919316676958',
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

export const CAFE_MEDIA = {
  heroLounge: '/assets/aistudio/image_d18577bf.png',
  entranceSignboard: '/assets/aistudio/image_f7e3c36b.png',
  brickWallBalloons: '/assets/aistudio/image_fe435b0a.png',
  margheritaPizza: '/assets/aistudio/image_239d6334.png',
  spicedOnionPizza: '/assets/aistudio/image_0c1f7005.png',
  grilledSandwich: '/assets/aistudio/image_552d6953.png',
  mintMocktails: '/assets/aistudio/image_92a6f003.png',
  crispyDosa: '/assets/aistudio/image_c5e87c46.png',
  dalMakhaniPlatter: '/assets/aistudio/image_c254d2f3.png',
  birthdayRosePetals: '/assets/aistudio/image_b0f8b6ba.png',
  redHeartArch: '/assets/aistudio/image_0869b83c.png',
  brideToBeArch: '/assets/aistudio/image_40c03acc.png',
  pinkGoldBirthdayRing: '/assets/aistudio/image_c5c8c6f4.png',
  blackSilverBirthday: '/assets/aistudio/image_bf5d9ebb.png',
  whiteGoldCelebration: '/assets/aistudio/image_f39c8f64.png',
  redBlackArchLounge: '/assets/aistudio/image_5fadc82b.png',
  rituHeartBirthday: '/assets/aistudio/image_bbc75e73.png',
  babyShowerDecor: '/assets/aistudio/image_05ca05c9_upright.png',
  warmEdisonSofas: '/assets/aistudio/image_49ba2ad2.png',
  canopyRopeScreens: '/assets/aistudio/image_f1960e26.png',
  macrameLeafDetail: '/assets/aistudio/image_adbb66e0.png',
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
    photoSrc: CAFE_MEDIA.margheritaPizza,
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
    photoSrc: CAFE_MEDIA.grilledSandwich,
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
    subtitle: 'Wok-tossed starters, platters & café favorites',
    serviceNote: 'Dine-in · Takeaway',
    aspectLabel: 'High-Flame Wok',
    photoSrc: CAFE_MEDIA.crispyDosa,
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
    photoSrc: CAFE_MEDIA.mintMocktails,
  },
];

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'dish-margherita-pizza',
    title: 'Classic Cheese Margherita Pizza',
    categoryLabel: 'Pizza',
    categoryId: 'pizza',
    description: 'Golden crisp crust topped with rich tomato sauce, herbs, and melted mozzarella.',
    photoSrc: CAFE_MEDIA.margheritaPizza,
  },
  {
    id: 'dish-spiced-pizza',
    title: 'Smoky Onion & Spiced Pizza',
    categoryLabel: 'Pizza',
    categoryId: 'pizza',
    description: 'Hand-stretched crust layered with marinated toppings, red onions, and smoky glaze.',
    photoSrc: CAFE_MEDIA.spicedOnionPizza,
  },
  {
    id: 'dish-grilled-sandwich',
    title: 'Loaded Cheese Grilled Club Sandwich',
    categoryLabel: 'Sandwiches',
    categoryId: 'sandwiches',
    description: 'Triple-layered toasted sandwich stuffed with creamy cheese, veggies, and sauces.',
    photoSrc: CAFE_MEDIA.grilledSandwich,
  },
  {
    id: 'dish-mint-mocktails',
    title: 'Chilled Mint & Lime Mojito Coolers',
    categoryLabel: 'Mocktails',
    categoryId: 'mocktails',
    description: 'Refreshing crushed-ice sparkling mocktails finished with fresh lime and mint.',
    photoSrc: CAFE_MEDIA.mintMocktails,
    objectPosition: 'object-right',
  },
  {
    id: 'dish-crispy-dosa',
    title: 'Golden Crispy Masala Dosa Platter',
    categoryLabel: 'Café Kitchen',
    categoryId: 'chinese-fast-food',
    description: 'Crisp roasted dosa served on banana leaf with coconut and coriander chutneys.',
    photoSrc: CAFE_MEDIA.crispyDosa,
  },
  {
    id: 'dish-dal-makhani-platter',
    title: 'Signature Dal Makhani & Platter',
    categoryLabel: 'Restaurant Dining',
    categoryId: 'chinese-fast-food',
    description: 'Slow-simmered creamy black lentils paired with flaky paratha, starters, and dessert.',
    photoSrc: CAFE_MEDIA.dalMakhaniPlatter,
  },
];

export const EXPERIENCE_PHOTOS: DecorPhoto[] = [
  {
    id: 'exp-brick-lounge',
    title: 'Signature Brick & Turf Lounge',
    subtitle: 'Signature Brand Wall · Plush Sofas',
    photoSrc: CAFE_MEDIA.heroLounge,
  },
  {
    id: 'exp-edison-seating',
    title: 'Warm Edison Bulb Seating',
    subtitle: 'Cozy Group Tables · Rope Screens',
    photoSrc: CAFE_MEDIA.warmEdisonSofas,
  },
  {
    id: 'exp-canopy-dining',
    title: 'Botanical Canopy & Partitions',
    subtitle: 'Semi-Private Cabins · Greenery',
    photoSrc: CAFE_MEDIA.canopyRopeScreens,
  },
  {
    id: 'exp-macrame-craft',
    title: 'Handwoven Rope & Leaf Decor',
    subtitle: 'Intimate Dining Nooks',
    photoSrc: CAFE_MEDIA.macrameLeafDetail,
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
    subtitle: 'Balloon Arches, Rose Petals & Private Tables',
    description:
      "Celebrate birthdays at Black Bird's Cafe with custom balloon backdrops, rose-petal aisle styling, neon signage, and curated food platters.",
    whatsappPreset:
      "Hello Black Bird's Cafe, I would like to inquire about hosting a Birthday Party with decoration at your Naroda cafe.",
    photoSrc: CAFE_MEDIA.birthdayRosePetals,
  },
  {
    id: 'anniversary',
    title: 'Anniversary Celebration',
    subtitle: 'Romantic Heart Arch & Canopy Setting',
    description:
      'Mark anniversaries and special couple evenings with illuminated heart balloon arches, sheer drapes, cozy sofa seating, and dinner until 11:00 PM.',
    whatsappPreset:
      "Hello Black Bird's Cafe, I would like to inquire about an Anniversary Celebration setup.",
    photoSrc: CAFE_MEDIA.redHeartArch,
  },
  {
    id: 'all-celebrations',
    title: 'All Types of Celebrations',
    subtitle: 'Bride-To-Be, Baby Shower & Milestone Events',
    description:
      'From Bride-to-Be gatherings and Baby Showers to college farewells and family get-togethers, our team customizes setups for every occasion.',
    whatsappPreset:
      "Hello Black Bird's Cafe, I would like to inquire about booking a custom celebration event.",
    photoSrc: CAFE_MEDIA.brideToBeArch,
  },
];

export const CELEBRATION_DECOR_LOOKBOOK: DecorPhoto[] = [
  {
    id: 'decor-pink-gold',
    title: 'Pastel Pink & Gold Birthday Ring',
    subtitle: 'Neon Happy Birthday · Cozy Lounge Table',
    photoSrc: CAFE_MEDIA.pinkGoldBirthdayRing,
  },
  {
    id: 'decor-black-silver',
    title: 'Obsidian, Silver & Pearl Cake Setup',
    subtitle: 'Canopy Drapes · Cake Table Styling',
    photoSrc: CAFE_MEDIA.blackSilverBirthday,
  },
  {
    id: 'decor-ritu-heart',
    title: 'Custom Foil Letter Heart Arch',
    subtitle: 'Personalized Name & Balloon Clusters',
    photoSrc: CAFE_MEDIA.rituHeartBirthday,
  },
  {
    id: 'decor-red-black',
    title: 'Crimson & Matte Black Arch Lounge',
    subtitle: 'Private Corner Seating · Warm Bulbs',
    photoSrc: CAFE_MEDIA.redBlackArchLounge,
  },
  {
    id: 'decor-white-gold',
    title: 'Ivory & Metallic Gold Pillar Setup',
    subtitle: 'Group Seating · Elegant Celebration Corner',
    photoSrc: CAFE_MEDIA.whiteGoldCelebration,
  },
  {
    id: 'decor-baby-shower',
    title: 'Royal Sofa & Baby Shower Backdrop',
    subtitle: 'Blue, White & Gold Balloon Framing',
    photoSrc: CAFE_MEDIA.babyShowerDecor,
  },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'gal-hero-lounge',
    title: "Black Bird's Cafe Main Lounge",
    category: 'Cafe Interior & Brand',
    caption: 'Signature brick brand wall, warm Edison lighting, botanical canopy, and sofa seating.',
    photoSrc: CAFE_MEDIA.heroLounge,
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-entrance-door',
    title: "Black Bird's Cafe Glass Entrance",
    category: 'Cafe Interior & Brand',
    caption: 'Official winged emblem entrance showcasing celebration bookings and contact details.',
    photoSrc: CAFE_MEDIA.entranceSignboard,
  },
  {
    id: 'gal-margherita',
    title: 'Golden Cheese Margherita Pizza',
    category: 'Food & Drinks',
    caption: 'Freshly baked golden crust with bubbling mozzarella and classic tomato sauce.',
    photoSrc: CAFE_MEDIA.margheritaPizza,
  },
  {
    id: 'gal-spiced-pizza',
    title: 'Smoky Spiced Onion Pizza',
    category: 'Food & Drinks',
    caption: 'Served hot on wooden peel with melted cheese and crisp red onions.',
    photoSrc: CAFE_MEDIA.spicedOnionPizza,
  },
  {
    id: 'gal-sandwich',
    title: 'Grilled Cheese Club Sandwich',
    category: 'Food & Drinks',
    caption: 'Crisp golden grilled triple-layer sandwich finished with creamy dressing.',
    photoSrc: CAFE_MEDIA.grilledSandwich,
  },
  {
    id: 'gal-mocktails',
    title: 'Mint & Citrus Mojito Coolers',
    category: 'Food & Drinks',
    caption: 'Refreshing tall sparkling mocktails garnished with fresh lime slices.',
    photoSrc: CAFE_MEDIA.mintMocktails,
    objectPosition: 'object-right',
  },
  {
    id: 'gal-dosa',
    title: 'Crispy Golden Masala Dosa',
    category: 'Food & Drinks',
    caption: 'Served over banana leaf with fresh green and coconut chutneys.',
    photoSrc: CAFE_MEDIA.crispyDosa,
  },
  {
    id: 'gal-dal-makhani',
    title: 'Dal Makhani & Paratha Platter',
    category: 'Food & Drinks',
    caption: 'Creamy slow-cooked lentils served alongside laccha paratha, starters, and gulab jamun.',
    photoSrc: CAFE_MEDIA.dalMakhaniPlatter,
  },
  {
    id: 'gal-brick-balloons',
    title: 'Brick Brand Wall & Balloon Framing',
    category: 'Cafe Interior & Brand',
    caption: "Black Bird's Cafe feature wall styled with celebratory white and gold balloons.",
    photoSrc: CAFE_MEDIA.brickWallBalloons,
  },
  {
    id: 'gal-edison-sofas',
    title: 'Warm Edison Bulb Sofa Lounge',
    category: 'Cafe Interior & Brand',
    caption: 'Comfortable cushioned seating beneath hanging foliage and warm vintage bulbs.',
    photoSrc: CAFE_MEDIA.warmEdisonSofas,
  },
  {
    id: 'gal-canopy-screens',
    title: 'Canopy & Rope Partition Seating',
    category: 'Cafe Interior & Brand',
    caption: 'Cozy semi-private seating corners separated by woven rope partitions.',
    photoSrc: CAFE_MEDIA.canopyRopeScreens,
  },
  {
    id: 'gal-macrame-leaf',
    title: 'Woven Rope & Botanical Detail',
    category: 'Cafe Interior & Brand',
    caption: 'Tactile rope screen craftsmanship and ambient celebration lighting.',
    photoSrc: CAFE_MEDIA.macrameLeafDetail,
  },
  {
    id: 'gal-birthday-rose',
    title: 'Rose Petal Birthday Lounge Setup',
    category: 'Celebrations & Decor',
    caption: "Full celebration decor with heart balloons, rose petal walkway, and Black Bird's wall.",
    photoSrc: CAFE_MEDIA.birthdayRosePetals,
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-red-heart',
    title: 'Crimson Heart Balloon Arch',
    category: 'Celebrations & Decor',
    caption: 'Illuminated Happy Birthday neon inside a dramatic red heart arch and sheer drape.',
    photoSrc: CAFE_MEDIA.redHeartArch,
  },
  {
    id: 'gal-pink-gold-ring',
    title: 'Pink & Gold Neon Ring Setup',
    category: 'Celebrations & Decor',
    caption: 'Pastel balloon ring with glowing Happy Birthday typography and wooden low table.',
    photoSrc: CAFE_MEDIA.pinkGoldBirthdayRing,
  },
  {
    id: 'gal-black-silver',
    title: 'Black & Silver Birthday Table',
    category: 'Celebrations & Decor',
    caption: 'Monochrome silver-and-black balloon arch with sheer canopy and cake presentation.',
    photoSrc: CAFE_MEDIA.blackSilverBirthday,
  },
  {
    id: 'gal-bride-to-be',
    title: 'Bride-To-Be Celebration Arch',
    category: 'Celebrations & Decor',
    caption: 'Pastel blue and pink balloon circle with shimmering curtain backdrop.',
    photoSrc: CAFE_MEDIA.brideToBeArch,
  },
  {
    id: 'gal-ritu-heart',
    title: 'Personalized Foil Letter Celebration',
    category: 'Celebrations & Decor',
    caption: 'Custom gold letter balloons paired with a vibrant red heart balloon arch.',
    photoSrc: CAFE_MEDIA.rituHeartBirthday,
  },
  {
    id: 'gal-red-black-lounge',
    title: 'Red & Black Balloon Lounge Corner',
    category: 'Celebrations & Decor',
    caption: 'Cushioned group sofas framed beside a red and black celebration arch.',
    photoSrc: CAFE_MEDIA.redBlackArchLounge,
  },
  {
    id: 'gal-white-gold',
    title: 'Ivory & Gold Celebration Seating',
    category: 'Celebrations & Decor',
    caption: 'Pearl white and gold balloon columns lining the green turf lounge.',
    photoSrc: CAFE_MEDIA.whiteGoldCelebration,
  },
  {
    id: 'gal-baby-shower',
    title: 'Baby Shower Sofa & Balloon Backdrop',
    category: 'Celebrations & Decor',
    caption: 'Royal carved sofa framed by blue, white, and gold balloons for baby shower celebrations.',
    photoSrc: CAFE_MEDIA.babyShowerDecor,
  },
];
