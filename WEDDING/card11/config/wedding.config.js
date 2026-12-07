/**
 * ============================================================================
 * CENTRALIZED WEDDING DATA CONFIGURATION (weddingData.js)
 * ----------------------------------------------------------------------------
 * Single source of truth for couple details, families, 5 festivities,
 * 6 love story memories, 6-category photo gallery, 12 scrapbook chapters,
 * venue & Google Maps directions, and RSVP settings.
 * ============================================================================
 */
window.WEDDING_DATA = {
  meta: {
    title: "Aanya & Aarav — Royal Wedding Invitation | 18 February 2027",
    description:
      "You are cordially invited to celebrate the royal wedding of Aanya Sharma and Aarav Mehta at The Royal Raj Vilas Palace, Jaipur on 18 February 2027.",
    themeColor: "#581122",
    hashtag: "#AanyaKiAarav",
    establishedYear: "2027",
    siteUrl: ""
  },

  couple: {
    bride: {
      firstName: "Aanya",
      fullName: "Aanya Sharma",
      age: 25,
      title: "The Bride",
      lineage: "Daughter of Sunita Sharma & Rajesh Sharma",
      hometown: "Jaipur, Rajasthan",
      educationOrCraft: "Age 25 · Heritage & Design Enthusiast",
      bio: "A creative soul who finds happiness in traditions, family, and little moments of life.",
      quote: "In every tradition and quiet smile, I found my forever with you.",
      portrait: "assets/images/bride-portrait.jpg",
      fallbackPortrait: "assets/images/couple-hero.jpg"
    },
    groom: {
      firstName: "Aarav",
      fullName: "Aarav Mehta",
      age: 28,
      title: "The Groom",
      lineage: "Son of Neelam Mehta & Vikram Mehta",
      hometown: "Udaipur, Rajasthan",
      educationOrCraft: "Age 28 · Passionate Traveller & Explorer",
      bio: "A passionate traveller who believes that life's most beautiful journey begins with the right person.",
      quote: "Every road across the world quietly led me home to you.",
      portrait: "assets/images/groom-portrait.jpg",
      fallbackPortrait: "assets/images/groom-portrait-fallback.jpg"
    },
    monogram: "A & A",
    displayNames: "Aanya & Aarav",
    heroSubtitle: "Two hearts, two royal cities, one timeless forever"
  },

  wedding: {
    ceremonyDateISO: "2027-02-18T18:00:00+05:30",
    displayDate: "18 February 2027",
    celebrationSpan: "15 – 19 February 2027",
    city: "Jaipur, Rajasthan, India",
    venueHeadline: "The Royal Raj Vilas Palace, Jaipur",
    invitationVerse:
      "With the blessings of our elders and loved ones, we joyfully invite you to celebrate the union of Aanya & Aarav.",
    sanskritBlessing: "ॐ श्री गणेशाय नमः · शुभ विवाह"
  },

  media: {
    introVideo: "gemini_generated_video_f1a6e87a.mp4",
    introPoster: "assets/images/intro-poster.jpg",
    heroFallbackImage: "assets/images/couple-hero.jpg",
    music: {
      src: "",
      title: "Raag Yaman · Royal Ambient",
      autoPlayAfterIntro: true,
      defaultVolume: 0.35
    },
    videos: [
      {
        id: "palace-doors-film",
        title: "The Royal Palace Doors",
        subtitle: "Official Invitation Film",
        duration: "0:10",
        src: "gemini_generated_video_f1a6e87a.mp4",
        poster: "assets/images/intro-poster.jpg",
        description:
          "Carved heritage doors swing open at The Royal Raj Vilas Palace to welcome you into our celebrations."
      }
    ]
  },

  events: [
    {
      id: "haldi",
      name: "Haldi Ceremony",
      tag: "Ceremony I · 15 Feb",
      date: "15 February 2027",
      time: "10:00 AM",
      venue: "Palace Garden Courtyard",
      description:
        "A beautiful morning filled with sunshine, laughter, turmeric traditions, and family blessings.",
      dressCode: "Yellow and Floral",
      palette: ["#F2B729", "#FCEBB6", "#E58A2B"],
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Royal+Raj+Vilas+Palace+Jaipur+Rajasthan+India",
      image: "assets/images/event-haldi.jpg",
      fallbackImage: "assets/images/couple-hero.jpg"
    },
    {
      id: "mehndi",
      name: "Mehndi Celebration",
      tag: "Ceremony II · 16 Feb",
      date: "16 February 2027",
      time: "04:00 PM",
      venue: "Royal Garden Terrace",
      description:
        "An enchanting evening of intricate mehndi designs, music, laughter, and unforgettable memories.",
      dressCode: "Green and Pastel",
      palette: ["#2A6F4E", "#E6B3BA", "#F6E7D8"],
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Royal+Raj+Vilas+Palace+Jaipur+Rajasthan+India",
      image: "assets/images/event-mehndi.jpg",
      fallbackImage: "assets/images/couple-engagement.jpg"
    },
    {
      id: "sangeet",
      name: "Sangeet Night",
      tag: "Ceremony III · 17 Feb",
      date: "17 February 2027",
      time: "07:00 PM",
      venue: "Grand Palace Ballroom",
      description:
        "An unforgettable night of family performances, music, dancing, and celebration.",
      dressCode: "Royal Indian Festive",
      palette: ["#581122", "#DFC08B", "#261216"],
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Royal+Raj+Vilas+Palace+Jaipur+Rajasthan+India",
      image: "assets/images/event-sangeet.jpg",
      fallbackImage: "assets/images/couple-engagement.jpg"
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      tag: "Ceremony IV · 18 Feb",
      date: "18 February 2027",
      time: "06:00 PM",
      venue: "Main Wedding Mandap",
      description:
        "A beautiful traditional wedding ceremony where two souls begin their forever journey.",
      dressCode: "Heritage Indian Formals",
      palette: ["#7D172B", "#FFF4E6", "#C89B4F"],
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Royal+Raj+Vilas+Palace+Jaipur+Rajasthan+India",
      image: "assets/images/event-wedding.jpg",
      fallbackImage: "assets/images/couple-hero.jpg"
    },
    {
      id: "reception",
      name: "Grand Reception",
      tag: "Ceremony V · 19 Feb",
      date: "19 February 2027",
      time: "07:30 PM",
      venue: "Royal Banquet Hall",
      description:
        "Join us for a magical evening celebrating love, togetherness, and a beautiful new beginning.",
      dressCode: "Formal and Elegant",
      palette: ["#2D1816", "#DFC08B", "#F8F0E4"],
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Royal+Raj+Vilas+Palace+Jaipur+Rajasthan+India",
      image: "assets/images/event-reception.jpg",
      fallbackImage: "assets/images/couple-engagement.jpg"
    }
  ],

  story: [
    {
      step: "01",
      phase: "The First Meeting",
      title: "Where Two Worlds Crossed",
      date: "August 2022",
      location: "Jaipur, Rajasthan",
      description: "Sometimes the most beautiful stories begin with an unexpected meeting.",
      image: "assets/images/palace-venue.jpg",
      fallbackImage: "assets/images/couple-hero.jpg"
    },
    {
      step: "02",
      phase: "The First Conversation",
      title: "A Conversation to Remember",
      date: "September 2022",
      location: "Jaipur & Udaipur",
      description: "A simple conversation slowly became our favourite part of every day.",
      image: "assets/images/bride-portrait.jpg",
      fallbackImage: "assets/images/couple-hero.jpg"
    },
    {
      step: "03",
      phase: "The First Date",
      title: "An Evening to Remember",
      date: "December 2022",
      location: "Jaipur Courtyard",
      description: "One beautiful evening, endless conversations, and memories that stayed forever.",
      image: "assets/images/couple-hero.jpg",
      fallbackImage: "assets/images/couple-engagement.jpg"
    },
    {
      step: "04",
      phase: "The Engagement",
      title: "An Effortless Forever",
      date: "November 2026",
      location: "Udaipur Lakefront",
      description: "Surrounded by warm lights and heartfelt emotion, a cherished question was asked and answered.",
      image: "assets/images/couple-engagement.jpg",
      fallbackImage: "assets/images/couple-hero.jpg"
    },
    {
      step: "05",
      phase: "The Families Meet",
      title: "Two Families, One Bond",
      date: "December 2026",
      location: "Sharma & Mehta Residences",
      description: "Two families came together to celebrate the beginning of a beautiful relationship.",
      image: "assets/images/event-sangeet.jpg",
      fallbackImage: "assets/images/couple-hero.jpg"
    },
    {
      step: "06",
      phase: "The Wedding",
      title: "Forever Begins Here",
      date: "February 2027",
      location: "The Royal Raj Vilas Palace, Jaipur",
      description: "And now, our favourite story is ready for its most beautiful chapter.",
      image: "assets/images/event-wedding.jpg",
      fallbackImage: "assets/images/couple-hero.jpg"
    }
  ],

  gallery: {
    categories: [
      { id: "all", label: "All" },
      { id: "couple", label: "Couple" },
      { id: "ceremonies", label: "Ceremonies" },
      { id: "palace", label: "Palace" },
      { id: "family", label: "Family" },
      { id: "celebrations", label: "Celebrations" }
    ],
    photos: [
      {
        id: "g1",
        category: "couple",
        title: "Beneath the Marigold Arch",
        caption: "Aanya & Aarav · Royal Portrait",
        src: "assets/images/couple-hero.jpg"
      },
      {
        id: "g2",
        category: "couple",
        title: "The Royal Bride",
        caption: "Aanya Sharma · Jaipur Heritage",
        src: "assets/images/bride-portrait.jpg"
      },
      {
        id: "g3",
        category: "couple",
        title: "The Royal Groom",
        caption: "Aarav Mehta · Ivory Sherwani",
        src: "assets/images/groom-portrait.jpg",
        fallbackSrc: "assets/images/groom-portrait-fallback.jpg"
      },
      {
        id: "g4",
        category: "couple",
        title: "An Effortless Forever",
        caption: "Engagement Twilight Memory",
        src: "assets/images/couple-engagement.jpg"
      },
      {
        id: "g5",
        category: "ceremonies",
        title: "Sunlit Haldi Morning",
        caption: "15 February 2027 · Palace Garden Courtyard",
        src: "assets/images/event-haldi.jpg"
      },
      {
        id: "g6",
        category: "ceremonies",
        title: "Royal Mehndi Terrace",
        caption: "16 February 2027 · Green & Pastel Soirée",
        src: "assets/images/event-mehndi.jpg"
      },
      {
        id: "g7",
        category: "celebrations",
        title: "Sangeet Gala Ballroom",
        caption: "17 February 2027 · Music & Dance",
        src: "assets/images/event-sangeet.jpg"
      },
      {
        id: "g8",
        category: "ceremonies",
        title: "The Sacred Mandap",
        caption: "18 February 2027 · Wedding Ceremony",
        src: "assets/images/event-wedding.jpg"
      },
      {
        id: "g9",
        category: "celebrations",
        title: "Grand Royal Reception",
        caption: "19 February 2027 · Royal Banquet Hall",
        src: "assets/images/event-reception.jpg"
      },
      {
        id: "g10",
        category: "palace",
        title: "The Royal Raj Vilas Palace",
        caption: "Jaipur, Rajasthan, India",
        src: "assets/images/palace-venue.jpg"
      },
      {
        id: "g11",
        category: "palace",
        title: "Carved Palace Doors",
        caption: "Welcoming Loved Ones to Jaipur",
        src: "assets/images/intro-poster.jpg"
      },
      {
        id: "g12",
        category: "family",
        title: "Sharma & Mehta Blessings",
        caption: "Two Families Becoming One",
        src: "assets/images/couple-hero.jpg"
      }
    ]
  },

  scrapbook: [
    {
      layout: "cover",
      leftKicker: "CHAPTER 01 · SAVE THE DATE",
      caption: "Aanya & Aarav,\n18 February 2027.",
      photo: "assets/images/couple-hero.jpg",
      photoAlt: "Aanya and Aarav beneath the floral palace arch",
      rightKicker: "ROYAL INVITATION",
      title: "Save the Date",
      copy: "18 February 2027\nThe Royal Raj Vilas Palace, Jaipur\n\nWith joyful hearts, we invite you to celebrate the beginning of our forever.",
      stamp: "18 FEB\n2027",
      badge: "01 · Save the Date",
      handwrittenNote: "The beginning of forever"
    },
    {
      layout: "arch-portrait",
      leftKicker: "CHAPTER 02 · MEET THE BRIDE",
      caption: "Grace rooted in\ntradition & joy.",
      photo: "assets/images/bride-portrait.jpg",
      photoAlt: "Bride Aanya Sharma in burgundy lehenga",
      rightKicker: "THE BRIDE · JAIPUR",
      title: "Aanya Sharma",
      copy: "Age 25 · Jaipur, Rajasthan\nDaughter of Sunita & Rajesh Sharma.\n\nA creative soul who finds happiness in traditions, family, and little moments of life.",
      stamp: "JAIPUR\nBRIDE",
      badge: "02 · Meet the Bride",
      handwrittenNote: "Radiant in royal burgundy"
    },
    {
      layout: "polaroid-pin",
      leftKicker: "CHAPTER 03 · MEET THE GROOM",
      caption: "Warmth, strength &\na traveller's heart.",
      photo: "assets/images/groom-portrait.jpg",
      fallbackPhoto: "assets/images/groom-portrait-fallback.jpg",
      photoAlt: "Groom Aarav Mehta in ivory sherwani",
      rightKicker: "THE GROOM · UDAIPUR",
      title: "Aarav Mehta",
      copy: "Age 28 · Udaipur, Rajasthan\nSon of Neelam & Vikram Mehta.\n\nA passionate traveller who believes that life's most beautiful journey begins with the right person.",
      stamp: "UDAIPUR\nGROOM",
      badge: "03 · Meet the Groom",
      handwrittenNote: "Home is wherever you are"
    },
    {
      layout: "full-bleed",
      leftKicker: "CHAPTER 04 · AUGUST 2022",
      caption: "Where two worlds\nunexpectedly crossed.",
      photo: "assets/images/palace-venue.jpg",
      photoAlt: "Heritage Rajasthani palace courtyard at dusk",
      rightKicker: "OUR FIRST MEETING",
      title: "Our First Meeting",
      copy: "August 2022 · Jaipur\n\nSometimes the most beautiful stories begin with an unexpected meeting that quietly changes everything.",
      stamp: "AUG\n2022",
      badge: "04 · First Meeting",
      handwrittenNote: "A serendipitous afternoon"
    },
    {
      layout: "polaroid-pin",
      leftKicker: "CHAPTER 05 · DECEMBER 2022",
      caption: "Endless talks &\ntimeless laughter.",
      photo: "assets/images/couple-engagement.jpg",
      photoAlt: "Aanya and Aarav smiling together on a palace balcony",
      rightKicker: "AN EVENING TO REMEMBER",
      title: "Our First Date",
      copy: "December 2022\n\nOne beautiful evening, endless conversations, and warm memories that stayed forever.",
      stamp: "DEC\n2022",
      badge: "05 · First Date",
      handwrittenNote: "Hours slipped away like minutes"
    },
    {
      layout: "ticket-stub",
      leftKicker: "CHAPTER 06 · 15 FEBRUARY 2027",
      caption: "Sunshine, marigolds\n& golden blessings.",
      photo: "assets/images/event-haldi.jpg",
      fallbackPhoto: "assets/images/couple-hero.jpg",
      photoAlt: "Haldi courtyard decorated with marigolds and brass bowls",
      rightKicker: "10:00 AM · COURTYARD",
      title: "Haldi Celebration",
      copy: "15 February 2027 · 10:00 AM\nPalace Garden Courtyard · Dress: Yellow & Floral\n\nA beautiful morning filled with sunshine, laughter, and turmeric traditions.",
      stamp: "15 FEB\nHALDI",
      badge: "06 · Haldi",
      handwrittenNote: "Golden petals & joyful songs"
    },
    {
      layout: "arch-portrait",
      leftKicker: "CHAPTER 07 · 16 FEBRUARY 2027",
      caption: "Henna, folk songs\n& pastel gardens.",
      photo: "assets/images/event-mehndi.jpg",
      fallbackPhoto: "assets/images/couple-engagement.jpg",
      photoAlt: "Royal Garden Terrace decorated for Mehndi celebration",
      rightKicker: "04:00 PM · GARDEN TERRACE",
      title: "Mehndi Memories",
      copy: "16 February 2027 · 04:00 PM\nRoyal Garden Terrace · Dress: Green & Pastel\n\nAn enchanting evening of intricate mehndi designs, music, and laughter.",
      stamp: "16 FEB\nMEHNDI",
      badge: "07 · Mehndi",
      handwrittenNote: "Intricate patterns & jasmine"
    },
    {
      layout: "full-bleed",
      leftKicker: "CHAPTER 08 · 17 FEBRUARY 2027",
      caption: "Chandeliers, music\n& joyous dance.",
      photo: "assets/images/event-sangeet.jpg",
      fallbackPhoto: "assets/images/couple-engagement.jpg",
      photoAlt: "Grand Palace Ballroom lit with chandeliers for Sangeet Night",
      rightKicker: "07:00 PM · BALLROOM",
      title: "Royal Sangeet",
      copy: "17 February 2027 · 07:00 PM\nGrand Palace Ballroom · Dress: Royal Indian Festive\n\nAn unforgettable night of family performances, music, dancing, and celebration.",
      stamp: "17 FEB\nSANGEET",
      badge: "08 · Sangeet",
      handwrittenNote: "Dancing into the night"
    },
    {
      layout: "ticket-stub",
      leftKicker: "CHAPTER 09 · 18 FEBRUARY 2027",
      caption: "Two souls united\nin sacred tradition.",
      photo: "assets/images/couple-hero.jpg",
      photoAlt: "Aanya and Aarav in royal wedding attire",
      rightKicker: "06:00 PM · MAIN MANDAP",
      title: "Wedding Ceremony",
      copy: "18 February 2027 · 06:00 PM\nMain Wedding Mandap · Dress: Heritage Indian Formals\n\nA beautiful traditional ceremony where two souls begin their forever journey.",
      stamp: "18 FEB\nVIVAAH",
      badge: "09 · Wedding",
      handwrittenNote: "Seven sacred vows"
    },
    {
      layout: "full-bleed",
      leftKicker: "CHAPTER 10 · 18 FEBRUARY 2027",
      caption: "Beneath flowers,\ndiyas & blessings.",
      photo: "assets/images/event-wedding.jpg",
      fallbackPhoto: "assets/images/couple-hero.jpg",
      photoAlt: "Ornate lakeside wedding mandap illuminated by diyas",
      rightKicker: "THE ROYAL RAJ VILAS PALACE",
      title: "The Royal Mandap",
      copy: "Main Wedding Mandap · Jaipur\n\nDraped in roses, marigolds, and glowing diyas as Aanya & Aarav take the sacred pheras.",
      stamp: "SACRED\nMANDAP",
      badge: "10 · Royal Mandap",
      handwrittenNote: "Illuminated by twilight"
    },
    {
      layout: "polaroid-pin",
      leftKicker: "CHAPTER 11 · TWO FAMILIES",
      caption: "Guided by the love\nof our elders.",
      photo: "assets/images/intro-poster.jpg",
      photoAlt: "Carved royal Rajasthani doors adorned with marigold garlands",
      rightKicker: "SHARMA & MEHTA FAMILIES",
      title: "Family Blessings",
      copy: "Sunita & Rajesh Sharma\nNeelam & Vikram Mehta\n\nTwo loving families unite in gratitude and joy to bless Aanya & Aarav.",
      stamp: "WITH\nBLESSINGS",
      badge: "11 · Family Blessings",
      handwrittenNote: "Two families, one bond"
    },
    {
      layout: "finale-seal",
      leftKicker: "CHAPTER 12 · 19 FEBRUARY 2027",
      caption: "A magical new\nbeginning together.",
      photo: "assets/images/event-reception.jpg",
      fallbackPhoto: "assets/images/couple-engagement.jpg",
      photoAlt: "Candlelit Royal Banquet Hall for Grand Reception",
      rightKicker: "07:30 PM · BANQUET HALL",
      title: "Forever Begins",
      copy: "19 February 2027 · 07:30 PM\nRoyal Banquet Hall · Dress: Formal & Elegant\n\nJoin us for a magical reception celebrating love, togetherness, and a new beginning.",
      stamp: "FOREVER\nBEGINS",
      badge: "12 · Forever Begins",
      handwrittenNote: "We cannot wait to celebrate with you"
    }
  ],

  venue: {
    name: "The Royal Raj Vilas Palace",
    city: "Jaipur",
    state: "Rajasthan",
    country: "India",
    subtitle: "Jaipur, Rajasthan, India",
    fullAddress: "The Royal Raj Vilas Palace, Jaipur, Rajasthan, India",
    arrivalNote:
      "Complimentary valet parking and royal hospitality escort available at the Palace Main Courtyard Gate.",
    image: "assets/images/palace-venue.jpg",
    fallbackImage: "assets/images/couple-engagement.jpg",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=The+Royal+Raj+Vilas+Palace+Jaipur+Rajasthan+India",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Rajvilas%20Palace%20Jaipur%20Rajasthan%20India&t=&z=13&ie=UTF8&iwloc=&output=embed",
    travelLogistics: [
      { label: "Jaipur International Airport (JAI)", detail: "18 km · ~30 minutes chauffeur transfer" },
      { label: "Jaipur Junction Railway Station", detail: "12 km · ~25 minutes to Palace Gate" },
      { label: "Hospitality Check-In", detail: "Palace Welcome Lounge opens at 09:00 AM daily" }
    ],
    nearbyStays: [
      {
        name: "Raj Vilas Heritage Suites",
        tier: "Main Wedding Venue",
        distance: "On-site at The Royal Raj Vilas Palace",
        note: "Reserved wedding block for family and outstation guests."
      },
      {
        name: "Rambagh Royal Residency",
        tier: "5-Star Heritage Partner",
        distance: "15 mins from Palace Courtyard",
        note: "Complimentary shuttle transfers before every ceremony."
      },
      {
        name: "Pink City Boutique Haveli",
        tier: "Luxury Boutique Stay",
        distance: "12 mins from Wedding Venue",
        note: "Mention Aanya & Aarav Wedding at check-in."
      }
    ]
  },

  families: {
    traditionalMessage:
      "With boundless joy and reverence, the Sharma and Mehta families cordially invite you to grace the wedding celebrations of Aanya and Aarav.",
    blessingsNote:
      "Your presence, warm smiles, and heartfelt blessings are the greatest gift we could ask for as our children begin their life together.",
    brideFamily: {
      houseTitle: "Bride's Family · Jaipur",
      parents: "Sunita Sharma & Rajesh Sharma",
      elders: "Warmly inviting you from Jaipur, Rajasthan",
      siblingsAndKin: "Together with the entire Sharma family and loved ones."
    },
    groomFamily: {
      houseTitle: "Groom's Family · Udaipur",
      parents: "Neelam Mehta & Vikram Mehta",
      elders: "Warmly inviting you from Udaipur, Rajasthan",
      siblingsAndKin: "Together with the entire Mehta family and loved ones."
    }
  },

  rsvp: {
    deadline: "15 January 2027",
    whatsappNumber: "",
    whatsappDisplay: "WhatsApp Demo / Hospitality Desk",
    conciergeName: "Sharma & Mehta Hospitality Desk",
    apiEndpoint: ""
  },

  guestExperience: {
    conciergeContacts: [
      {
        role: "Bride's Family Hospitality",
        name: "Rajesh & Sunita Sharma",
        phone: "Demo Hospitality Desk",
        email: "Jaipur, Rajasthan"
      },
      {
        role: "Groom's Family Hospitality",
        name: "Vikram & Neelam Mehta",
        phone: "Demo Travel Desk",
        email: "Udaipur, Rajasthan"
      }
    ],
    dressCodeSummary: [
      { event: "Haldi Ceremony (15 Feb)", attire: "Yellow and Floral" },
      { event: "Mehndi Celebration (16 Feb)", attire: "Green and Pastel" },
      { event: "Sangeet Night (17 Feb)", attire: "Royal Indian Festive" },
      { event: "Wedding Ceremony (18 Feb)", attire: "Heritage Indian Formals" },
      { event: "Grand Reception (19 Feb)", attire: "Formal and Elegant" }
    ],
    initialWishes: [
      {
        name: "Sunita & Rajesh Sharma",
        relation: "Parents of the Bride · Jaipur",
        message: "May your new home always be filled with laughter, kindness, and endless blessings, Aanya & Aarav."
      },
      {
        name: "Neelam & Vikram Mehta",
        relation: "Parents of the Groom · Udaipur",
        message: "Welcoming Aanya into our hearts with so much love. Wishing you both a lifetime of adventures together."
      },
      {
        name: "Meera & Kabir",
        relation: "Best Friends",
        message: "From August 2022 to The Royal Raj Vilas Palace—watching your story unfold has been pure magic!"
      }
    ]
  }
};

// Keep backwards compatibility alias
window.WEDDING_CONFIG = window.WEDDING_DATA;
