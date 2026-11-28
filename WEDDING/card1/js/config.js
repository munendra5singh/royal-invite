/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION (SAMPLE DUMMY DATA)
 * ============================================================================
 * Replace the sample details below with your own wedding information.
 * ============================================================================
 */

window.WEDDING_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. COUPLE DETAILS
  // --------------------------------------------------------------------------
  couple: {
    brideName: "Ananya",
    groomName: "Rohan",
    brideRole: "The Bride",
    groomRole: "The Groom",
    brideParents: "Daughter of Meera & Vikram Sharma",
    groomParents: "Son of Sunita & Rajesh Malhotra",
    brideBio:
      "An architect with a love for monsoon mornings, handloom textiles, and handwritten letters—bringing warmth and quiet grace into every room.",
    groomBio:
      "A music-loving product designer who brews the best cardamom chai, collects vintage vinyls, and always finds a reason to make everyone smile.",
    monogram: "A & R",
    hashtag: "#AnanyaAndRohan",
  },

  // --------------------------------------------------------------------------
  // 2. WEDDING DATE & COUNTDOWN
  // --------------------------------------------------------------------------
  date: {
    // Sample future date in ISO-8601 format (active live flip-clock countdown)
    weddingDateISO: "2027-02-20T17:30:00+05:30",
    displayDate: "Saturday · 20 February · 2027",
    displayYear: "2027",
    locationShort: "Udaipur, Rajasthan",
  },

  // --------------------------------------------------------------------------
  // 3. RSVP & WHATSAPP INTEGRATION
  // --------------------------------------------------------------------------
  rsvp: {
    // Sample dummy WhatsApp number (replace with real country code + number)
    whatsappPhone: "919876543210",
    rsvpDeadline: "25 January 2027",
  },

  // --------------------------------------------------------------------------
  // 4. BACKGROUND MUSIC
  // --------------------------------------------------------------------------
  music: {
    // Leave empty ("") for the built-in romantic acoustic melody,
    // or set a local audio path such as "assets/audio/wedding-theme.mp3"
    audioUrl: "",
    trackTitle: "Evening Garden Serenade",
  },

  // --------------------------------------------------------------------------
  // 5. VENUE & MAPS
  // --------------------------------------------------------------------------
  venue: {
    name: "The Aravalli Heritage Palace",
    addressLine1: "Lake Pichola Promenade, Pichola Road",
    addressLine2: "Udaipur, Rajasthan 313001",
    country: "India",
    conciergeNote:
      "Complimentary valet parking at the Royal Courtyard Gate · 35 mins from Maharana Pratap Airport",
    mapsQuery: "Lake Pichola, Udaipur, Rajasthan",
    mapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan",
    image: "assets/images/venue-palace.jpg",
  },

  // --------------------------------------------------------------------------
  // 6. PHOTOGRAPHY PATHS (Hero & Couple)
  // --------------------------------------------------------------------------
  images: {
    hero: "assets/images/hero-couple.jpg",
    bride: "assets/images/bride-portrait.jpg",
    groom: "assets/images/groom-portrait.jpg",
  },

  // --------------------------------------------------------------------------
  // 7. OUR LOVE STORY TIMELINE
  // --------------------------------------------------------------------------
  story: [
    {
      id: "first-meeting",
      milestone: "Chapter I",
      title: "First Meeting",
      date: "October 2021 · Jaipur",
      description:
        "A sudden afternoon drizzle led both of us to the same heritage bookshop café. One borrowed umbrella and two cups of masala chai later, hours slipped by effortlessly.",
      image: "assets/images/story-first-meeting.jpg",
      alt: "Two cups of artisanal chai and roses in soft morning light",
    },
    {
      id: "first-date",
      milestone: "Chapter II",
      title: "First Date",
      date: "January 2022 · New Delhi",
      description:
        "Beneath twinkling courtyard lights and the scent of winter jasmine, we shared warm flatbreads, favorite playlists, and the quiet realization that this was something rare.",
      image: "assets/images/story-first-date.jpg",
      alt: "Candlelit garden table for two under warm fairy lights",
    },
    {
      id: "the-proposal",
      milestone: "Chapter III",
      title: "The Proposal",
      date: "November 2025 · Udaipur",
      description:
        "As the golden sun dipped behind the Aravalli hills and rose petals lined the stone pavilion, Rohan knelt with a handwritten note—and Ananya said yes before the question ended.",
      image: "assets/images/story-proposal.jpg",
      alt: "Couple holding hands beneath a rose-covered garden pavilion at sunset",
    },
    {
      id: "forever-together",
      milestone: "Chapter IV",
      title: "Forever Together",
      date: "20 February 2027 · Udaipur",
      description:
        "With the blessings of our parents, laughter of our closest friends, and music filling the courtyard, we cannot wait to begin our forever with you by our side.",
      image: "assets/images/story-forever.jpg",
      alt: "Bride and groom holding hands adorned with henna and rose petals",
    },
  ],

  // --------------------------------------------------------------------------
  // 8. WEDDING EVENTS (5 Celebrations)
  // --------------------------------------------------------------------------
  events: [
    {
      id: "haldi",
      name: "Haldi Ceremony",
      tag: "Morning Sunshine",
      date: "Friday, 19 Feb 2027",
      time: "10:30 AM Onwards",
      venue: "Saffron Courtyard Lawn · The Aravalli Heritage Palace",
      attire: "Sunlit Yellows, Ivory & Floral Prints",
      description:
        "Blessings of fragrant turmeric, rosewater showers, dhol beats, and joyful morning laughter.",
      icon: "sun",
      image: "assets/images/event-haldi.jpg",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan",
    },
    {
      id: "mehndi",
      name: "Mehndi Ceremony",
      tag: "Garden Afternoon",
      date: "Friday, 19 Feb 2027",
      time: "03:30 PM Onwards",
      venue: "Bougainvillea Garden Pavilion · The Aravalli Heritage Palace",
      attire: "Sage Green, Mint & Dusty Rose",
      description:
        "Intricate henna artistry, acoustic folk melodies, and artisanal high tea amidst blooming gardens.",
      icon: "flower-2",
      image: "assets/images/event-mehndi.jpg",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan",
    },
    {
      id: "sangeet",
      name: "Sangeet Night",
      tag: "Starlit Revelry",
      date: "Friday, 19 Feb 2027",
      time: "07:30 PM Onwards",
      venue: "Grand Durbar Terrace · The Aravalli Heritage Palace",
      attire: "Champagne Shimmer & Cocktail Couture",
      description:
        "An unforgettable evening of family performances, live Sufi fusion, and dancing under chandeliers.",
      icon: "music",
      image: "assets/images/event-sangeet.jpg",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan",
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      tag: "Sacred Vows",
      date: "Saturday, 20 Feb 2027",
      time: "05:30 PM · Baraat & Pheras",
      venue: "Lotus Mandap Waterfront · The Aravalli Heritage Palace",
      attire: "Heritage Ivory, Pastels & Zari Gold",
      description:
        "Royal Baraat welcome, Varmala at golden dusk, and sacred Saptapadi vows around the holy fire.",
      icon: "heart",
      image: "assets/images/event-wedding.jpg",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan",
    },
    {
      id: "reception",
      name: "Reception",
      tag: "Candlelit Banquet",
      date: "Sunday, 21 Feb 2027",
      time: "08:00 PM Onwards",
      venue: "Royal Banyan Lawn · The Aravalli Heritage Palace",
      attire: "Black Tie Indian & Timeless Elegance",
      description:
        "A warm candlelit banquet beneath ancient banyan trees with heartfelt toasts and timeless melodies.",
      icon: "sparkles",
      image: "assets/images/event-reception.jpg",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan",
    },
  ],

  // --------------------------------------------------------------------------
  // 9. GALLERY IMAGES
  // --------------------------------------------------------------------------
  gallery: [
    {
      src: "assets/images/hero-couple.jpg",
      alt: "Ananya and Rohan seated beneath a floral wedding canopy",
      caption: "Golden Hour Ceremony",
      aspect: "landscape",
    },
    {
      src: "assets/images/bride-portrait.jpg",
      alt: "Editorial bridal portrait of Ananya in traditional jewelry",
      caption: "Bridal Radiance",
      aspect: "portrait",
    },
    {
      src: "assets/images/gallery-invitation.jpg",
      alt: "Botanical wedding stationery suite with silk ribbon and dried florals",
      caption: "Bespoke Keepsakes",
      aspect: "landscape",
    },
    {
      src: "assets/images/story-first-date.jpg",
      alt: "Outdoor candlelit garden dinner table with crystal chandelier",
      caption: "Twilight Dinner",
      aspect: "portrait",
    },
    {
      src: "assets/images/event-wedding.jpg",
      alt: "Sacred wedding rituals beneath floral mandap",
      caption: "The Sacred Mandap",
      aspect: "landscape",
    },
    {
      src: "assets/images/groom-portrait.jpg",
      alt: "Editorial portrait of Rohan in traditional Indian wedding attire",
      caption: "Timeless Poise",
      aspect: "portrait",
    },
    {
      src: "assets/images/event-mehndi.jpg",
      alt: "Hands adorned with intricate bridal henna patterns",
      caption: "Henna Artistry",
      aspect: "landscape",
    },
    {
      src: "assets/images/story-forever.jpg",
      alt: "Henna-adorned hands clasped together in celebration",
      caption: "Hand in Hand",
      aspect: "landscape",
    },
    {
      src: "assets/images/event-haldi.jpg",
      alt: "Marigold and jasmine floral garlands in morning light",
      caption: "Marigold Blessings",
      aspect: "landscape",
    },
    {
      src: "assets/images/venue-palace.jpg",
      alt: "Heritage palace overlooking Lake Pichola in Udaipur",
      caption: "The Celebration Estate",
      aspect: "landscape",
    },
  ],

  // --------------------------------------------------------------------------
  // 10. DRESS CODE PALETTE & SUGGESTIONS
  // --------------------------------------------------------------------------
  dressCode: {
    headlineNote: "Suggested dress code: Heritage Pastels, Botanical Silks & Festive Elegance",
    swatches: [
      { name: "Ivory Silk", hex: "#e8dfc9", role: "Base & Drapes" },
      { name: "Champagne Gold", hex: "#c9a96e", role: "Zari & Accents" },
      { name: "Botanical Sage", hex: "#aab39b", role: "Garden Pastels" },
      { name: "Dusty Rose", hex: "#d6aaa0", role: "Floral Tones" },
      { name: "Deep Cypress", hex: "#4a5948", role: "Evening Depth" },
    ],
    suggestions: [
      {
        title: "For Her",
        items:
          "Handloom organza sarees, pastel floral lehengas, embroidered anarkalis, and soft silk dupattas paired with pearls or kundan.",
      },
      {
        title: "For Him",
        items:
          "Tailored ivory or sage kurtas, raw-silk bandhgalas, subtle Nehru jackets, and classic sherwanis with pocket squares.",
      },
    ],
  },
};
