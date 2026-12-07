/**
 * ============================================================================
 * ROYAL INVITE STUDIO — CENTRALIZED STOREFRONT CONFIGURATION
 * ============================================================================
 * Edit business details, WhatsApp number, package prices, and product catalog
 * entries in this single file. Changes apply across the entire storefront,
 * product detail modal, live preview bar, shopping cart, and checkout.
 * ============================================================================
 */

window.ROYAL_INVITE_CONFIG = {
  business: {
    name: "Royal Invite Studio",
    tagline: "Bespoke Digital Invitations Crafted with Elegance",
    whatsappDisplay: "9027523282",
    whatsappIntl: "919027523282",
    whatsappUrl: "https://wa.me/919027523282",
    location: "India · Serving Celebrations Worldwide",
    supportHours: "10:00 AM – 8:00 PM IST (Mon–Sat)",
    disclaimer:
      "All listed prices are starting prices. Final pricing may vary based on custom animations, additional event pages, languages, or bespoke illustration requests."
  },

  /**
   * Editable Starting Packages
   * Prices and descriptions here power the Pricing Overview, Product Cards,
   * Product Detail view, Cart Drawer, and WhatsApp Checkout.
   */
  packages: [
    {
      id: "basic",
      name: "Basic",
      price: 299,
      badge: "Starter",
      summary: "Essential digital invitation with core event details.",
      features: [
        "Simple digital invitation",
        "Customer name and date customization",
        "WhatsApp delivery"
      ]
    },
    {
      id: "standard",
      name: "Standard",
      price: 499,
      badge: "Popular",
      summary: "Refined invitation design with smooth transitions.",
      features: [
        "Premium invitation design",
        "Name and date customization",
        "Basic animations",
        "Digital delivery"
      ]
    },
    {
      id: "premium",
      name: "Premium",
      price: 799,
      badge: "Best Value",
      popular: true,
      summary: "Rich interactive layout tailored to multi-event celebrations.",
      features: [
        "Advanced invitation design",
        "Smooth animations",
        "Custom event details",
        "Premium digital delivery"
      ]
    },
    {
      id: "luxury",
      name: "Luxury",
      price: 1299,
      badge: "Cinematic",
      summary: "Immersive storytelling with custom portraits and audio.",
      features: [
        "Cinematic invitation experience",
        "Advanced animations",
        "Custom photos and details",
        "Interactive features"
      ]
    },
    {
      id: "signature",
      name: "Signature",
      price: 1999,
      badge: "Bespoke",
      summary: "Fully tailored flagship invitation experience.",
      features: [
        "Custom-designed invitation",
        "Premium visual effects",
        "Advanced customization",
        "Personalized digital experience"
      ]
    }
  ],

  /**
   * Filter definitions (only categories genuinely supported by the 21 cards)
   */
  filters: {
    wedding: [
      "All",
      "Traditional",
      "Royal",
      "Modern",
      "Islamic / Nikah",
      "Hindu",
      "Christian",
      "Luxury",
      "Minimalist"
    ],
    birthday: [
      "All",
      "Kids Birthday",
      "Elegant Birthday",
      "Royal Birthday",
      "Modern Birthday",
      "Luxury Birthday"
    ]
  },

  /**
   * Complete Product Catalog — All 21 Original Designs (10 Wedding + 11 Birthday)
   * Note: previewPath points directly to the preserved original HTML file.
   * Optional `packagePrices` object can override specific package prices per card.
   */
  products: [
    // ========================================================================
    // WEDDING INVITATION CARDS (10 DESIGNS)
    // ========================================================================
    {
      id: "wed-01",
      type: "wedding",
      name: "With Love — Royal Wax-Seal Suite",
      shortDescription:
        "Interactive golden wax-seal unveil with romantic melody, flip-clock countdown, couple story, and WhatsApp RSVP.",
      description:
        "An heirloom-inspired digital wedding invitation opening with a tactile golden wax-seal reveal. Includes an optional ambient melody, live flip-clock countdown, bride & groom portraits, a 4-chapter love story timeline, multi-ceremony itinerary, photo gallery, venue concierge with Google Maps, and interactive RSVP.",
      categories: ["Luxury", "Royal", "Modern"],
      defaultPackageId: "luxury",
      startingPrice: 499,
      featured: true,
      previewPath: "WEDDING/card1/index.html",
      thumbnail: "shop/thumbnails/wedding-1.webp",
      galleryImages: [
        "shop/thumbnails/wedding-1.webp",
        "WEDDING/card1/assets/images/hero-couple.jpg",
        "WEDDING/card1/assets/images/venue-palace.jpg"
      ],
      features: [
        "Interactive Golden Wax-Seal Cover",
        "Live Flip-Clock Countdown",
        "4-Chapter Love Story & Photo Gallery",
        "Built-in Romantic Acoustic Melody",
        "GSAP Scroll Animations & RSVP"
      ],
      customizationInfo:
        "Customize couple names, monogram, wedding date, countdown timer, ceremony schedule, portraits, gallery photos, venue map link, and RSVP WhatsApp number."
    },
    {
      id: "wed-02",
      type: "wedding",
      name: "Vijay & Rashmika — Golden Ivory Royale",
      shortDescription:
        "Opulent champagne-ivory and burnished gold celebration featuring GSAP motion, love story chapters, and dress code.",
      description:
        "Crafted in warm ivory and brushed antique gold, this royal wedding suite features a grand opening curtain, couple bios, curated story chapters, multi-day Indian wedding functions, photo gallery, dress code guide, venue directions, and RSVP.",
      categories: ["Royal", "Luxury", "Hindu"],
      defaultPackageId: "luxury",
      startingPrice: 499,
      featured: true,
      previewPath: "WEDDING/card2/index2.html",
      thumbnail: "shop/thumbnails/wedding-2.webp",
      galleryImages: [
        "shop/thumbnails/wedding-2.webp",
        "WEDDING/card2/assets/images/event-wedding.jpg",
        "WEDDING/card2/assets/images/venue-palace.jpg"
      ],
      features: [
        "Royal Curtain Opening Experience",
        "GSAP ScrollTrigger Transitions",
        "Curated Dress Code & Travel Guide",
        "Multi-Event Schedule & Countdown",
        "Ambient Music & Interactive RSVP"
      ],
      customizationInfo:
        "Personalize couple portraits, family blessings, event dates, dress code notes, venue coordinates, and custom photo gallery."
    },
    {
      id: "wed-03",
      type: "wedding",
      name: "Priya & Arjun — Sacred Heritage Vivah",
      shortDescription:
        "Traditional Hindu wedding suite with sacred Ganesh invocation, warm cream borders, and Haldi-to-Reception itinerary.",
      description:
        "Opening with an auspicious 'ॐ श्री गणेशाय नमः' invocation, this warm traditional card honours timeless Indian heritage with ornate motifs, GSAP reveal choreography, couple introductions, Haldi, Mehndi, Sangeet, Wedding & Reception cards, countdown, and RSVP.",
      categories: ["Hindu", "Traditional", "Royal"],
      defaultPackageId: "premium",
      startingPrice: 499,
      featured: false,
      previewPath: "WEDDING/card3/index3.html",
      thumbnail: "shop/thumbnails/wedding-3.webp",
      galleryImages: [
        "shop/thumbnails/wedding-3.webp",
        "WEDDING/card3/assets/images/event-haldi.jpg",
        "WEDDING/card3/assets/images/event-sangeet.jpg"
      ],
      features: [
        "Sacred Ganesh Invocation Header",
        "GSAP Animated Reveal Sequence",
        "Haldi, Sangeet, Wedding & Reception Cards",
        "Live Countdown & Audio Controls",
        "Interactive Family RSVP Section"
      ],
      customizationInfo:
        "Edit family names, Muhurat timings, ceremony venues, couple photographs, and blessing verses."
    },
    {
      id: "wed-04",
      type: "wedding",
      name: "Ananya & Devansh — Udaipur Royal Heritage",
      shortDescription:
        "Bilingual English-Hindi heritage palace edition set in Udaipur with intricate gold archways and melodies.",
      description:
        "A majestic Udaipur palace wedding edition blending English elegance with Hindi ceremonial blessings. Features a regal monogram cover, couple portraits, curated ceremony cards, photo gallery, venue showcase, built-in melodies, and guest RSVP.",
      categories: ["Hindu", "Traditional", "Royal", "Luxury"],
      defaultPackageId: "luxury",
      startingPrice: 799,
      featured: false,
      previewPath: "WEDDING/card4/index4.html",
      thumbnail: "shop/thumbnails/wedding-4.webp",
      galleryImages: [
        "shop/thumbnails/wedding-4.webp",
        "WEDDING/card4/assets/images/hero-couple.jpg",
        "WEDDING/card4/assets/images/venue-palace.jpg"
      ],
      features: [
        "Bilingual English & Hindi Blessings",
        "Palace Heritage Archway Framing",
        "Built-in Ceremonial Melodies",
        "Interactive Gallery & Countdown",
        "Dedicated Venue & RSVP Flow"
      ],
      customizationInfo:
        "Tailor bilingual greetings, Udaipur/destination venue details, event schedules, and couple gallery images."
    },
    {
      id: "wed-05",
      type: "wedding",
      name: "Ananya & Aarav — Dehradun Garden Edit",
      shortDescription:
        "Clean editorial ivory invitation designed for intimate garden weddings with refined serif typography.",
      description:
        "Inspired by fine-art stationery and modern editorial magazines, The Wedding Edition pairs warm alabaster paper tones with Pinyon Script accents, clean architectural grids, three-day garden festivities, countdown, story timeline, and RSVP.",
      categories: ["Modern", "Minimalist"],
      defaultPackageId: "standard",
      startingPrice: 299,
      featured: false,
      previewPath: "WEDDING/card5/index5.html",
      thumbnail: "shop/thumbnails/wedding-5.webp",
      galleryImages: [
        "shop/thumbnails/wedding-5.webp",
        "WEDDING/card5/assets/images/hero-couple.jpg",
        "WEDDING/card5/assets/images/story-forever.jpg"
      ],
      features: [
        "Minimalist Fine-Art Editorial Layout",
        "Pinyon Script & Cormorant Typography",
        "3-Day Garden Festivities Grid",
        "Ambient Music & Live Countdown",
        "Clean Guest RSVP Card"
      ],
      customizationInfo:
        "Customize editorial copy, venue city, garden event timings, couple portraits, and RSVP preferences."
    },
    {
      id: "wed-06",
      type: "wedding",
      name: "Julian & Clara — Holy Matrimony Edition",
      shortDescription:
        "Graceful Christian wedding invitation featuring Mark 10:9 scripture, church ceremony details, and GSAP transitions.",
      description:
        "Designed for church ceremonies and timeless white-and-gold receptions, this Holy Matrimony invitation opens with scripture ('Mark 10:9'), showcases bridal veil and chapel photography, shares the couple's journey, church location, and reception RSVP.",
      categories: ["Christian", "Luxury", "Traditional"],
      defaultPackageId: "premium",
      startingPrice: 499,
      featured: true,
      previewPath: "WEDDING/card6/index6.html",
      thumbnail: "shop/thumbnails/wedding-6.webp",
      galleryImages: [
        "shop/thumbnails/wedding-6.webp",
        "WEDDING/card6/assets/images/christian/u_veil_1.jpg",
        "WEDDING/card6/assets/images/christian/u_church_ext1.jpg"
      ],
      features: [
        "Scripture Verse & Cross Monogram Cover",
        "Dedicated Church & Reception Photography",
        "GSAP Scroll Choreography",
        "Love Story & Gallery Showcase",
        "Church Directions & RSVP"
      ],
      customizationInfo:
        "Personalize scripture verse, parish/church address, mass & reception timings, couple portraits, and RSVP details."
    },
    {
      id: "wed-07",
      type: "wedding",
      name: "आरव एवं अनन्या — Shubh Vivah Hindi Royal",
      shortDescription:
        "Complete Devanagari Hindi royal wedding invitation with traditional shlokas, gold accents, and GSAP animations.",
      description:
        "A rich, culturally authentic Hindi wedding invitation crafted entirely in graceful Devanagari typography (Yatra One & Noto Serif Devanagari). Features Mangalacharan blessings, Var-Vadhu introductions, Shubh Aayojan schedule, countdown, gallery, and Upasthiti RSVP.",
      categories: ["Hindu", "Traditional", "Royal"],
      defaultPackageId: "premium",
      startingPrice: 499,
      featured: false,
      previewPath: "WEDDING/card7/index7.html",
      thumbnail: "shop/thumbnails/wedding-7.webp",
      galleryImages: [
        "shop/thumbnails/wedding-7.webp",
        "WEDDING/card7/assets/images/hero-couple.jpg",
        "WEDDING/card7/assets/images/venue-palace.jpg"
      ],
      features: [
        "100% Authentic Hindi Devanagari Copy",
        "Traditional Mangalacharan & Ganesh Vandana",
        "GSAP Smooth Scroll Reveals",
        "Shubh Ghadi Countdown & Gallery",
        "Hindi Venue Guide & RSVP"
      ],
      customizationInfo:
        "Customize Hindi family names, ancestral gotra/blessings, Muhurat dates, ceremony photos, and venue address."
    },
    {
      id: "wed-08",
      type: "wedding",
      name: "आरव एवं अनन्या — Shahi Udyan Hindi Editorial",
      shortDescription:
        "Modern Hindi garden-palace invitation blending champagne, sage, and soft lavender hues with crisp layout.",
      description:
        "A contemporary Hindi wedding edition ('शाही उद्यान विवाह संस्करण') combining Rozha One display lettering with soft champagne-and-sage gradients. Offers an intuitive quick-menu overlay, Var-Vadhu profiles, ceremony cards, memories gallery, and RSVP.",
      categories: ["Hindu", "Modern", "Minimalist"],
      defaultPackageId: "standard",
      startingPrice: 299,
      featured: false,
      previewPath: "WEDDING/card8/index9.html",
      thumbnail: "shop/thumbnails/wedding-8.webp",
      galleryImages: [
        "shop/thumbnails/wedding-8.webp",
        "WEDDING/card8/assets/images/hero-couple.jpg",
        "WEDDING/card8/assets/images/bride-portrait.jpg"
      ],
      features: [
        "Contemporary Hindi Editorial Palette",
        "Champagne, Sage & Soft Lavender Tones",
        "Interactive Slide-Out Section Menu",
        "Live Countdown & Memories Grid",
        "Mobile-First Smooth Navigation"
      ],
      customizationInfo:
        "Update Hindi couple titles, ceremony dates, garden venue details, and portrait imagery."
    },
    {
      id: "wed-09",
      type: "wedding",
      name: "Sidharth & Kiara — Royal Velvet Noir",
      shortDescription:
        "Dramatic deep plum-velvet and antique gold wedding suite with wax-seal unsealing, particle shimmer, and music.",
      description:
        "A regal evening celebration suite dressed in deep velvet plum and champagne gold. Features a tactile monogram seal opening, animated gold particle ambience, background melody, Taj Banjara-inspired venue styling, multi-event itinerary, and RSVP.",
      categories: ["Royal", "Luxury", "Modern"],
      defaultPackageId: "luxury",
      startingPrice: 799,
      featured: true,
      previewPath: "WEDDING/card9/index10.html",
      thumbnail: "shop/thumbnails/wedding-9.webp",
      galleryImages: [
        "shop/thumbnails/wedding-9.webp",
        "WEDDING/card9/assets/images/hero-couple.jpg",
        "WEDDING/card9/assets/images/venue-palace.jpg"
      ],
      features: [
        "Deep Velvet Plum & Antique Gold Aesthetic",
        "Interactive Tap-to-Unseal Monogram",
        "Animated Gold Shimmer Particles",
        "Audio Player, Countdown & Gallery",
        "Full Itinerary & Guest RSVP"
      ],
      customizationInfo:
        "Tailor couple monogram, velvet color accents, palace venue details, celebration itinerary, and gallery photos."
    },
    {
      id: "wed-10",
      type: "wedding",
      name: "Zoya & Ayaan — Royal Emerald Nikah",
      shortDescription:
        "Deep emerald and gold Islamic Nikah invitation featuring Bismillah calligraphy, bespoke illustrations, and Walima details.",
      description:
        "Crafted in sacred emerald green and luminous gold, this Royal Nikah invitation opens with 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' calligraphy, delicate particle shimmer, custom illustrated Nikah & Walima medallions, live countdown, gallery, and family RSVP.",
      categories: ["Islamic / Nikah", "Royal", "Luxury"],
      defaultPackageId: "luxury",
      startingPrice: 799,
      featured: true,
      previewPath: "WEDDING/card10/index11.html",
      thumbnail: "shop/thumbnails/wedding-10.webp",
      galleryImages: [
        "shop/thumbnails/wedding-10.webp",
        "WEDDING/card10/assets/images/nikah/bride-portrait.svg",
        "WEDDING/card10/assets/images/nikah/groom-portrait.svg"
      ],
      features: [
        "Bismillah Arabic Calligraphy Header",
        "Deep Emerald & Gold Arch Ornamentation",
        "Custom Nikah & Walima Vector Artwork",
        "Animated Starlight Canvas & Countdown",
        "Dedicated Nikah, Rukhsati & Walima Cards"
      ],
      customizationInfo:
        "Personalize Arabic/English blessings, Nikah & Walima dates, Masjid/banquet locations, parent names, and RSVP contact."
    },




    {
  id: "wed-11",
  type: "wedding",
  name: "Aanya & Aarav — Royal Wedding Invitation",
  shortDescription:
    "Ultra-luxury Royal Indian Wedding invitation featuring cinematic palace entrance, interactive 3D scrapbook, royal burgundy and champagne gold aesthetics, and a complete five-day wedding celebration.",

  description:
    "Experience a magnificent Royal Indian Wedding invitation in deep burgundy, champagne gold, and ivory. Featuring a cinematic palace entrance video, interactive 3D page-turning scrapbook, personalized couple portraits, live wedding countdown, five grand ceremony invitations, love story timeline, photo and video gallery, venue guide with Google Maps directions, WhatsApp RSVP, and interactive guest wishes wall.",

  categories: [
    "Royal Wedding",
    "Luxury",
    "Indian Traditional",
    "Cinematic"
  ],

  defaultPackageId: "luxury",
  startingPrice: 799,
  featured: true,

  previewPath: "WEDDING/card11/index.html",
  thumbnail: "shop/thumbnails/wedding-11.webp",

  galleryImages: [
    "shop/thumbnails/wedding-11.webp",
    "WEDDING/card11/assets/images/couple-hero.jpg",
    "WEDDING/card11/assets/images/bride-portrait.jpg",
    "WEDDING/card11/assets/images/groom-portrait.jpg",
    "WEDDING/card11/assets/images/couple-engagement.jpg",
    "WEDDING/card11/assets/images/palace-venue.jpg",
    "WEDDING/card11/assets/images/event-wedding.jpg",
    "WEDDING/card11/assets/images/event-reception.jpg"
  ],

  features: [
    "Cinematic Royal Palace Entrance Video",
    "Interactive 3D Page-Turning Wedding Scrapbook",
    "Personalized Bride & Groom Portraits",
    "Royal Burgundy & Champagne Gold Theme",
    "Live Wedding Countdown",
    "Five Grand Wedding Ceremony Invitations",
    "Interactive Love Story Timeline",
    "12-Photo Interactive Gallery",
    "Wedding Films & Video Gallery",
    "Venue Guide with Google Maps Directions",
    "WhatsApp-Integrated RSVP System",
    "Interactive Guest Wishes Wall",
    "Background Music & Royal Ambient Audio",
    "Fully Responsive Mobile-Friendly Design"
  ],

  customizationInfo:
    "Personalize bride and groom names, parents' names, couple portraits, wedding date, five ceremony schedules, venue details, Google Maps location, love story memories, gallery photos, background music, RSVP WhatsApp number, and wedding invitation messages."
},

    

    // ========================================================================
    // BIRTHDAY INVITATION CARDS (11 DESIGNS)
    // ========================================================================
    {
      id: "bday-01",
      type: "birthday",
      name: "Dreamy Birthday — Starlight & Sweets",
      shortDescription:
        "Twilight-lavender starry birthday card with sweet celebratory copy, gentle melody toggle, and warm RSVP.",
      description:
        "A whimsical twilight celebration invitation featuring starry flourishes, soft lavender-to-plum gradients, warm celebratory notes ('Make a wish'), built-in gentle birthday chime, venue schedule, and easy guest RSVP.",
      categories: ["Kids Birthday", "Modern Birthday"],
      defaultPackageId: "basic",
      startingPrice: 299,
      featured: false,
      previewPath: "BHIRTHDAY/index.html",
      thumbnail: "shop/thumbnails/birthday-1.webp",
      galleryImages: ["shop/thumbnails/birthday-1.webp"],
      features: [
        "Dreamy Twilight Gradient & Sparkle Motifs",
        "Built-in Gentle Musical Chime",
        "Celebration Schedule & Dress Note",
        "Interactive Guest RSVP"
      ],
      customizationInfo:
        "Customize birthday star's name, age/milestone, party date, venue details, and sweet treat notes."
    },
    {
      id: "bday-02",
      type: "birthday",
      name: "Olivia's Little Garden Celebration",
      shortDescription:
        "Sunlit cream and botanical gold garden party invitation with countdown, memory highlights, and RSVP.",
      description:
        "Warm alabaster tones paired with botanical gold accents create an inviting daytime garden birthday card. Includes a personal heart-felt note, live party countdown, afternoon celebration timeline, photo memory frame, and RSVP.",
      categories: ["Kids Birthday", "Elegant Birthday"],
      defaultPackageId: "standard",
      startingPrice: 299,
      featured: false,
      previewPath: "BHIRTHDAY/index2.html",
      thumbnail: "shop/thumbnails/birthday-2.webp",
      galleryImages: ["shop/thumbnails/birthday-2.webp"],
      features: [
        "Botanical Cream & Gold Palette",
        "Live Birthday Countdown Timer",
        "Afternoon Party Itinerary & Gallery",
        "Interactive RSVP Confirmation"
      ],
      customizationInfo:
        "Edit celebrant name, garden venue address, afternoon timings, welcome note, and RSVP contact."
    },
    {
      id: "bday-03",
      type: "birthday",
      name: "Alexandra's Midnight Crown Soirée",
      shortDescription:
        "Dramatic midnight-and-gold royal birthday gala featuring crown crest, particle confetti, music, and countdown.",
      description:
        "An opulent evening birthday affair styled in deep midnight hues, rose-gold ribbons, and champagne serif lettering. Features an interactive entrance reveal, floating particle shimmer, celebratory audio, countdown clock, photo gallery, and RSVP.",
      categories: ["Luxury Birthday", "Royal Birthday"],
      defaultPackageId: "luxury",
      startingPrice: 499,
      featured: true,
      previewPath: "BHIRTHDAY/index3.html",
      thumbnail: "shop/thumbnails/birthday-3.webp",
      galleryImages: ["shop/thumbnails/birthday-3.webp"],
      features: [
        "Royal Crown Emblem & Midnight Theme",
        "Interactive Confetti & Particle Canvas",
        "Celebration Audio & Live Countdown",
        "Timeline, Gallery & Guest RSVP"
      ],
      customizationInfo:
        "Personalize celebrant name, milestone year, evening dress code, party schedule, and music preference."
    },
    {
      id: "bday-04",
      type: "birthday",
      name: "Alexandra's Ivory Luxury Edition",
      shortDescription:
        "Luminous champagne-ivory sister edition of The Birthday Affair with crown motifs, confetti, and full timeline.",
      description:
        "Blending daytime radiance with black-tie elegance, the Luxury Light Edition showcases champagne-gold typography on luminous ivory surfaces, complete with interactive celebration entry, particle effects, countdown, gallery, and RSVP.",
      categories: ["Luxury Birthday", "Elegant Birthday"],
      defaultPackageId: "luxury",
      startingPrice: 499,
      featured: false,
      previewPath: "BHIRTHDAY/index4.html",
      thumbnail: "shop/thumbnails/birthday-4.webp",
      galleryImages: ["shop/thumbnails/birthday-4.webp"],
      features: [
        "Luminous Ivory & Champagne Gold Styling",
        "Interactive Entrance Reveal & Particles",
        "Countdown Clock & Event Itinerary",
        "Built-in Music Toggle & RSVP"
      ],
      customizationInfo:
        "Customize celebrant name, milestone celebration copy, venue coordinates, and photo highlights."
    },
    {
      id: "bday-05",
      type: "birthday",
      name: "Birthday Club — The Celebration Edit",
      shortDescription:
        "Chic editorial magazine-style birthday invite ('NO. 001') with bold typography, music, countdown, and gallery.",
      description:
        "Styled like a collectible fashion-editorial issue ('THE CELEBRATION EDIT · NO. 001'), this modern card pairs crisp paper tones with bold editorial headlines, interactive guest-list entry, countdown, gallery grid, music, and RSVP.",
      categories: ["Modern Birthday"],
      defaultPackageId: "premium",
      startingPrice: 299,
      featured: true,
      previewPath: "BHIRTHDAY/index5.html",
      thumbnail: "shop/thumbnails/birthday-5.webp",
      galleryImages: ["shop/thumbnails/birthday-5.webp"],
      features: [
        "Editorial Magazine Cover Aesthetic",
        "Guest List Pass & Interactive Entry",
        "Live Countdown & Music Player",
        "Curated Photo Grid & RSVP"
      ],
      customizationInfo:
        "Update issue number, celebrant name, cocktail/dinner timings, venue address, and editorial tagline."
    },
    {
      id: "bday-06",
      type: "birthday",
      name: "Envelope Surprise — Golden Soirée",
      shortDescription:
        "Interactive tap-to-open envelope reveal with Great Vibes calligraphy, sparkle particles, countdown, and music.",
      description:
        "Delight guests with an interactive sealed envelope waiting to be tapped open. Unfolds into a glowing golden celebration featuring Great Vibes script typography, particle sparkles, live countdown, event schedule, and gallery.",
      categories: ["Luxury Birthday", "Elegant Birthday"],
      defaultPackageId: "premium",
      startingPrice: 499,
      featured: false,
      previewPath: "BHIRTHDAY/index6.html",
      thumbnail: "shop/thumbnails/birthday-6.webp",
      galleryImages: ["shop/thumbnails/birthday-6.webp"],
      features: [
        "Interactive Tap-to-Open Envelope Reveal",
        "Great Vibes & Playfair Script Pairing",
        "Floating Particle Sparkles & Audio",
        "Countdown & Celebration Highlights"
      ],
      customizationInfo:
        "Personalize envelope seal initials, surprise message, party venue, date, and gallery highlights."
    },
    {
      id: "bday-07",
      type: "birthday",
      name: "Birthday Social Club — VIP Festival Pass",
      shortDescription:
        "Contemporary retro-ticket party pass ('ADMIT ONE · VIP GUEST') with bold Grotesk typography and fun RSVP.",
      description:
        "A playful, high-energy party pass designed for milestone bashes and rooftop socials. Styled as an official VIP festival ticket ('ADMIT ONE · EST. GOOD TIMES'), featuring crisp monospace badges, lineup details, venue guide, and RSVP.",
      categories: ["Modern Birthday"],
      defaultPackageId: "standard",
      startingPrice: 299,
      featured: false,
      previewPath: "BHIRTHDAY/index7.html",
      thumbnail: "shop/thumbnails/birthday-7.webp",
      galleryImages: ["shop/thumbnails/birthday-7.webp"],
      features: [
        "VIP Festival Ticket Pass Design",
        "Space Grotesk & DM Mono Typography",
        "Party Lineup & Dress Code Badges",
        "Instant Guest RSVP Form"
      ],
      customizationInfo:
        "Customize VIP pass number, party theme title, venue, start time, and dress code."
    },
    {
      id: "bday-08",
      type: "birthday",
      name: "Sweet Floral — A Little Birthday Soirée",
      shortDescription:
        "Soft cream floral soirée card with Italiana serif lettering, charming icons, timeline, and RSVP.",
      description:
        "Delicate, joyful, and warm — this cream-toned soirée invitation celebrates cake, laughter, and favorite people with botanical symbols, Italiana & Cormorant typography, interactive reveal, party schedule, and RSVP.",
      categories: ["Kids Birthday", "Elegant Birthday"],
      defaultPackageId: "standard",
      startingPrice: 299,
      featured: false,
      previewPath: "BHIRTHDAY/index8.html",
      thumbnail: "shop/thumbnails/birthday-8.webp",
      galleryImages: ["shop/thumbnails/birthday-8.webp"],
      features: [
        "Warm Cream & Botanical Flourishes",
        "Italiana & Cormorant Serif Typography",
        "Interactive Reveal & Party Schedule",
        "Simple Guest RSVP"
      ],
      customizationInfo:
        "Edit celebrant name, age, sweet party message, date, time, and venue location."
    },
    {
      id: "bday-09",
      type: "birthday",
      name: "The Royal Birthday Affair — Noir & Gold",
      shortDescription:
        "Black-tie royal celebration in obsidian noir and antique gold with Cinzel crest, reveal screen, and itinerary.",
      description:
        "Commanding presence in obsidian black and gilded champagne. Features a regal monogram crest ('R'), crown emblem, interactive invitation entrance, evening itinerary, dress code, and formal RSVP.",
      categories: ["Royal Birthday", "Luxury Birthday"],
      defaultPackageId: "luxury",
      startingPrice: 499,
      featured: true,
      previewPath: "BHIRTHDAY/index9.html",
      thumbnail: "shop/thumbnails/birthday-9.webp",
      galleryImages: ["shop/thumbnails/birthday-9.webp"],
      features: [
        "Obsidian Noir & Antique Gold Crest",
        "Cinzel Royal Display Typography",
        "Formal Black-Tie Evening Itinerary",
        "Interactive Unseal & Guest RSVP"
      ],
      customizationInfo:
        "Customize monogram crest initial, celebrant name, gala venue, black-tie notes, and RSVP details."
    },
    {
      id: "bday-10",
      type: "birthday",
      name: "Plum Velvet — Grand Celebration",
      shortDescription:
        "Intimate deep-plum and champagne invitation with refined serif display, background melody, and RSVP.",
      description:
        "Dressed in rich burgundy-plum and luminous gold, Grand Celebration delivers understated luxury for milestone dinners, family gatherings, and elegant evening soirées with built-in melody and RSVP.",
      categories: ["Elegant Birthday", "Royal Birthday"],
      defaultPackageId: "basic",
      startingPrice: 299,
      featured: false,
      previewPath: "BHIRTHDAY/index10.html",
      thumbnail: "shop/thumbnails/birthday-10.webp",
      galleryImages: ["shop/thumbnails/birthday-10.webp"],
      features: [
        "Deep Plum & Gold Evening Palette",
        "Cormorant Garamond Display Type",
        "Gentle Background Melody",
        "Clean Event Details & RSVP"
      ],
      customizationInfo:
        "Replace placeholder date/time, celebrant name, dinner venue, and personal welcome line."
    },
    {
      id: "bday-11",
      type: "birthday",
      name: "Obsidian Starlight — Milestone Gala",
      shortDescription:
        "Sleek obsidian-and-gold gala invitation with animated starlight canvas, countdown clock, music, and RSVP.",
      description:
        "Built for unforgettable milestone birthdays, this midnight-black digital gala features an animated golden starlight canvas, interactive 'Explore the Invitation' entrance, live countdown timer, evening timeline, background music, and RSVP.",
      categories: ["Luxury Birthday", "Royal Birthday"],
      defaultPackageId: "luxury",
      startingPrice: 499,
      featured: false,
      previewPath: "BHIRTHDAY/index11.html",
      thumbnail: "shop/thumbnails/birthday-11.webp",
      galleryImages: ["shop/thumbnails/birthday-11.webp"],
      features: [
        "Animated Golden Starlight Canvas",
        "Interactive Gala Entrance Screen",
        "Live Countdown & Background Music",
        "Full Celebration Timeline & RSVP"
      ],
      customizationInfo:
        "Personalize celebrant name, save-the-date banner, milestone year, venue, and RSVP contact."
    }
  ]
};
