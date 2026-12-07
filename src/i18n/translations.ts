export type LanguageCode = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  englishLabel: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', englishLabel: 'English' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', shortLabel: 'ગુ', englishLabel: 'Gujarati' },
  { code: 'hi', nativeLabel: 'हिन्दी', shortLabel: 'हि', englishLabel: 'Hindi' },
];

export interface TranslationContent {
  metaTitle: string;
  nav: {
    home: string;
    about: string;
    menu: string;
    gallery: string;
    celebrations: string;
    reviews: string;
    contact: string;
    cta: string;
    ctaMobile: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    businessType: string;
    location: string;
    headlinePrefix: string;
    headlineBrand: string;
    description: string;
    exploreMenu: string;
    contactUs: string;
    badgePlaza: string;
    badgeHours: string;
    cardAddress: string;
    cardService: string;
    reviewsWord: string;
    factRatingLabel: string;
    factRatingSub: string;
    factHoursSub: string;
    factLocationTitle: string;
    factLocationSub: string;
    factServicesSub: string;
  };
  about: {
    kicker: string;
    headline: string;
    para1Prefix: string;
    para1Body: string;
    para2: string;
    imageCaptionLeft: string;
    imageCaptionRight: string;
    insetKicker: string;
    insetTitle: string;
    insetDesc: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
  };
  showcase: {
    kicker: string;
    headline: string;
    subtitle: string;
    filterAll: string;
    filterKitchen: string;
    filterBeverages: string;
    browseTitle: string;
    categoriesCountLabel: string;
    serviceNote: string;
    drinksKicker: string;
    drinksHeadline: string;
    drinksDesc: string;
    dishes: Record<
      string,
      {
        title: string;
        categoryLabel: string;
        description: string;
      }
    >;
    categories: Record<
      string,
      {
        name: string;
        subtitle: string;
        aspectLabel: string;
      }
    >;
  };
  menu: {
    kicker: string;
    headline: string;
    spendPrefix: string;
    availableNote: string;
    searchPlaceholder: string;
    searchAria: string;
    noResultsTitle: string;
    noResultsDesc: string;
    selectedCategory: string;
    categoryBodyPrefix: string;
    categoryBodySuffix: string;
    typicalSpend: string;
    hoursLabel: string;
    requestMenuBtn: string;
    callBtn: string;
    whatsappGreeting: string;
  };
  experience: {
    kicker: string;
    headline: string;
    description: string;
    dailySchedule: string;
    openingDays: string;
    diningFormat: string;
    diningFormatValue: string;
    photos: Record<
      string,
      {
        title: string;
        subtitle: string;
      }
    >;
  };
  celebrations: {
    kicker: string;
    headline: string;
    description: string;
    inquirePrefix: string;
    lookbookKicker: string;
    lookbookTitle: string;
    viewGalleryLink: string;
    offerings: Record<
      string,
      {
        title: string;
        subtitle: string;
        description: string;
      }
    >;
    decor: Record<
      string,
      {
        title: string;
        subtitle: string;
      }
    >;
  };
  reviews: {
    kicker: string;
    outOfFive: string;
    ratingPrefix: string;
    reviewsBold: string;
    locationSuffix: string;
    headline: string;
    description: string;
    card1Title: string;
    card1Sub: string;
    card2Sub: string;
    card3Title: string;
    card3Sub: string;
    ctaButton: string;
  };
  gallery: {
    kicker: string;
    headline: string;
    subtitle: string;
    filters: {
      all: string;
      food: string;
      interior: string;
      celebrations: string;
    };
    categories: {
      food: string;
      interior: string;
      celebrations: string;
    };
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
    plates: Record<
      string,
      {
        title: string;
        caption: string;
      }
    >;
  };
  contact: {
    kicker: string;
    headline: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    getDirections: string;
    callNow: string;
    whatsappChat: string;
    formKicker: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phoneInputPlaceholder: string;
    purposeLabel: string;
    purposes: {
      dineIn: string;
      birthday: string;
      anniversary: string;
      group: string;
      takeaway: string;
    };
    notesLabel: string;
    notesPlaceholder: string;
    errorName: string;
    errorPhone: string;
    readyMsg: string;
    openWhatsAppNow: string;
    submitBtn: string;
  };
  footer: {
    description: string;
    navHeading: string;
    locationHeading: string;
    openMaps: string;
    rightsReserved: string;
    tagline: string;
    whatsappFloat: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationContent> = {
  en: {
    metaTitle: "Black Bird's Cafe — Naroda, Ahmedabad | Cafe & Restaurant",
    nav: {
      home: 'Home',
      about: 'About',
      menu: 'Menu',
      gallery: 'Food Gallery',
      celebrations: 'Celebrations',
      reviews: 'Reviews',
      contact: 'Contact',
      cta: 'Visit & Book',
      ctaMobile: 'Visit & Book Table',
      languageLabel: 'Select language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      businessType: 'Cafe & Restaurant',
      location: 'Naroda, Ahmedabad',
      headlinePrefix: 'Signature Dining & Crafted Celebrations at',
      headlineBrand: "Black Bird's Cafe",
      description:
        'Located at 325, Pearl Villa and Plaza near Shalby Hospital in Naroda, Ahmedabad. Experience oven-fresh pizzas, grilled sandwiches, mocktails, thick shakes, and custom-decorated spaces for birthdays and milestone gatherings.',
      exploreMenu: 'Explore Menu',
      contactUs: 'Contact Us',
      badgePlaza: 'Pearl Villa & Plaza',
      badgeHours: '10 AM – 11 PM',
      cardAddress: '325, Pearl Villa & Plaza, Near Shalby Hospital',
      cardService: 'Dine-in & Takeaway',
      reviewsWord: 'reviews',
      factRatingLabel: 'Stars · 479 Reviews',
      factRatingSub: 'Verified Google Business Rating',
      factHoursSub: 'Monday to Sunday · All Week',
      factLocationTitle: 'Naroda, Ahmedabad',
      factLocationSub: 'Pearl Villa & Plaza · Near Shalby',
      factServicesSub: 'Dine-in · Takeaway · Celebrations',
    },
    about: {
      kicker: '01. About the Cafe',
      headline: 'A Contemporary Dining Destination in the Heart of Naroda',
      para1Prefix: "Black Bird's Cafe",
      para1Body:
        'brings together fresh café favorites, vibrant coolers, and cozy brick-and-canopy seating at 325, Pearl Villa and Plaza, near Shalby Hospital.',
      para2:
        'Step through our winged-emblem glass doors for relaxed afternoon coffees, share freshly baked pizzas and chilled mocktails with friends, pick up a quick takeaway order, or host milestone birthday and anniversary celebrations with accessible pricing (₹1–1,200 per person).',
      imageCaptionLeft: 'Official Entrance · Pearl Villa & Plaza',
      imageCaptionRight: 'Naroda, Ahmedabad',
      insetKicker: "Inside Black Bird's Cafe",
      insetTitle: 'Botanical Canopy, Brick Feature Wall & Celebration Zones',
      insetDesc: 'Thoughtfully styled for casual dining, group hangouts, and private parties.',
      pillar1Title: 'Dine-In Lounge',
      pillar1Desc:
        'Relaxed sofa seating open daily from 10:00 AM to 11:00 PM for meals and long conversations.',
      pillar2Title: 'Fresh Takeaway',
      pillar2Desc:
        'Convenient takeaway packing for pizzas, burgers, sandwiches, wraps, and cold beverages.',
      pillar3Title: 'Private Events',
      pillar3Desc:
        'Custom balloon arches and decorated tables for birthdays, anniversaries, and celebrations.',
    },
    showcase: {
      kicker: '02. Culinary & Beverage Showcase',
      headline: 'Signature Plates & Ten Curated Categories',
      subtitle:
        "Freshly prepared dishes and chilled coolers from the Black Bird's Cafe kitchen, available for Dine-in and Takeaway.",
      filterAll: 'All Offerings',
      filterKitchen: 'Kitchen & Savories',
      filterBeverages: 'Shakes, Coffee & Mocktails',
      browseTitle: 'Browse by Menu Category',
      categoriesCountLabel: 'categories',
      serviceNote: 'Dine-in · Takeaway',
      drinksKicker: 'Beverage Bar · Shakes, Coffee & Mocktails',
      drinksHeadline: 'From Velvety Thick Shakes to Chilled Mint Coolers',
      drinksDesc:
        'Pair your meal or unwind solo with rich blended Thick Shakes, freshly brewed Hot & Cold Coffee, and sparkling citrus Mocktails—served all day from 10:00 AM to 11:00 PM.',
      dishes: {
        'dish-margherita-pizza': {
          title: 'Classic Cheese Margherita Pizza',
          categoryLabel: 'Pizza',
          description: 'Golden crisp crust topped with rich tomato sauce, herbs, and melted mozzarella.',
        },
        'dish-spiced-pizza': {
          title: 'Smoky Onion & Spiced Pizza',
          categoryLabel: 'Pizza',
          description: 'Hand-stretched crust layered with marinated toppings, red onions, and smoky glaze.',
        },
        'dish-grilled-sandwich': {
          title: 'Loaded Cheese Grilled Club Sandwich',
          categoryLabel: 'Sandwiches',
          description: 'Triple-layered toasted sandwich stuffed with creamy cheese, veggies, and sauces.',
        },
        'dish-mint-mocktails': {
          title: 'Chilled Mint & Lime Mojito Coolers',
          categoryLabel: 'Mocktails',
          description: 'Refreshing crushed-ice sparkling mocktails finished with fresh lime and mint.',
        },
        'dish-crispy-dosa': {
          title: 'Golden Crispy Masala Dosa Platter',
          categoryLabel: 'Café Kitchen',
          description: 'Crisp roasted dosa served on banana leaf with coconut and coriander chutneys.',
        },
        'dish-dal-makhani-platter': {
          title: 'Signature Dal Makhani & Platter',
          categoryLabel: 'Restaurant Dining',
          description: 'Slow-simmered creamy black lentils paired with flaky paratha, starters, and dessert.',
        },
      },
      categories: {
        pizza: { name: 'Pizza', subtitle: 'Oven-baked crusts & molten cheese layers', aspectLabel: 'Signature Kitchen' },
        burgers: { name: 'Burgers', subtitle: 'Toasted brioche buns & crisp gourmet patties', aspectLabel: 'House Grill' },
        sandwiches: { name: 'Sandwiches', subtitle: 'Layered grilled club & café-style melts', aspectLabel: 'Artisan Toast' },
        'thick-shakes': { name: 'Thick Shakes', subtitle: 'Velvety blended shakes & dessert pours', aspectLabel: 'Cold Bar' },
        maggi: { name: 'Maggi', subtitle: 'Classic & loaded late-evening comfort bowls', aspectLabel: 'Hot Bowl' },
        pasta: { name: 'Pasta', subtitle: 'Rich creamy alfredo, arrabbiata & baked specials', aspectLabel: 'Warm Kitchen' },
        frankie: { name: 'Frankie', subtitle: 'Spiced wraps seared fresh to order', aspectLabel: 'Street Craft' },
        'chinese-fast-food': { name: 'Chinese / Fast Food', subtitle: 'Wok-tossed starters, platters & café favorites', aspectLabel: 'High-Flame Wok' },
        coffee: { name: 'Coffee', subtitle: 'Hot brews, cold coffees & espresso pours', aspectLabel: 'Espresso Bar' },
        mocktails: { name: 'Mocktails', subtitle: 'Chilled citrus, mint & sparkling coolers', aspectLabel: 'Craft Coolers' },
      },
    },
    menu: {
      kicker: '03. Digital Food & Beverage Menu',
      headline: "Explore the Black Bird's Menu",
      spendPrefix: 'Average spend',
      availableNote: 'Available for Dine-in & Takeaway daily from',
      searchPlaceholder: 'Filter category or dish...',
      searchAria: 'Filter menu items',
      noResultsTitle: 'No matching dishes found',
      noResultsDesc: 'Clear your search query or choose another category above.',
      selectedCategory: 'Selected Category',
      categoryBodyPrefix: 'Prepared fresh to order for Dine-in & Takeaway.',
      categoryBodySuffix:
        "Request today's complete menu & ₹ pricing directly on WhatsApp or by calling our Naroda counter.",
      typicalSpend: 'Typical Spend',
      hoursLabel: 'Hours',
      requestMenuBtn: 'Request Menu',
      callBtn: 'Call',
      whatsappGreeting: "Hello Black Bird's Cafe, please share today's menu and prices for:",
    },
    experience: {
      kicker: '04. The Cafe Experience',
      headline: 'Warm Ambience From Morning Coffee to Late-Evening Dining',
      description:
        "Designed for effortless comfort in Naroda, Black Bird's Cafe features lush hanging botanicals, woven rope partitions, plush sofa seating, and warm vintage Edison lighting—open daily from 10:00 AM to 11:00 PM.",
      dailySchedule: 'Daily Schedule',
      openingDays: 'Monday to Sunday',
      diningFormat: 'Dining Format',
      diningFormatValue: 'Dine-In & Takeaway',
      photos: {
        'exp-brick-lounge': {
          title: 'Signature Brick & Turf Lounge',
          subtitle: 'Signature Brand Wall · Plush Sofas',
        },
        'exp-edison-seating': {
          title: 'Warm Edison Bulb Seating',
          subtitle: 'Cozy Group Tables · Rope Screens',
        },
        'exp-canopy-dining': {
          title: 'Botanical Canopy & Partitions',
          subtitle: 'Semi-Private Cabins · Greenery',
        },
        'exp-macrame-craft': {
          title: 'Handwoven Rope & Leaf Decor',
          subtitle: 'Intimate Dining Nooks',
        },
      },
    },
    celebrations: {
      kicker: '05. Private Gatherings & Celebrations',
      headline: 'Celebrate Every Milestone With Us',
      description:
        "Black Bird's Cafe hosts Birthday Parties, Anniversary Celebrations, Bride-to-Be events, Baby Showers, and All Types of Celebrations with tailored balloon arches, candlelit tables, and curated dining.",
      inquirePrefix: 'Inquire',
      lookbookKicker: 'Celebration Decor Lookbook',
      lookbookTitle: 'Real Themes Styled Inside Our Naroda Lounge',
      viewGalleryLink: 'View Full Gallery →',
      offerings: {
        'birthday-party': {
          title: 'Birthday Party',
          subtitle: 'Balloon Arches, Rose Petals & Private Tables',
          description:
            "Celebrate birthdays at Black Bird's Cafe with custom balloon backdrops, rose-petal aisle styling, neon signage, and curated food platters.",
        },
        anniversary: {
          title: 'Anniversary Celebration',
          subtitle: 'Romantic Heart Arch & Canopy Setting',
          description:
            'Mark anniversaries and special couple evenings with illuminated heart balloon arches, sheer drapes, cozy sofa seating, and dinner until 11:00 PM.',
        },
        'all-celebrations': {
          title: 'All Types of Celebrations',
          subtitle: 'Bride-To-Be, Baby Shower & Milestone Events',
          description:
            'From Bride-to-Be gatherings and Baby Showers to college farewells and family get-togethers, our team customizes setups for every occasion.',
        },
      },
      decor: {
        'decor-pink-gold': {
          title: 'Pastel Pink & Gold Birthday Ring',
          subtitle: 'Neon Happy Birthday · Cozy Lounge Table',
        },
        'decor-black-silver': {
          title: 'Obsidian, Silver & Pearl Cake Setup',
          subtitle: 'Canopy Drapes · Cake Table Styling',
        },
        'decor-ritu-heart': {
          title: 'Custom Foil Letter Heart Arch',
          subtitle: 'Personalized Name & Balloon Clusters',
        },
        'decor-red-black': {
          title: 'Crimson & Matte Black Arch Lounge',
          subtitle: 'Private Corner Seating · Warm Bulbs',
        },
        'decor-white-gold': {
          title: 'Ivory & Metallic Gold Pillar Setup',
          subtitle: 'Group Seating · Elegant Celebration Corner',
        },
        'decor-baby-shower': {
          title: 'Royal Sofa & Baby Shower Backdrop',
          subtitle: 'Blue, White & Gold Balloon Framing',
        },
      },
    },
    reviews: {
      kicker: '06. Guest Rating & Trust',
      outOfFive: '/ 5.0',
      ratingPrefix: 'Verified Google Business Profile rating across',
      reviewsBold: '479 guest reviews',
      locationSuffix: 'in Naroda, Ahmedabad.',
      headline: "Consistently Rated Across Naroda's Dining Community",
      description:
        "Guests visit Black Bird's Cafe for Dine-in meals, quick Takeaway, and evening celebrations—backed by hundreds of verified ratings on Google Maps.",
      card1Title: '479 Google Reviews',
      card1Sub: 'Verified Google Business Profile',
      card2Sub: 'Reported guest spend range',
      card3Title: 'Dine-in & Takeaway',
      card3Sub: 'Open daily until 11:00 PM',
      ctaButton: 'Read Verified Reviews on Google Maps',
    },
    gallery: {
      kicker: '07. Complete Photo Gallery',
      headline: 'Atmosphere, Food & Celebrations',
      subtitle:
        "Explore every photograph from Black Bird's Cafe—tap any photo to open the full-resolution gallery viewer.",
      filters: {
        all: 'All',
        food: 'Food & Drinks',
        interior: 'Cafe Interior & Brand',
        celebrations: 'Celebrations & Decor',
      },
      categories: {
        food: 'Food & Drinks',
        interior: 'Cafe Interior & Brand',
        celebrations: 'Celebrations & Decor',
      },
      closeLightbox: 'Close lightbox',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      plates: {
        'gal-hero-lounge': {
          title: "Black Bird's Cafe Main Lounge",
          caption: 'Signature brick brand wall, warm Edison lighting, botanical canopy, and sofa seating.',
        },
        'gal-entrance-door': {
          title: "Black Bird's Cafe Glass Entrance",
          caption: 'Official winged emblem entrance showcasing celebration bookings and contact details.',
        },
        'gal-margherita': {
          title: 'Golden Cheese Margherita Pizza',
          caption: 'Freshly baked golden crust with bubbling mozzarella and classic tomato sauce.',
        },
        'gal-spiced-pizza': {
          title: 'Smoky Spiced Onion Pizza',
          caption: 'Served hot on wooden peel with melted cheese and crisp red onions.',
        },
        'gal-sandwich': {
          title: 'Grilled Cheese Club Sandwich',
          caption: 'Crisp golden grilled triple-layer sandwich finished with creamy dressing.',
        },
        'gal-mocktails': {
          title: 'Mint & Citrus Mojito Coolers',
          caption: 'Refreshing tall sparkling mocktails garnished with fresh lime slices.',
        },
        'gal-dosa': {
          title: 'Crispy Golden Masala Dosa',
          caption: 'Served over banana leaf with fresh green and coconut chutneys.',
        },
        'gal-dal-makhani': {
          title: 'Dal Makhani & Paratha Platter',
          caption: 'Creamy slow-cooked lentils served alongside laccha paratha, starters, and gulab jamun.',
        },
        'gal-brick-balloons': {
          title: 'Brick Brand Wall & Balloon Framing',
          caption: "Black Bird's Cafe feature wall styled with celebratory white and gold balloons.",
        },
        'gal-edison-sofas': {
          title: 'Warm Edison Bulb Sofa Lounge',
          caption: 'Comfortable cushioned seating beneath hanging foliage and warm vintage bulbs.',
        },
        'gal-canopy-screens': {
          title: 'Canopy & Rope Partition Seating',
          caption: 'Cozy semi-private seating corners separated by woven rope partitions.',
        },
        'gal-macrame-leaf': {
          title: 'Woven Rope & Botanical Detail',
          caption: 'Tactile rope screen craftsmanship and ambient celebration lighting.',
        },
        'gal-birthday-rose': {
          title: 'Rose Petal Birthday Lounge Setup',
          caption: "Full celebration decor with heart balloons, rose petal walkway, and Black Bird's wall.",
        },
        'gal-red-heart': {
          title: 'Crimson Heart Balloon Arch',
          caption: 'Illuminated Happy Birthday neon inside a dramatic red heart arch and sheer drape.',
        },
        'gal-pink-gold-ring': {
          title: 'Pink & Gold Neon Ring Setup',
          caption: 'Pastel balloon ring with glowing Happy Birthday typography and wooden low table.',
        },
        'gal-black-silver': {
          title: 'Black & Silver Birthday Table',
          caption: 'Monochrome silver-and-black balloon arch with sheer canopy and cake presentation.',
        },
        'gal-bride-to-be': {
          title: 'Bride-To-Be Celebration Arch',
          caption: 'Pastel blue and pink balloon circle with shimmering curtain backdrop.',
        },
        'gal-ritu-heart': {
          title: 'Personalized Foil Letter Celebration',
          caption: 'Custom gold letter balloons paired with a vibrant red heart balloon arch.',
        },
        'gal-red-black-lounge': {
          title: 'Red & Black Balloon Lounge Corner',
          caption: 'Cushioned group sofas framed beside a red and black celebration arch.',
        },
        'gal-white-gold': {
          title: 'Ivory & Gold Celebration Seating',
          caption: 'Pearl white and gold balloon columns lining the green turf lounge.',
        },
        'gal-baby-shower': {
          title: 'Baby Shower Sofa & Balloon Backdrop',
          caption: 'Royal carved sofa framed by blue, white, and gold balloons for baby shower celebrations.',
        },
      },
    },
    contact: {
      kicker: '08. Visit & Connect',
      headline: "Find Black Bird's Cafe in Naroda",
      subtitle:
        'Drop in for Dine-in, pick up a Takeaway order, or reserve tables for birthdays and anniversaries.',
      addressLabel: 'Address',
      addressValue:
        '325, Pearl Villa and Plaza, Near Shalby Hospital, Naroda, Ahmedabad, Gujarat 382350, India',
      phoneLabel: 'Direct Phone',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Monday – Sunday, 10:00 AM – 11:00 PM',
      getDirections: 'Get Directions',
      callNow: 'Call Now',
      whatsappChat: 'WhatsApp Chat',
      formKicker: 'Quick Inquiry',
      formTitle: 'Reserve a Table or Plan a Celebration',
      formSubtitle: 'Prepare your message and send directly to our WhatsApp desk',
      nameLabel: 'Your Name *',
      namePlaceholder: 'Enter your name',
      phoneInputLabel: 'Phone Number (Optional)',
      phoneInputPlaceholder: '+91 ...',
      purposeLabel: 'Purpose of Visit',
      purposes: {
        dineIn: 'Table Reservation / Dine-in',
        birthday: 'Birthday Party',
        anniversary: 'Anniversary Celebration',
        group: 'Group Gathering / Celebration',
        takeaway: 'Takeaway Order Inquiry',
      },
      notesLabel: 'Date, Time & Guest Count',
      notesPlaceholder: 'e.g., Saturday 7:30 PM, 6 guests',
      errorName: 'Please enter your name so we can address your inquiry.',
      errorPhone: 'Please enter a valid contact number.',
      readyMsg: "Inquiry ready for Black Bird's Cafe WhatsApp",
      openWhatsAppNow: 'Open WhatsApp Chat Now',
      submitBtn: 'Prepare WhatsApp Inquiry',
    },
    footer: {
      description:
        'Cafe & Restaurant in Naroda, Ahmedabad. Serving freshly crafted dishes, thick shakes, coffees, mocktails, and memorable private celebrations.',
      navHeading: 'Navigation',
      locationHeading: 'Location & Hours',
      openMaps: 'Open in Google Maps',
      rightsReserved: "Black Bird's Cafe. All rights reserved.",
      tagline: 'Dine-in & Takeaway · Naroda, Ahmedabad',
      whatsappFloat: 'WhatsApp',
    },
  },

  gu: {
    metaTitle: "Black Bird's Cafe — નરોડા, અમદાવાદ | કેફે અને રેસ્ટોરન્ટ",
    nav: {
      home: 'હોમ',
      about: 'અમારા વિશે',
      menu: 'મેનુ',
      gallery: 'ફૂડ ગેલેરી',
      celebrations: 'સેલિબ્રેશન',
      reviews: 'રિવ્યુ',
      contact: 'સંપર્ક',
      cta: 'બુક કરો',
      ctaMobile: 'ટેબલ બુક કરો',
      languageLabel: 'ભાષા પસંદ કરો',
      openMenu: 'નેવિગેશન મેનુ ખોલો',
      closeMenu: 'નેવિગેશન મેનુ બંધ કરો',
    },
    hero: {
      businessType: 'કેફે અને રેસ્ટોરન્ટ',
      location: 'નરોડા, અમદાવાદ',
      headlinePrefix: 'શ્રેષ્ઠ ડાઇનિંગ અને ખાસ ઉજવણીનું સ્થળ —',
      headlineBrand: "Black Bird's Cafe",
      description:
        '૩૨૫, પર્લ વિલા એન્ડ પ્લાઝા, શેલ્બી હોસ્પિટલ પાસે, નરોડા, અમદાવાદ ખાતે આવેલું. અહીં તાજા પિઝા, ગ્રિલ્ડ સેન્ડવિચ, મોકટેલ્સ, થીક શેક્સ અને બર્થડે કે એનિવર્સરી જેવી ખાસ ઉજવણી માટે સુંદર સજાવટનો આનંદ માણો.',
      exploreMenu: 'મેનુ જુઓ',
      contactUs: 'સંપર્ક કરો',
      badgePlaza: 'પર્લ વિલા એન્ડ પ્લાઝા',
      badgeHours: 'સવારે ૧૦ – રાત્રે ૧૧',
      cardAddress: '૩૨૫, પર્લ વિલા એન્ડ પ્લાઝા, શેલ્બી હોસ્પિટલ પાસે',
      cardService: 'ડાઇન-ઇન અને ટેકઅવે',
      reviewsWord: 'રિવ્યુ',
      factRatingLabel: 'સ્ટાર્સ · ૪૭૯ રિવ્યુ',
      factRatingSub: 'વેરિફાઇડ ગૂગલ બિઝનેસ રેટિંગ',
      factHoursSub: 'સોમવાર થી રવિવાર · દરરોજ ખુલ્લું',
      factLocationTitle: 'નરોડા, અમદાવાદ',
      factLocationSub: 'પર્લ વિલા એન્ડ પ્લાઝા · શેલ્બી પાસે',
      factServicesSub: 'ડાઇન-ઇન · ટેકઅવે · સેલિબ્રેશન',
    },
    about: {
      kicker: '૦૧. કેફે વિશે',
      headline: 'નરોડાના હૃદયમાં આધુનિક ડાઇનિંગ અને આરામદાયક વાતાવરણ',
      para1Prefix: "Black Bird's Cafe",
      para1Body:
        'નરોડામાં શેલ્બી હોસ્પિટલ પાસે ૩૨૫, પર્લ વિલા એન્ડ પ્લાઝા ખાતે તાજા કેફે વ્યંજનો, ઠંડા પીણાં અને આકર્ષક ઈંટ-દિવાલ તથા હરિયાળી સીટિંગ સાથે સુંદર અનુભવ પ્રદાન કરે છે.',
      para2:
        'બપોરની કોફી હોય, મિત્રો સાથે પિઝા અને મોકટેલ્સની મજા માણવી હોય, ઝડપી ટેકઅવે ઓર્ડર લેવો હોય કે બર્થડે અને એનિવર્સરી પાર્ટી ઉજવવી હોય — દરેક મુલાકાત સુખદ સેવા અને વ્યાજબી કિંમત (₹૧–૧,૨૦૦ પ્રતિ વ્યક્તિ) સાથે ખાસ બને છે.',
      imageCaptionLeft: 'મુખ્ય પ્રવેશદ્વાર · પર્લ વિલા એન્ડ પ્લાઝા',
      imageCaptionRight: 'નરોડા, અમદાવાદ',
      insetKicker: "Black Bird's Cafe ની અંદર",
      insetTitle: 'હરિયાળી છત, બ્રિક વોલ અને ખાસ સેલિબ્રેશન ઝોન',
      insetDesc: 'આરામદાયક ડાઇનિંગ, ગ્રુપ મીટઅપ અને પ્રાઇવેટ પાર્ટીઓ માટે સુંદર રીતે તૈયાર.',
      pillar1Title: 'ડાઇન-ઇન લાઉન્જ',
      pillar1Desc: 'દરરોજ સવારે ૧૦:૦૦ થી રાત્રે ૧૧:૦૦ સુધી પરિવાર અને મિત્રો માટે આરામદાયક સોફા સીટિંગ.',
      pillar2Title: 'તાજું ટેકઅવે',
      pillar2Desc: 'પિઝા, બર્ગર, સેન્ડવિચ, રેપ્સ અને ઠંડા પીણાં માટે ઝડપી અને સ્વચ્છ ટેકઅવે પેકિંગ.',
      pillar3Title: 'પ્રાઇવેટ ઇવેન્ટ્સ',
      pillar3Desc: 'બર્થડે પાર્ટી, એનિવર્સરી અને ખાસ પ્રસંગો માટે કસ્ટમ બલૂન ડેકોરેશન અને ટેબલ વ્યવસ્થા.',
    },
    showcase: {
      kicker: '૦૨. ફૂડ અને બેવરેજ શોકેસ',
      headline: 'સિગ્નેચર વાનગીઓ અને ૧૦ ખાસ કેટેગરીઝ',
      subtitle:
        "Black Bird's Cafe ના રસોડામાંથી તાજી બનેલી વાનગીઓ અને ઠંડા પીણાં — ડાઇન-ઇન અને ટેકઅવે માટે ઉપલબ્ધ.",
      filterAll: 'તમામ વાનગીઓ',
      filterKitchen: 'કિચન અને સ્નેક્સ',
      filterBeverages: 'શેક્સ, કોફી અને મોકટેલ્સ',
      browseTitle: 'મેનુ કેટેગરી મુજબ જુઓ',
      categoriesCountLabel: 'કેટેગરીઝ',
      serviceNote: 'ડાઇન-ઇન · ટેકઅવે',
      drinksKicker: 'બેવરેજ બાર · શેક્સ, કોફી અને મોકટેલ્સ',
      drinksHeadline: 'ક્રીમી થીક શેક્સથી લઈને રિફ્રેશિંગ મિન્ટ કૂલર્સ સુધી',
      drinksDesc:
        'સવારે ૧૦:૦૦ થી રાત્રે ૧૧:૦૦ સુધી તમારા ભોજન સાથે માણો થીક શેક્સ, ગરમ અને કોલ્ડ કોફી તથા સ્પાર્કલિંગ મોકટેલ્સ.',
      dishes: {
        'dish-margherita-pizza': {
          title: 'ક્લાસિક ચીઝ માર્ગરીટા પિઝા',
          categoryLabel: 'પિઝા',
          description: 'ક્રિસ્પી ગોલ્ડન ક્રસ્ટ પર ટામેટાની ચટણી, હર્બ્સ અને ભરપૂર મોઝેરેલા ચીઝ.',
        },
        'dish-spiced-pizza': {
          title: 'સ્મોકી ઓનિયન અને સ્પાઈસ્ડ પિઝા',
          categoryLabel: 'પિઝા',
          description: 'તાજા ક્રસ્ટ પર મેરીનેટેડ ટોપિંગ્સ, લાલ ડુંગળી અને સ્મોકી ફ્લેવર સાથે.',
        },
        'dish-grilled-sandwich': {
          title: 'લોડેડ ચીઝ ગ્રિલ્ડ ક્લબ સેન્ડવિચ',
          categoryLabel: 'સેન્ડવિચ',
          description: 'ક્રીમી ચીઝ, તાજા શાકભાજી અને સોસથી ભરેલી થ્રી-લેયર ગ્રિલ્ડ સેન્ડવિચ.',
        },
        'dish-mint-mocktails': {
          title: 'ચિલ્ડ મિન્ટ અને લાઈમ મોજીતો કૂલર્સ',
          categoryLabel: 'મોકટેલ્સ',
          description: 'તાજા લીંબુ અને ફુદીના સાથે ક્રશ્ડ-આઇસ સ્પાર્કલિંગ મોકટેલ્સ.',
        },
        'dish-crispy-dosa': {
          title: 'ગોલ્ડન ક્રિસ્પી મસાલા ઢોસા પ્લેટર',
          categoryLabel: 'કેફે કિચન',
          description: 'કેળાના પાન પર કોપરાની અને લીલી ચટણી સાથે પીરસાતો ક્રિસ્પી ઢોસા.',
        },
        'dish-dal-makhani-platter': {
          title: 'સિગ્નેચર દાળ મખની અને પ્લેટર',
          categoryLabel: 'રેસ્ટોરન્ટ ડાઇનિંગ',
          description: 'ધીમા તાપે બનેલી ક્રીમી દાળ મખની સાથે લચ્છા પરાઠા, સ્ટાર્ટર્સ અને ગુલાબ જાંબુ.',
        },
      },
      categories: {
        pizza: { name: 'પિઝા', subtitle: 'ઓવન-બેક્ડ ક્રસ્ટ અને મેલ્ટેડ ચીઝ લેયર્સ', aspectLabel: 'સિગ્નેચર કિચન' },
        burgers: { name: 'બર્ગર', subtitle: 'ટોસ્ટેડ બન્સ અને ક્રિસ્પી ગોર્મેટ પેટીસ', aspectLabel: 'હાઉસ ગ્રિલ' },
        sandwiches: { name: 'સેન્ડવિચ', subtitle: 'લેયર્ડ ગ્રિલ્ડ ક્લબ અને ચીઝ મેલ્ટ્સ', aspectLabel: 'આર્ટિસન ટોસ્ટ' },
        'thick-shakes': { name: 'થીક શેક્સ', subtitle: 'ઘટ્ટ અને ક્રીમી બ્લેન્ડેડ શેક્સ', aspectLabel: 'કોલ્ડ બાર' },
        maggi: { name: 'મેગી', subtitle: 'ક્લાસિક અને ચીઝ લોડેડ ગરમ બાઉલ્સ', aspectLabel: 'હોટ બાઉલ' },
        pasta: { name: 'પાસ્તા', subtitle: 'ક્રીમી આલ્ફ્રેડો, અરાબિયાટા અને બેક્ડ પાસ્તા', aspectLabel: 'વોર્મ કિચન' },
        frankie: { name: 'ફ્રેન્કી', subtitle: 'ગરમાગરમ મસાલેદાર તાજા રોલ્સ', aspectLabel: 'સ્ટ્રીટ ક્રાફ્ટ' },
        'chinese-fast-food': { name: 'ચાઇનીઝ / ફાસ્ટ ફૂડ', subtitle: 'વોક-ટોસ્ડ સ્ટાર્ટર્સ અને કેફે સ્પેશિયલ્સ', aspectLabel: 'હાઇ-ફ્લેમ વોક' },
        coffee: { name: 'કોફી', subtitle: 'હોટ બ્રૂઝ, કોલ્ડ કોફી અને એસ્પ્રેસો', aspectLabel: 'એસ્પ્રેસો બાર' },
        mocktails: { name: 'મોકટેલ્સ', subtitle: 'તાજા લીંબુ, ફુદીના અને સ્પાર્કલિંગ કૂલર્સ', aspectLabel: 'ક્રાફ્ટ કૂલર્સ' },
      },
    },
    menu: {
      kicker: '૦૩. ડિજિટલ ફૂડ અને બેવરેજ મેનુ',
      headline: "Black Bird's મેનુ જુઓ",
      spendPrefix: 'સરેરાશ ખર્ચ',
      availableNote: 'ડાઇન-ઇન અને ટેકઅવે માટે દરરોજ ઉપલબ્ધ:',
      searchPlaceholder: 'કેટેગરી અથવા વાનગી શોધો...',
      searchAria: 'મેનુ વાનગીઓ શોધો',
      noResultsTitle: 'કોઈ મેળ ખાતી વાનગી મળી નથી',
      noResultsDesc: 'તમારી શોધ સાફ કરો અથવા ઉપરથી બીજી કેટેગરી પસંદ કરો.',
      selectedCategory: 'પસંદ કરેલી કેટેગરી',
      categoryBodyPrefix: 'ડાઇન-ઇન અને ટેકઅવે માટે તાજું તૈયાર કરવામાં આવે છે.',
      categoryBodySuffix:
        'આજનું સંપૂર્ણ મેનુ અને ₹ કિંમત જાણવા WhatsApp પર મેસેજ કરો અથવા અમારા નરોડા કાઉન્ટર પર કોલ કરો.',
      typicalSpend: 'અંદાજિત ખર્ચ',
      hoursLabel: 'સમય',
      requestMenuBtn: 'મેનુ મંગાવો',
      callBtn: 'કોલ કરો',
      whatsappGreeting: "નમસ્તે Black Bird's Cafe, કૃપા કરીને આ કેટેગરીનું આજનું મેનુ અને ભાવ મોકલો:",
    },
    experience: {
      kicker: '૦૪. કેફેનો અનુભવ',
      headline: 'સવારની કોફીથી રાત્રિના ભોજન સુધી હૂંફાળું વાતાવરણ',
      description:
        "નરોડામાં આરામદાયક સમય વિતાવવા માટે બનાવાયેલું Black Bird's Cafe સુંદર હરિયાળી, રોપ પાર્ટીશન, સોફા સીટિંગ અને વિન્ટેજ એડિસન લાઇટિંગ સાથે દરરોજ સવારે ૧૦:૦૦ થી રાત્રે ૧૧:૦૦ સુધી ખુલ્લું રહે છે.",
      dailySchedule: 'દૈનિક સમય',
      openingDays: 'સોમવાર થી રવિવાર',
      diningFormat: 'સેવા પ્રકાર',
      diningFormatValue: 'ડાઇન-ઇન અને ટેકઅવે',
      photos: {
        'exp-brick-lounge': {
          title: 'સિગ્નેચર બ્રિક અને ટર્ફ લાઉન્જ',
          subtitle: 'બ્રાન્ડ વોલ · આરામદાયક સોફા',
        },
        'exp-edison-seating': {
          title: 'વોર્મ એડિસન બલ્બ સીટિંગ',
          subtitle: 'ગ્રુપ ટેબલ્સ · રોપ સ્ક્રીન',
        },
        'exp-canopy-dining': {
          title: 'બોટનિકલ કેનોપી અને પાર્ટીશન',
          subtitle: 'સેમી-પ્રાઇવેટ કેબિન્સ · હરિયાળી',
        },
        'exp-macrame-craft': {
          title: 'હેન્ડવોવન રોપ અને લીફ ડેકોર',
          subtitle: 'શાંત અને સુંદર સીટિંગ કોર્નર',
        },
      },
    },
    celebrations: {
      kicker: '૦૫. પ્રાઇવેટ ગેધરિંગ અને સેલિબ્રેશન',
      headline: 'દરેક ખાસ પ્રસંગ અમારી સાથે ઉજવો',
      description:
        "Black Bird's Cafe ખાતે બર્થડે પાર્ટી, એનિવર્સરી સેલિબ્રેશન, બ્રાઇડ-ટુ-બી, બેબી શાવર અને તમામ પ્રકારની ઉજવણીઓ માટે સુંદર બલૂન આર્ચ, કેન્ડલલાઇટ ટેબલ અને ખાસ મેનુની સુવિધા ઉપલબ્ધ છે.",
      inquirePrefix: 'પૂછપરછ',
      lookbookKicker: 'સેલિબ્રેશન ડેકોર લુકબુક',
      lookbookTitle: 'અમારા નરોડા લાઉન્જમાં તૈયાર થયેલી રિયલ થીમ્સ',
      viewGalleryLink: 'પૂરી ગેલેરી જુઓ →',
      offerings: {
        'birthday-party': {
          title: 'બર્થડે પાર્ટી',
          subtitle: 'બલૂન આર્ચ, રોઝ પેટલ્સ અને પ્રાઇવેટ ટેબલ',
          description:
            "Black Bird's Cafe માં કસ્ટમ બલૂન બેકડ્રોપ, ગુલાબની પાંખડીઓની સજાવટ, નિયોન સાઇન અને ખાસ ફૂડ પ્લેટર સાથે જન્મદિવસની યાદગાર ઉજવણી કરો.",
        },
        anniversary: {
          title: 'એનિવર્સરી સેલિબ્રેશન',
          subtitle: 'રોમેન્ટિક હાર્ટ આર્ચ અને કેનોપી સેટઅપ',
          description:
            'રાત્રે ૧૧:૦૦ વાગ્યા સુધી લાઇટિંગ હાર્ટ બલૂન આર્ચ, શિયર ડ્રેપ્સ અને આરામદાયક સોફા સીટિંગ સાથે એનિવર્સરીની ખાસ સાંજ ઉજવો.',
        },
        'all-celebrations': {
          title: 'તમામ પ્રકારની ઉજવણીઓ',
          subtitle: 'બ્રાઇડ-ટુ-બી, બેબી શાવર અને ખાસ પ્રસંગો',
          description:
            'બ્રાઇડ-ટુ-બી, બેબી શાવર, કોલેજ ફેરવેલ કે ફેમિલી ગેટ-ટુગેધર — અમારી ટીમ દરેક પ્રસંગ અનુસાર સુંદર સજાવટ તૈયાર કરે છે.',
        },
      },
      decor: {
        'decor-pink-gold': {
          title: 'પેસ્ટલ પિંક અને ગોલ્ડ બર્થડે રિંગ',
          subtitle: 'નિયોન હેપ્પી બર્થડે · લાઉન્જ ટેબલ',
        },
        'decor-black-silver': {
          title: 'બ્લેક, સિલ્વર અને પર્લ કેક સેટઅપ',
          subtitle: 'કેનોપી ડ્રેપ્સ · કેક ટેબલ સ્ટાઇલિંગ',
        },
        'decor-ritu-heart': {
          title: 'કસ્ટમ ફોઇલ લેટર હાર્ટ આર્ચ',
          subtitle: 'પર્સનલાઇઝ્ડ નામ અને બલૂન ક્લસ્ટર',
        },
        'decor-red-black': {
          title: 'રેડ અને મેટ બ્લેક આર્ચ લાઉન્જ',
          subtitle: 'પ્રાઇવેટ કોર્નર સીટિંગ · વોર્મ લાઇટ્સ',
        },
        'decor-white-gold': {
          title: 'વ્હાઇટ અને ગોલ્ડ પિલર સેટઅપ',
          subtitle: 'ગ્રુપ સીટિંગ · એલિગન્ટ સેલિબ્રેશન',
        },
        'decor-baby-shower': {
          title: 'રોયલ સોફા અને બેબી શાવર બેકડ્રોપ',
          subtitle: 'બ્લુ, વ્હાઇટ અને ગોલ્ડ બલૂન ફ્રેમિંગ',
        },
      },
    },
    reviews: {
      kicker: '૦૬. ગ્રાહક રેટિંગ અને વિશ્વાસ',
      outOfFive: '/ ૫.૦',
      ratingPrefix: 'નરોડા, અમદાવાદમાં વેરિફાઇડ ગૂગલ બિઝનેસ પ્રોફાઇલ રેટિંગ —',
      reviewsBold: '૪૭૯ ગ્રાહક રિવ્યુ',
      locationSuffix: 'ના આધારે.',
      headline: 'નરોડાના ફૂડ લવર્સમાં સતત વિશ્વસનીય રેટિંગ',
      description:
        "મહેમાનો Black Bird's Cafe ની મુલાકાત ડાઇન-ઇન, ઝડપી ટેકઅવે અને ખાસ ઉજવણીઓ માટે લે છે — જેને ગૂગલ મેપ્સ પર સેંકડો રિવ્યુનું સમર્થન મળ્યું છે.",
      card1Title: '૪૭૯ ગૂગલ રિવ્યુ',
      card1Sub: 'વેરિફાઇડ ગૂગલ બિઝનેસ પ્રોફાઇલ',
      card2Sub: 'ગ્રાહકો દ્વારા જણાવેલ ખર્ચ શ્રેણી',
      card3Title: 'ડાઇન-ઇન અને ટેકઅવે',
      card3Sub: 'દરરોજ રાત્રે ૧૧:૦૦ સુધી ખુલ્લું',
      ctaButton: 'ગૂગલ મેપ્સ પર રિવ્યુ વાંચો',
    },
    gallery: {
      kicker: '૦૭. સંપૂર્ણ ફોટો ગેલેરી',
      headline: 'વાતાવરણ, વાનગીઓ અને ઉજવણીઓ',
      subtitle:
        "Black Bird's Cafe ના દરેક ફોટોગ્રાફ જુઓ — ફુલ-સ્ક્રીન વ્યૂ ખોલવા કોઈપણ ફોટા પર ક્લિક કરો.",
      filters: {
        all: 'બધા ફોટા',
        food: 'ફૂડ અને ડ્રિંક્સ',
        interior: 'કેફે ઇન્ટિરિયર અને બ્રાન્ડ',
        celebrations: 'સેલિબ્રેશન અને ડેકોર',
      },
      categories: {
        food: 'ફૂડ અને ડ્રિંક્સ',
        interior: 'કેફે ઇન્ટિરિયર અને બ્રાન્ડ',
        celebrations: 'સેલિબ્રેશન અને ડેકોર',
      },
      closeLightbox: 'લાઇટબોક્સ બંધ કરો',
      prevImage: 'પાછલો ફોટો',
      nextImage: 'આગળનો ફોટો',
      plates: {
        'gal-hero-lounge': {
          title: "Black Bird's Cafe મુખ્ય લાઉન્જ",
          caption: 'બ્રિક બ્રાન્ડ વોલ, વોર્મ એડિસન લાઇટિંગ, હરિયાળી છત અને સોફા સીટિંગ.',
        },
        'gal-entrance-door': {
          title: "Black Bird's Cafe ગ્લાસ એન્ટ્રન્સ",
          caption: 'સત્તાવાર વિંગ્ડ લોગો સાથે પ્રવેશદ્વાર અને સેલિબ્રેશન વિગતો.',
        },
        'gal-margherita': {
          title: 'ગોલ્ડન ચીઝ માર્ગરીટા પિઝા',
          caption: 'તાજા બેક્ડ ગોલ્ડન ક્રસ્ટ સાથે ભરપૂર મોઝેરેલા ચીઝ.',
        },
        'gal-spiced-pizza': {
          title: 'સ્મોકી સ્પાઈસ્ડ ઓનિયન પિઝા',
          caption: 'વુડન બોર્ડ પર ગરમાગરમ મેલ્ટેડ ચીઝ અને ક્રિસ્પી ડુંગળી સાથે.',
        },
        'gal-sandwich': {
          title: 'ગ્રિલ્ડ ચીઝ ક્લબ સેન્ડવિચ',
          caption: 'ક્રીમી ડ્રેસિંગ સાથે ગોલ્ડન ગ્રિલ્ડ થ્રી-લેયર સેન્ડવિચ.',
        },
        'gal-mocktails': {
          title: 'મિન્ટ અને લાઈમ મોજીતો કૂલર્સ',
          caption: 'તાજા લીંબુની સ્લાઇસ સાથે ઠંડા સ્પાર્કલિંગ મોકટેલ્સ.',
        },
        'gal-dosa': {
          title: 'ક્રિસ્પી ગોલ્ડન મસાલા ઢોસા',
          caption: 'કેળાના પાન પર તાજી કોપરાની અને લીલી ચટણી સાથે.',
        },
        'gal-dal-makhani': {
          title: 'દાળ મખની અને પરાઠા પ્લેટર',
          caption: 'ક્રીમી દાળ મખની સાથે લચ્છા પરાઠા, સ્ટાર્ટર્સ અને ગુલાબ જાંબુ.',
        },
        'gal-brick-balloons': {
          title: 'બ્રિક બ્રાન્ડ વોલ અને બલૂન સજાવટ',
          caption: "સફેદ અને ગોલ્ડ બલૂન્સ સાથે સજાવેલી Black Bird's Cafe ની ખાસ દિવાલ.",
        },
        'gal-edison-sofas': {
          title: 'વોર્મ એડિસન બલ્બ સોફા લાઉન્જ',
          caption: 'વિન્ટેજ લાઇટ્સ અને હરિયાળી નીચે આરામદાયક સોફા સીટિંગ.',
        },
        'gal-canopy-screens': {
          title: 'કેનોપી અને રોપ પાર્ટીશન સીટિંગ',
          caption: 'વણેલા રોપ સ્ક્રીનથી અલગ કરેલા આરામદાયક સીટિંગ કોર્નર.',
        },
        'gal-macrame-leaf': {
          title: 'રોપ અને બોટનિકલ ડેકોર ડિટેલ',
          caption: 'રોપ પાર્ટીશન કારીગરી અને હૂંફાળું લાઇટિંગ વાતાવરણ.',
        },
        'gal-birthday-rose': {
          title: 'રોઝ પેટલ બર્થડે લાઉન્જ સેટઅપ',
          caption: "હાર્ટ બલૂન્સ, ગુલાબની પાંખડીઓ અને Black Bird's વોલ સાથે સજાવટ.",
        },
        'gal-red-heart': {
          title: 'ક્રિમસન હાર્ટ બલૂન આર્ચ',
          caption: 'લાલ હાર્ટ બલૂન આર્ચમાં ગ્લોઇંગ હેપ્પી બર્થડે નિયોન અને શિયર ડ્રેપ.',
        },
        'gal-pink-gold-ring': {
          title: 'પિંક અને ગોલ્ડ નિયોન રિંગ સેટઅપ',
          caption: 'પેસ્ટલ બલૂન રિંગ સાથે હેપ્પી બર્થડે સાઇન અને લો વુડન ટેબલ.',
        },
        'gal-black-silver': {
          title: 'બ્લેક અને સિલ્વર બર્થડે ટેબલ',
          caption: 'બ્લેક-સિલ્વર બલૂન આર્ચ, શિયર કેનોપી અને કેક પ્રેઝન્ટેશન.',
        },
        'gal-bride-to-be': {
          title: 'બ્રાઇડ-ટુ-બી સેલિબ્રેશન આર્ચ',
          caption: 'શિમર કર્ટેન બેકડ્રોપ સાથે પિંક અને બ્લુ બલૂન સર્કલ.',
        },
        'gal-ritu-heart': {
          title: 'પર્સનલાઇઝ્ડ ફોઇલ લેટર સેલિબ્રેશન',
          caption: 'લાલ હાર્ટ આર્ચ સાથે કસ્ટમ ગોલ્ડ લેટર બલૂન્સ.',
        },
        'gal-red-black-lounge': {
          title: 'રેડ અને બ્લેક બલૂન લાઉન્જ કોર્નર',
          caption: 'રેડ-બ્લેક સેલિબ્રેશન આર્ચ પાસે ગ્રુપ સોફા સીટિંગ.',
        },
        'gal-white-gold': {
          title: 'વ્હાઇટ અને ગોલ્ડ સેલિબ્રેશન સીટિંગ',
          caption: 'ગ્રીન ટર્ફ લાઉન્જમાં પર્લ વ્હાઇટ અને ગોલ્ડ બલૂન કોલમ્સ.',
        },
        'gal-baby-shower': {
          title: 'બેબી શાવર સોફા અને બલૂન બેકડ્રોપ',
          caption: 'બ્લુ, વ્હાઇટ અને ગોલ્ડ બલૂન્સ સાથે રોયલ સોફા બેબી શાવર સેટઅપ.',
        },
      },
    },
    contact: {
      kicker: '૦૮. મુલાકાત અને સંપર્ક',
      headline: "નરોડામાં Black Bird's Cafe ની મુલાકાત લો",
      subtitle:
        'ડાઇન-ઇન, ટેકઅવે ઓર્ડર અથવા બર્થડે અને એનિવર્સરી ટેબલ બુકિંગ માટે આજે જ સંપર્ક કરો.',
      addressLabel: 'સરનામું',
      addressValue:
        '૩૨૫, પર્લ વિલા એન્ડ પ્લાઝા, શેલ્બી હોસ્પિટલ પાસે, નરોડા, અમદાવાદ, ગુજરાત ૩૮૨૩૫૦, ભારત',
      phoneLabel: 'ફોન નંબર',
      hoursLabel: 'ખુલ્લા રહેવાનો સમય',
      hoursValue: 'સોમવાર – રવિવાર, સવારે ૧૦:૦૦ – રાત્રે ૧૧:૦૦',
      getDirections: 'રસ્તો જુઓ (Maps)',
      callNow: 'કોલ કરો',
      whatsappChat: 'WhatsApp ચેટ',
      formKicker: 'ઝડપી પૂછપરછ',
      formTitle: 'ટેબલ રિઝર્વ કરો અથવા ઉજવણી પ્લાન કરો',
      formSubtitle: 'તમારો સંદેશ તૈયાર કરીને સીધો અમારા WhatsApp નંબર પર મોકલો',
      nameLabel: 'તમારું નામ *',
      namePlaceholder: 'તમારું નામ લખો',
      phoneInputLabel: 'ફોન નંબર (વૈકલ્પિક)',
      phoneInputPlaceholder: '+91 ...',
      purposeLabel: 'મુલાકાતનો હેતુ',
      purposes: {
        dineIn: 'ટેબલ રિઝર્વેશન / ડાઇન-ઇન',
        birthday: 'બર્થડે પાર્ટી',
        anniversary: 'એનિવર્સરી સેલિબ્રેશન',
        group: 'ગ્રુપ ગેધરિંગ / ઉજવણી',
        takeaway: 'ટેકઅવે ઓર્ડર પૂછપરછ',
      },
      notesLabel: 'તારીખ, સમય અને મહેમાનોની સંખ્યા',
      notesPlaceholder: 'દા.ત., શનિવાર સાંજે ૭:૩૦ વાગ્યે, ૬ મહેમાનો',
      errorName: 'કૃપા કરીને તમારું નામ લખો જેથી અમે તમારી પૂછપરછ નોંધી શકીએ.',
      errorPhone: 'કૃપા કરીને માન્ય ફોન નંબર દાખલ કરો.',
      readyMsg: "Black Bird's Cafe WhatsApp માટે પૂછપરછ તૈયાર છે",
      openWhatsAppNow: 'હવે WhatsApp ચેટ ખોલો',
      submitBtn: 'WhatsApp પૂછપરછ તૈયાર કરો',
    },
    footer: {
      description:
        'નરોડા, અમદાવાદમાં કેફે અને રેસ્ટોરન્ટ. તાજા વ્યંજનો, થીક શેક્સ, કોફી, મોકટેલ્સ અને યાદગાર પ્રાઇવેટ ઉજવણીઓનું સ્થળ.',
      navHeading: 'નેવિગેશન',
      locationHeading: 'સ્થળ અને સમય',
      openMaps: 'ગૂગલ મેપ્સમાં ખોલો',
      rightsReserved: "Black Bird's Cafe. સર્વ હક અનામત.",
      tagline: 'ડાઇન-ઇન અને ટેકઅવે · નરોડા, અમદાવાદ',
      whatsappFloat: 'WhatsApp',
    },
  },

  hi: {
    metaTitle: "Black Bird's Cafe — नरोदा, अहमदाबाद | कैफ़े और रेस्टोरेंट",
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      menu: 'मेनू',
      gallery: 'फूड गैलरी',
      celebrations: 'सेलिब्रेशन',
      reviews: 'समीक्षाएं',
      contact: 'संपर्क',
      cta: 'बुक करें',
      ctaMobile: 'टेबल बुक करें',
      languageLabel: 'भाषा चुनें',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
    },
    hero: {
      businessType: 'कैफ़े और रेस्टोरेंट',
      location: 'नरोदा, अहमदाबाद',
      headlinePrefix: 'शानदार डाइनिंग और यादगार जश्न का स्थान —',
      headlineBrand: "Black Bird's Cafe",
      description:
        '325, पर्ल विला एंड प्लाज़ा, शेल्बी हॉस्पिटल के पास, नरोदा, अहमदाबाद में स्थित। ताज़े पिज़्ज़ा, ग्रिल्ड सैंडविच, मॉकटेल्स, थिक शेक्स और जन्मदिन व सालगिरह के खूबसूरत सजावट वाले आयोजनों का आनंद लें।',
      exploreMenu: 'मेनू देखें',
      contactUs: 'संपर्क करें',
      badgePlaza: 'पर्ल विला एंड प्लाज़ा',
      badgeHours: 'सुबह 10 – रात 11',
      cardAddress: '325, पर्ल विला एंड प्लाज़ा, शेल्बी हॉस्पिटल के पास',
      cardService: 'डाइन-इन और टेकअवे',
      reviewsWord: 'समीक्षाएं',
      factRatingLabel: 'स्टार्स · 479 समीक्षाएं',
      factRatingSub: 'वेरिफ़ाइड गूगल बिज़नेस रेटिंग',
      factHoursSub: 'सोमवार से रविवार · प्रतिदिन खुला',
      factLocationTitle: 'नरोदा, अहमदाबाद',
      factLocationSub: 'पर्ल विला एंड प्लाज़ा · शेल्बी के पास',
      factServicesSub: 'डाइन-इन · टेकअवे · सेलिब्रेशन',
    },
    about: {
      kicker: '01. कैफ़े के बारे में',
      headline: 'नरोदा के केंद्र में आधुनिक डाइनिंग और सुकून भरा माहौल',
      para1Prefix: "Black Bird's Cafe",
      para1Body:
        'नरोदा में शेल्बी हॉस्पिटल के पास 325, पर्ल विला एंड प्लाज़ा में ताज़े कैफ़े व्यंजन, रिफ्रेशिंग ड्रिंक्स और हरियाली व ब्रिक-वॉल के साथ आरामदायक सिटिंग अनुभव प्रदान करता है।',
      para2:
        'दोपहर की कॉफ़ी हो, दोस्तों के साथ ओवन-फ्रेश पिज़्ज़ा और चिल्ड मॉकटेल्स का मज़ा लेना हो, टेकअवे ऑर्डर पिक करना हो या बर्थडे व एनिवर्सरी सेलिब्रेट करना हो — हर विज़िट आत्मीय सेवा और किफ़ायती कीमत (₹1–1,200 प्रति व्यक्ति) के साथ खास बनती है।',
      imageCaptionLeft: 'मुख्य प्रवेश द्वार · पर्ल विला एंड प्लाज़ा',
      imageCaptionRight: 'नरोदा, अहमदाबाद',
      insetKicker: "Black Bird's Cafe के अंदर",
      insetTitle: 'बॉटैनिकल कैनोपी, ब्रिक फीचर वॉल और सेलिब्रेशन ज़ोन',
      insetDesc: 'कैज़ुअल डाइनिंग, ग्रुप मीटअप और प्राइवेट पार्टियों के लिए खूबसूरती से सजाया गया।',
      pillar1Title: 'डाइन-इन लाउंज',
      pillar1Desc: 'प्रतिदिन सुबह 10:00 से रात 11:00 बजे तक भोजन और लंबी बातचीत के लिए आरामदायक सोफ़ा सिटिंग।',
      pillar2Title: 'ताज़ा टेकअवे',
      pillar2Desc: 'पिज़्ज़ा, बर्गर, सैंडविच, रैप्स और कोल्ड बेवरेज के लिए तेज़ और सुरक्षित टेकअवे पैकिंग।',
      pillar3Title: 'प्राइवेट इवेंट्स',
      pillar3Desc: 'जन्मदिन, सालगिरह और खास अवसरों के लिए कस्टम बलून आर्च और डेकोरेटेड टेबल व्यवस्था।',
    },
    showcase: {
      kicker: '02. फ़ूड और बेवरेज शोकेस',
      headline: 'सिग्नेचर व्यंजन और 10 विशेष श्रेणियां',
      subtitle:
        "Black Bird's Cafe की रसोई से ताज़ा बने व्यंजन और चिल्ड कूलर्स — डाइन-इन और टेकअवे दोनों के लिए उपलब्ध।",
      filterAll: 'सभी व्यंजन',
      filterKitchen: 'किचन और स्नैक्स',
      filterBeverages: 'शेक्स, कॉफ़ी और मॉकटेल्स',
      browseTitle: 'मेनू श्रेणी के अनुसार देखें',
      categoriesCountLabel: 'श्रेणियां',
      serviceNote: 'डाइन-इन · टेकअवे',
      drinksKicker: 'बेवरेज बार · शेक्स, कॉफ़ी और मॉकटेल्स',
      drinksHeadline: 'क्रीमी थिक शेक्स से लेकर चिल्ड मिंट कूलर्स तक',
      drinksDesc:
        'सुबह 10:00 से रात 11:00 बजे तक अपने भोजन के साथ आनंद लें गाढ़े थिक शेक्स, हॉट व कोल्ड कॉफ़ी और स्पार्कलिंग मॉकटेल्स का।',
      dishes: {
        'dish-margherita-pizza': {
          title: 'क्लासिक चीज़ मार्गरिटा पिज़्ज़ा',
          categoryLabel: 'पिज़्ज़ा',
          description: 'सुनहरे क्रिस्पी क्रस्ट पर रिच टोमैटो सॉस, हर्ब्स और पिघला हुआ मोज़रेला चीज़।',
        },
        'dish-spiced-pizza': {
          title: 'स्मोकी अनियन और स्पाइस्ड पिज़्ज़ा',
          categoryLabel: 'पिज़्ज़ा',
          description: 'हाथ से बने क्रस्ट पर मैरीनेटेड टॉपिंग्स, लाल प्याज और स्मोकी ग्लेज़।',
        },
        'dish-grilled-sandwich': {
          title: 'लोडेड चीज़ ग्रिल्ड क्लब सैंडविच',
          categoryLabel: 'सैंडविच',
          description: 'क्रीमी चीज़, ताज़ी सब्ज़ियों और सॉस से भरपूर ट्रिपल-लेयर ग्रिल्ड सैंडविच।',
        },
        'dish-mint-mocktails': {
          title: 'चिल्ड मिंट और लाइम मोजितो कूलर्स',
          categoryLabel: 'मॉकटेल्स',
          description: 'ताज़े नींबू और पुदीने के साथ क्रश्ड-आइस स्पार्कलिंग मॉकटेल्स।',
        },
        'dish-crispy-dosa': {
          title: 'गोल्डन क्रिस्पी मसाला डोसा प्लैटर',
          categoryLabel: 'कैफ़े किचन',
          description: 'केले के पत्ते पर नारियल और हरी चटनी के साथ परोसा गया कुरकुरा डोसा।',
        },
        'dish-dal-makhani-platter': {
          title: 'सिग्नेचर दाल मखनी और प्लैटर',
          categoryLabel: 'रेस्टोरेंट डाइनिंग',
          description: 'धीमी आंच पर पकी क्रीमी दाल मखनी के साथ लच्छा पराठा, स्टार्टर्स और गुलाब जामुन।',
        },
      },
      categories: {
        pizza: { name: 'पिज़्ज़ा', subtitle: 'ओवन-बेक्ड क्रस्ट और मेल्टेड चीज़ लेयर्स', aspectLabel: 'सिग्नेचर किचन' },
        burgers: { name: 'बर्गर', subtitle: 'टोस्टेड बन्स और क्रिस्पी गॉरमेट पैटीज़', aspectLabel: 'हाउस ग्रिल' },
        sandwiches: { name: 'सैंडविच', subtitle: 'लेयर्ड ग्रिल्ड क्लब और चीज़ मेल्ट्स', aspectLabel: 'आर्टिसन टोस्ट' },
        'thick-shakes': { name: 'थिक शेक्स', subtitle: 'गाढ़े और क्रीमी ब्लेंडेड शेक्स', aspectLabel: 'कोल्ड बार' },
        maggi: { name: 'मैगी', subtitle: 'क्लासिक और चीज़ लोडेड गरमागरम बाउल्स', aspectLabel: 'हॉट बाउल' },
        pasta: { name: 'पास्ता', subtitle: 'क्रीमी अल्फ्रेडो, अराबियाटा और बेक्ड पास्ता', aspectLabel: 'वॉर्म किचन' },
        frankie: { name: 'फ्रैंकी', subtitle: 'मसालेदार और ताज़ा सिके हुए रैप्स', aspectLabel: 'स्ट्रीट क्राफ्ट' },
        'chinese-fast-food': { name: 'चाइनीज़ / फास्ट फ़ूड', subtitle: 'वॉक-टॉस्ड स्टार्टर्स, प्लैटर्स और कैफ़े स्पेशल', aspectLabel: 'हाई-फ्लेम वॉक' },
        coffee: { name: 'कॉफ़ी', subtitle: 'हॉट ब्रूज़, कोल्ड कॉफ़ी और एस्प्रेसो', aspectLabel: 'एस्प्रेसो बार' },
        mocktails: { name: 'मॉकटेल्स', subtitle: 'ठंडे नींबू, पुदीना और स्पार्कलिंग कूलर्स', aspectLabel: 'क्राफ्ट कूलर्स' },
      },
    },
    menu: {
      kicker: '03. डिजिटल फ़ूड और बेवरेज मेनू',
      headline: "Black Bird's मेनू देखें",
      spendPrefix: 'औसत खर्च',
      availableNote: 'डाइन-इन और टेकअवे के लिए प्रतिदिन उपलब्ध:',
      searchPlaceholder: 'श्रेणी या व्यंजन खोजें...',
      searchAria: 'मेनू आइटम खोजें',
      noResultsTitle: 'कोई मिलता-जुलता व्यंजन नहीं मिला',
      noResultsDesc: 'अपनी खोज साफ़ करें या ऊपर से दूसरी श्रेणी चुनें।',
      selectedCategory: 'चयनित श्रेणी',
      categoryBodyPrefix: 'डाइन-इन और टेकअवे के लिए ऑर्डर पर ताज़ा तैयार किया जाता है।',
      categoryBodySuffix:
        'आज का पूरा मेनू और ₹ मूल्य जानने के लिए WhatsApp पर संदेश भेजें या हमारे नरोदा काउंटर पर कॉल करें।',
      typicalSpend: 'अनुमानित खर्च',
      hoursLabel: 'समय',
      requestMenuBtn: 'मेनू मंगाएं',
      callBtn: 'कॉल करें',
      whatsappGreeting: "नमस्ते Black Bird's Cafe, कृपया इस श्रेणी का आज का मेनू और रेट साझा करें:",
    },
    experience: {
      kicker: '04. कैफ़े का अनुभव',
      headline: 'सुबह की कॉफ़ी से देर शाम के डिनर तक सुकून भरा माहौल',
      description:
        "नरोदा में आरामदायक अनुभव के लिए बना Black Bird's Cafe हरियाली, रोप पार्टीशन, आरामदायक सोफ़ा सिटिंग और विंटेज एडिसन लाइटिंग के साथ प्रतिदिन सुबह 10:00 से रात 11:00 बजे तक खुला रहता है।",
      dailySchedule: 'दैनिक समय',
      openingDays: 'सोमवार से रविवार',
      diningFormat: 'सेवा विकल्प',
      diningFormatValue: 'डाइन-इन और टेकअवे',
      photos: {
        'exp-brick-lounge': {
          title: 'सिग्नेचर ब्रिक और टर्फ लाउंज',
          subtitle: 'ब्रांड वॉल · आरामदायक सोफ़े',
        },
        'exp-edison-seating': {
          title: 'वॉर्म एडिसन बल्ब सिटिंग',
          subtitle: 'ग्रुप टेबल्स · रोप स्क्रीन',
        },
        'exp-canopy-dining': {
          title: 'बॉटैनिकल कैनोपी और पार्टीशन',
          subtitle: 'सेमी-प्राइवेट केबिन · हरियाली',
        },
        'exp-macrame-craft': {
          title: 'हैंडवोवन रोप और लीफ़ डेकोर',
          subtitle: 'सुकून भरे सिटिंग कॉर्नर',
        },
      },
    },
    celebrations: {
      kicker: '05. प्राइवेट गैदरिंग और सेलिब्रेशन',
      headline: 'हर खास पल हमारे साथ मनाएं',
      description:
        "Black Bird's Cafe में बर्थडे पार्टी, एनिवर्सरी सेलिब्रेशन, ब्राइड-टू-बी, बेबी शॉवर और हर प्रकार के जश्न के लिए कस्टम बलून आर्च, कैंडललाइट टेबल और स्वादिष्ट डाइनिंग की व्यवस्था उपलब्ध है।",
      inquirePrefix: 'पूछताछ',
      lookbookKicker: 'सेलिब्रेशन डेकोर लुकबुक',
      lookbookTitle: 'हमारे नरोदा लाउंज में सजाई गई वास्तविक थीम्स',
      viewGalleryLink: 'पूरी गैलरी देखें →',
      offerings: {
        'birthday-party': {
          title: 'बर्थडे पार्टी',
          subtitle: 'बलून आर्च, गुलाब की पंखुड़ियां और प्राइवेट टेबल',
          description:
            "Black Bird's Cafe में कस्टम बलून बैकड्रॉप, रोज़ पेटल वॉकवे, नियॉन साइन और खास फ़ूड प्लैटर्स के साथ जन्मदिन को यादगार बनाएं।",
        },
        anniversary: {
          title: 'एनिवर्सरी सेलिब्रेशन',
          subtitle: 'रोमांटिक हार्ट आर्च और कैनोपी सेटअप',
          description:
            'रात 11:00 बजे तक रोशन हार्ट बलून आर्च, शियर ड्रेप्स और आरामदायक सोफ़ा सिटिंग के साथ खास एनिवर्सरी शाम का आनंद लें।',
        },
        'all-celebrations': {
          title: 'सभी प्रकार के सेलिब्रेशन',
          subtitle: 'ब्राइड-टू-बी, बेबी शॉवर और खास अवसर',
          description:
            'ब्राइड-टू-बी पार्टी, बेबी शॉवर, कॉलेज फेयरवेल या फैमिली गेट-टुगेदर — हमारी टीम हर अवसर के अनुसार सजावट तैयार करती है।',
        },
      },
      decor: {
        'decor-pink-gold': {
          title: 'पेस्टल पिंक और गोल्ड बर्थडे रिंग',
          subtitle: 'नियॉन हैप्पी बर्थडे · लाउंज टेबल',
        },
        'decor-black-silver': {
          title: 'ब्लैक, सिल्वर और पर्ल केक सेटअप',
          subtitle: 'कैनोपी ड्रेप्स · केक टेबल स्टाइलिंग',
        },
        'decor-ritu-heart': {
          title: 'कस्टम फॉइल लेटर हार्ट आर्च',
          subtitle: 'पर्सनलाइज़्ड नाम और बलून क्लस्टर',
        },
        'decor-red-black': {
          title: 'रेड और मैट ब्लैक आर्च लाउंज',
          subtitle: 'प्राइवेट कॉर्नर सिटिंग · वॉर्म लाइट्स',
        },
        'decor-white-gold': {
          title: 'वाइट और गोल्ड पिलर सेटअप',
          subtitle: 'ग्रुप सिटिंग · एलिगेंट सेलिब्रेशन',
        },
        'decor-baby-shower': {
          title: 'रॉयल सोफ़ा और बेबी शॉवर बैकड्रॉप',
          subtitle: 'ब्लू, वाइट और गोल्ड बलून फ्रेमिंग',
        },
      },
    },
    reviews: {
      kicker: '06. ग्राहक रेटिंग और विश्वास',
      outOfFive: '/ 5.0',
      ratingPrefix: 'नरोदा, अहमदाबाद में वेरिफ़ाइड गूगल बिज़नेस प्रोफ़ाइल रेटिंग —',
      reviewsBold: '479 ग्राहक समीक्षाओं',
      locationSuffix: 'के आधार पर।',
      headline: 'नरोदा के डाइनिंग समुदाय में निरंतर भरोसेमंद रेटिंग',
      description:
        "मेहमान Black Bird's Cafe में डाइन-इन, त्वरित टेकअवे और शाम के सेलिब्रेशन के लिए आते हैं — जिसे गूगल मैप्स पर सैकड़ों वेरिफ़ाइड समीक्षाओं का समर्थन प्राप्त है।",
      card1Title: '479 गूगल समीक्षाएं',
      card1Sub: 'वेरिफ़ाइड गूगल बिज़नेस प्रोफ़ाइल',
      card2Sub: 'मेहमानों द्वारा बताया गया खर्च दायरा',
      card3Title: 'डाइन-इन और टेकअवे',
      card3Sub: 'प्रतिदिन रात 11:00 बजे तक खुला',
      ctaButton: 'गूगल मैप्स पर समीक्षाएं पढ़ें',
    },
    gallery: {
      kicker: '07. संपूर्ण फ़ोटो गैलरी',
      headline: 'माहौल, व्यंजन और सेलिब्रेशन',
      subtitle:
        "Black Bird's Cafe की हर तस्वीर देखें — फुल-स्क्रीन व्यू में देखने के लिए किसी भी फ़ोटो पर क्लिक करें।",
      filters: {
        all: 'सभी फ़ोटो',
        food: 'फ़ूड और ड्रिंक्स',
        interior: 'कैफ़े इंटीरियर और ब्रांड',
        celebrations: 'सेलिब्रेशन और डेकोर',
      },
      categories: {
        food: 'फ़ूड और ड्रिंक्स',
        interior: 'कैफ़े इंटीरियर और ब्रांड',
        celebrations: 'सेलिब्रेशन और डेकोर',
      },
      closeLightbox: 'लाइटबॉक्स बंद करें',
      prevImage: 'पिछली तस्वीर',
      nextImage: 'अगली तस्वीर',
      plates: {
        'gal-hero-lounge': {
          title: "Black Bird's Cafe मुख्य लाउंज",
          caption: 'ब्रिक ब्रांड वॉल, वॉर्म एडिसन लाइटिंग, हरियाली कैनोपी और सोफ़ा सिटिंग।',
        },
        'gal-entrance-door': {
          title: "Black Bird's Cafe ग्लास एंट्रेंस",
          caption: 'आधिकारिक विंग्ड लोगो के साथ प्रवेश द्वार और सेलिब्रेशन बुकिंग विवरण।',
        },
        'gal-margherita': {
          title: 'गोल्डन चीज़ मार्गरिटा पिज़्ज़ा',
          caption: 'ताज़ा बेक्ड सुनहरे क्रस्ट के साथ पिघला हुआ मोज़रेला चीज़।',
        },
        'gal-spiced-pizza': {
          title: 'स्मोकी स्पाइस्ड अनियन पिज़्ज़ा',
          caption: 'वुडन बोर्ड पर गरमागरम मेल्टेड चीज़ और क्रिस्पी लाल प्याज के साथ।',
        },
        'gal-sandwich': {
          title: 'ग्रिल्ड चीज़ क्लब सैंडविच',
          caption: 'क्रीमी ड्रेसिंग के साथ सुनहरा ग्रिल्ड ट्रिपल-लेयर सैंडविच।',
        },
        'gal-mocktails': {
          title: 'मिंट और लाइम मोजितो कूलर्स',
          caption: 'ताज़े नींबू के स्लाइस के साथ ठंडे स्पार्कलिंग मॉकटेल्स।',
        },
        'gal-dosa': {
          title: 'क्रिस्पी गोल्डन मसाला डोसा',
          caption: 'केले के पत्ते पर ताज़ी नारियल और हरी चटनी के साथ।',
        },
        'gal-dal-makhani': {
          title: 'दाल मखनी और पराठा प्लैटर',
          caption: 'क्रीमी दाल मखनी के साथ लच्छा पराठा, स्टार्टर्स और गुलाब जामुन।',
        },
        'gal-brick-balloons': {
          title: 'ब्रिक ब्रांड वॉल और बलून सज्जा',
          caption: "सफेद और गोल्ड गुब्बारों से सजी Black Bird's Cafe की खास दीवार।",
        },
        'gal-edison-sofas': {
          title: 'वॉर्म एडिसन बल्ब सोफ़ा लाउंज',
          caption: 'विंटेज लाइट्स और हरियाली के नीचे आरामदायक सोफ़ा सिटिंग।',
        },
        'gal-canopy-screens': {
          title: 'कैनोपी और रोप पार्टीशन सिटिंग',
          caption: 'बुने हुए रोप स्क्रीन से अलग किए गए आरामदायक सिटिंग कॉर्नर।',
        },
        'gal-macrame-leaf': {
          title: 'रोप और बॉटैनिकल डेकोर डिटेल',
          caption: 'रोप स्क्रीन कारीगरी और सुकून भरा प्रकाश माहौल।',
        },
        'gal-birthday-rose': {
          title: 'रोज़ पेटल बर्थडे लाउंज सेटअप',
          caption: "हार्ट बलून्स, गुलाब की पंखुड़ियों और Black Bird's वॉल के साथ सजावट।",
        },
        'gal-red-heart': {
          title: 'क्रिमसन हार्ट बलून आर्च',
          caption: 'लाल हार्ट बलून आर्च में ग्लोइंग हैप्पी बर्थडे नियॉन और शियर ड्रेप।',
        },
        'gal-pink-gold-ring': {
          title: 'पिंक और गोल्ड नियॉन रिंग सेटअप',
          caption: 'पेस्टल बलून रिंग के साथ हैप्पी बर्थडे साइन और वुडन लो टेबल।',
        },
        'gal-black-silver': {
          title: 'ब्लैक और सिल्वर बर्थडे टेबल',
          caption: 'ब्लैक-सिल्वर बलून आर्च, शियर कैनोपी और केक प्रेजेंटेशन।',
        },
        'gal-bride-to-be': {
          title: 'ब्राइड-टू-बी सेलिब्रेशन आर्च',
          caption: 'शिमर कर्टेन बैकड्रॉप के साथ पिंक और ब्लू बलून सर्कल।',
        },
        'gal-ritu-heart': {
          title: 'पर्सनलाइज़्ड फॉइल लेटर सेलिब्रेशन',
          caption: 'लाल हार्ट आर्च के साथ कस्टम गोल्ड लेटर बलून्स।',
        },
        'gal-red-black-lounge': {
          title: 'रेड और ब्लैक बलून लाउंज कॉर्नर',
          caption: 'रेड-ब्लैक सेलिब्रेशन आर्च के पास ग्रुप सोफ़ा सिटिंग।',
        },
        'gal-white-gold': {
          title: 'वाइट और गोल्ड सेलिब्रेशन सिटिंग',
          caption: 'ग्रीन टर्फ लाउंज में पर्ल वाइट और गोल्ड बलून कॉलम्स।',
        },
        'gal-baby-shower': {
          title: 'बेबी शॉवर सोफ़ा और बलून बैकड्रॉप',
          caption: 'ब्लू, वाइट और गोल्ड बलून्स के साथ रॉयल सोफ़ा बेबी शॉवर सेटअप।',
        },
      },
    },
    contact: {
      kicker: '08. विज़िट और संपर्क',
      headline: "नरोदा में Black Bird's Cafe आएं",
      subtitle:
        'डाइन-इन, टेकअवे ऑर्डर या जन्मदिन व सालगिरह के लिए टेबल रिज़र्व करने हेतु संपर्क करें।',
      addressLabel: 'पता',
      addressValue:
        '325, पर्ल विला एंड प्लाज़ा, शेल्बी हॉस्पिटल के पास, नरोदा, अहमदाबाद, गुजरात 382350, भारत',
      phoneLabel: 'फ़ोन नंबर',
      hoursLabel: 'खुलने का समय',
      hoursValue: 'सोमवार – रविवार, सुबह 10:00 – रात 11:00',
      getDirections: 'दिशा देखें (Maps)',
      callNow: 'कॉल करें',
      whatsappChat: 'WhatsApp चैट',
      formKicker: 'त्वरित पूछताछ',
      formTitle: 'टेबल रिज़र्व करें या जश्न प्लान करें',
      formSubtitle: 'अपना संदेश तैयार करें और सीधे हमारे WhatsApp डेस्क पर भेजें',
      nameLabel: 'आपका नाम *',
      namePlaceholder: 'अपना नाम लिखें',
      phoneInputLabel: 'फ़ोन नंबर (वैकल्पिक)',
      phoneInputPlaceholder: '+91 ...',
      purposeLabel: 'आने का उद्देश्य',
      purposes: {
        dineIn: 'टेबल रिज़र्वेशन / डाइन-इन',
        birthday: 'बर्थडे पार्टी',
        anniversary: 'एनिवर्सरी सेलिब्रेशन',
        group: 'ग्रुप गैदरिंग / सेलिब्रेशन',
        takeaway: 'टेकअवे ऑर्डर पूछताछ',
      },
      notesLabel: 'तारीख, समय और मेहमानों की संख्या',
      notesPlaceholder: 'उदा., शनिवार शाम 7:30 बजे, 6 मेहमान',
      errorName: 'कृपया अपना नाम दर्ज करें ताकि हम आपकी पूछताछ देख सकें।',
      errorPhone: 'कृपया एक मान्य फ़ोन नंबर दर्ज करें।',
      readyMsg: "Black Bird's Cafe WhatsApp के लिए पूछताछ तैयार है",
      openWhatsAppNow: 'अभी WhatsApp चैट खोलें',
      submitBtn: 'WhatsApp पूछताछ तैयार करें',
    },
    footer: {
      description:
        'नरोदा, अहमदाबाद में कैफ़े और रेस्टोरेंट। ताज़ा व्यंजन, थिक शेक्स, कॉफ़ी, मॉकटेल्स और यादगार प्राइवेट सेलिब्रेशन का स्थान।',
      navHeading: 'नेविगेशन',
      locationHeading: 'स्थान और समय',
      openMaps: 'गूगल मैप्स में खोलें',
      rightsReserved: "Black Bird's Cafe. सर्वाधिकार सुरक्षित।",
      tagline: 'डाइन-इन और टेकअवे · नरोदा, अहमदाबाद',
      whatsappFloat: 'WhatsApp',
    },
  },
};
