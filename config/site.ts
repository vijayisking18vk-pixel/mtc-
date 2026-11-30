/**
 * MTC N. THANIGA - Site Configuration & Placeholders
 * Single config file listing every placeholder.
 */

export const siteConfig = {
  // Domain
  domain: "https://mtcthaniga.com", // Replace with your production domain (e.g. https://mtcthaniga.in)

  // Identity & Title
  name: {
    en: "MTC N. THANIGA",
    ta: "MTC N. தணிகா",
  },
  role: {
    en: "Makkal Sevagar",
    ta: "மக்கள் சேவகர்",
  },
  titleChip: {
    en: "Chennai North West District Secretary, TVK",
    ta: "சென்னை வடமேற்கு மாவட்டச் செயலாளர், த.வெ.க",
  },
  party: {
    en: "Tamilaga Vettri Kazhagam (TVK)",
    ta: "தமிழக வெற்றிக் கழகம் (த.வெ.க)",
  },
  constituency: {
    en: "Kolathur, Chennai, Tamil Nadu",
    ta: "கொளத்தூர், சென்னை, தமிழ்நாடு",
  },

  // Bus Theme Route Meta
  routeNumber: "TH-83", // Decorative route code (Thaniga 1983)
  routeTerminus: {
    en: "PEOPLE'S SERVICE",
    ta: "மக்கள் சேவை",
  },

  // Contact Channels
  whatsappNumber: "+919840000000", // Placeholder [WHATSAPP_NUMBER]
  email: "contact@mtcthaniga.com", // Placeholder [EMAIL]
  phone: "+919840000000",

  // Office Location
  officeAddress: {
    en: "Kolathur, Chennai, Tamil Nadu, India",
    ta: "கொளத்தூர், சென்னை, தமிழ்நாடு, இந்தியா",
  },

  // Social Links
  socialLinks: {
    twitter: "https://twitter.com/placeholder_thaniga",
    facebook: "https://facebook.com/placeholder_thaniga",
    instagram: "https://instagram.com/placeholder_thaniga",
    youtube: "https://youtube.com/placeholder_thaniga",
  },

  // Official Party Mark Slot
  // Marked as [OFFICIAL_TVK_MARK_IF_PERMITTED]. Set to true and provide asset only as TVK leadership permits.
  enableOfficialTVKMark: false,
  officialTVKMarkPath: "/assets/tvk-official-mark.png",

  // Footer publishing info
  publishedBy: {
    en: "Published by Office of MTC N. Thaniga, Chennai North West - [ADDRESS AS REQUIRED]",
    ta: "வெளியீடு: MTC N. தணிகா அலுவலகம், சென்னை வடமேற்கு",
  },
  copyright: "© 2026 MTC N. Thaniga. All rights reserved.",
  safetyPlate: {
    en: "Let us travel safely on the people's path",
    ta: "பாதுகாப்பாகப் பயணிப்போம் — மக்கள் பாதையில் தணிகா",
  },
} as const;

export type SiteConfig = typeof siteConfig;
