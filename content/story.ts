/**
 * MTC N. THANIGA - Story Chapters and Multilingual Content
 * 
 * 2D MTC BUS THEME - SHORT, SCANNABLE BUS TICKET DECK
 * - Max 8-word headlines, max 18-word lines
 * - Chips & counters for facts, collapsed "More / மேலும்" for full details
 * - Strict adherence to verified facts only
 */

export interface TicketChip {
  label: { ta: string; en: string };
  icon?: string;
  badge?: string;
}

export interface TicketCounter {
  value: string;
  suffix?: string;
  label: { ta: string; en: string };
}

export interface StoryChapter {
  id: string;
  stopNumber: number;
  stopCode: string;
  yearOrStop: string;
  destinationTitle: {
    ta: string;
    en: string;
  };
  headline: {
    ta: string;
    en: string;
  };
  shortLine: {
    ta: string;
    en: string;
  };
  chips?: TicketChip[];
  counters?: TicketCounter[];
  moreDetails?: {
    summary: { ta: string; en: string };
    items: { ta: string; en: string }[];
  };
  timeline?: {
    stage: string;
    post: { ta: string; en: string };
    jurisdiction?: { ta: string; en: string };
  }[];
  films?: {
    title: { ta: string; en: string };
    tag: { ta: string; en: string };
  }[];
  images?: {
    src: string;
    alt: { ta: string; en: string };
    caption?: { ta: string; en: string };
    objectPosition?: string;
  }[];
}

export const storyContent = {
  header: {
    routeNumber: "MTC",
    taglinePrimary: {
      ta: "மக்கள் பாதையில் தணிகா",
      en: "Thaniga on the People's Path",
    },
    taglineAlternate1: {
      ta: "உங்கள் பிரச்சனை, என் பொறுப்பு",
      en: "Your Problem, My Responsibility",
    },
    taglineAlternate2: {
      ta: "எப்போதும் உங்களுடன்",
      en: "Always Beside You",
    },
    positioning: {
      ta: "மக்களை விட்டு ஒருபோதும் பிரியாமல், மக்களோடு மக்களாக வளர்ந்த எளிய உழைப்பாளி.",
      en: "An ordinary working man who became a leader without ever leaving the people.",
    },
    scrollCue: {
      ta: "பயணத்தைத் தொடங்குங்கள்",
      en: "Start the journey",
    },
    nextStopLabel: {
      ta: "அடுத்த நிறுத்தம்",
      en: "Next stop",
    },
    reservedSeatSticker: {
      ta: "மக்கள் சேவை",
      en: "PEOPLE'S SERVICE",
    },
  },

  stops: [
    // Stop 1 · 1983 · எழும்பூர்
    {
      id: "stop-1-egmore",
      stopNumber: 1,
      stopCode: "ST-01",
      yearOrStop: "1983",
      destinationTitle: { ta: "எழும்பூர்", en: "Egmore" },
      headline: {
        ta: "பயணத்தின் தொடக்கம்.",
        en: "The journey begins here.",
      },
      shortLine: {
        ta: "சென்னை எழும்பூரில் உழைக்கும் எளிய குடும்பத்தில் பிறந்தார்.",
        en: "Born into a humble, hardworking family in Egmore, Chennai.",
      },
      chips: [
        { label: { ta: "28 மே 1983", en: "28 May 1983" }, icon: "calendar" },
        { label: { ta: "சென்னை எழும்பூர்", en: "Egmore, Chennai" }, icon: "map-pin" },
      ],
      moreDetails: {
        summary: { ta: "பெற்றோர் மற்றும் பின்னணி", en: "Parents & Background" },
        items: [
          { ta: "பெற்றோர்: திரு. வி. நடராஜன் — திருமதி என். குப்பம்மாள்.", en: "Parents: V. Natarajan and N. Kupammal." },
          { ta: "உழைக்கும் சாமானிய மக்களின் அன்றாட வாழ்வியலைச் சிறுவயதிலிருந்தே நேரில் உணர்ந்து வளர்ந்தார்.", en: "Raised with an intuitive understanding of working-class realities." },
        ],
      },
    },

    // Stop 2 · பள்ளி நாட்கள்
    {
      id: "stop-2-school",
      stopNumber: 2,
      stopCode: "ST-02",
      yearOrStop: "பள்ளி",
      destinationTitle: { ta: "பள்ளி நாட்கள்", en: "School Days" },
      headline: {
        ta: "கல்வியும் முதல் பாடங்களும்.",
        en: "The very first lessons.",
      },
      shortLine: {
        ta: "கொளத்தூர் சுற்றுவட்டாரப் பள்ளிகளில் பயின்ற பள்ளிப் பருவம்.",
        en: "Educated in the classrooms and neighbourhood schools of Kolathur.",
      },
      chips: [
        { label: { ta: "விவேகானந்தா பள்ளி (UKG வரை)", en: "Vivekananda School (till UKG)" } },
        { label: { ta: "மாநகராட்சிப் பள்ளி (வகுப்பு 1-5)", en: "Corporation School (Classes 1-5)" } },
        { label: { ta: "ஜானகிராமன் பள்ளி", en: "Janakiraman School" } },
        { label: { ta: "ஜமாலியா மேல்நிலைப் பள்ளி (வகுப்பு 6-10)", en: "Jamalia Higher Sec. School (6-10)" } },
      ],
      moreDetails: {
        summary: { ta: "பள்ளி விவரங்கள்", en: "Education Details" },
        items: [
          { ta: "கொளத்தூர் விவேகானந்தா பள்ளியில் ஆரம்பக் கல்வி (UKG வரை) பயின்றார்.", en: "Attended Vivekananda School, Kolathur up to UKG." },
          { ta: "மாநகராட்சி மற்றும் ஜானகிராமன் பள்ளிகளில் 1 முதல் 5-ஆம் வகுப்பு வரை படித்தார்.", en: "Studied Classes 1 to 5 at Corporation & Janakiraman schools." },
          { ta: "ஜமாலியா மேல்நிலைப் பள்ளியில் 6 முதல் 10-ஆம் வகுப்பு வரை பள்ளிப் படிப்பை நிறைவு செய்தார்.", en: "Completed high school at Jamalia Higher Secondary School (Classes 6 to 10)." },
        ],
      },
    },

    // Stop 3 · பன்முக உழைப்பு
    {
      id: "stop-3-craftsman",
      stopNumber: 3,
      stopCode: "ST-03",
      yearOrStop: "உழைப்பு",
      destinationTitle: { ta: "பன்முக உழைப்பு", en: "Skilled Trades & Labour" },
      headline: {
        ta: "உழைப்பால் உயர்ந்த பன்முகத் திறன்.",
        en: "Learned every honest trade.",
      },
      shortLine: {
        ta: "வியர்வை சிந்தி நேர்மையாக உழைத்துப் பல தொழில்களைக் கற்ற கரங்கள்.",
        en: "Hands forged through genuine, honest manual labour.",
      },
      chips: [
        { label: { ta: "மின்பணியாளர் (Electrician)", en: "Electrical" }, icon: "bulb" },
        { label: { ta: "தச்சுப் பணி (Carpenter)", en: "Carpentry" }, icon: "hammer" },
        { label: { ta: "வர்ணப் பூச்சு (Painter)", en: "Painting" }, icon: "brush" },
      ],
      moreDetails: {
        summary: { ta: "உழைப்பின் அனுபவம்", en: "Work Experience" },
        items: [
          { ta: "எந்தத் தொழிலையும் தயங்காமல் பொறுப்போடு கற்றுச் சிறப்பாகச் செய்யும் பண்பால், அனைவராலும் போற்றப்படும் 'பன்முகத் திறனாளர்' என்ற நற்பெயரைப் பெற்றார்.", en: "Earned the reputation of 'one who knows every trade' by taking pride in all manual work." },
          { ta: "உழைப்பின் சவால்களை நேரில் அனுபவித்து வாழ்ந்ததால், சாமானிய மக்களின் அன்றாடச் சுமைகளை ஆழமாகப் புரிந்துகொண்டவர்.", en: "Having lived through manual toil, I feel the daily struggles of working families in my bones." },
        ],
      },
    },

    // Stop 4 · 1998 · ரசிகர் மன்றம்
    {
      id: "stop-4-mandram",
      stopNumber: 4,
      stopCode: "ST-04",
      yearOrStop: "1998",
      destinationTitle: { ta: "ரசிகர் மன்றம்", en: "Rasigar Mandram" },
      headline: {
        ta: "ஒரே இயக்கம், ஒரே பாதை.",
        en: "One movement, one route.",
      },
      shortLine: {
        ta: "தளபதி விஜய் ரசிகர் மன்றத்தில் 17 ஆண்டுகள் அயராத களப்பணி.",
        en: "17 dedicated years as Mandram Vice President standing with cadres.",
      },
      counters: [
        { value: "17", suffix: " ஆண்டுகள்", label: { ta: "மன்றத் துணைத் தலைவர்", en: "Years as Thunai Thalaivar" } },
      ],
      chips: [
        { label: { ta: "1998 · இயக்கத்தில் இணைவு", en: "1998 · Joined Movement" }, icon: "flag" },
        { label: { ta: "2020 · பகுதித் தலைவர்", en: "2020 Pagudhi Thalaivar" }, icon: "award" },
      ],
      moreDetails: {
        summary: { ta: "மன்றப் பயணம்", en: "Movement Journey" },
        items: [
          { ta: "1998-ஆம் ஆண்டு தளபதி விஜய் ரசிகர் மன்றத்தில் அடிமட்டத் தொண்டராகப் பயணத்தைத் தொடங்கினார்.", en: "Joined Thalapathy Vijay's fan movement in 1998." },
          { ta: "17 ஆண்டுகள் தொடர்ந்து மன்றத் துணைத் தலைவராகச் சக தோழர்களோடு தோள் கொடுத்து நின்றார்.", en: "Served 17 continuous years as Mandram Thunai Thalaivar (Vice President)." },
          { ta: "2020-ல் ரசிகர் மன்றம் மக்கள் இயக்கமாக உருவெடுத்தபோது பகுதித் தலைவராகப் பொறுப்பேற்றுப் பணியாற்றினார்.", en: "In 2020, as the Mandram became an Iyakkam, was appointed Pagudhi Thalaivar." },
        ],
      },
      images: [
        {
          src: "/story/mandram-welfare-pot.jpg",
          alt: {
            ta: "விஜய் மக்கள் இயக்க நலத்திட்ட உதவி வழங்கல்",
            en: "Welfare scheme distribution to community elders",
          },
          caption: {
            ta: "விஜய் மக்கள் இயக்க நலத்திட்ட உதவி வழங்கல்",
            en: "Welfare distribution with Thalapathy Vijay portrait",
          },
        },
        {
          src: "/story/mandram-watermelon-service.jpg",
          alt: {
            ta: "பொதுமக்கள் தாகம் தீர்க்கும் நீர்மோர் & தர்பூசணி பந்தல்",
            en: "Summer public refreshments & watermelon distribution camp",
          },
          caption: {
            ta: "பொதுமக்கள் தாகம் தீர்க்கும் நீர்மோர் & தர்பூசணி பந்தல்",
            en: "Summer public refreshments & watermelon distribution",
          },
        },
      ],
    },

    // Stop 5 · ஓட்டுநர் இருக்கை
    {
      id: "stop-5-mtc-driver",
      stopNumber: 5,
      stopCode: "ST-05",
      yearOrStop: "சாரதி",
      destinationTitle: { ta: "ஓட்டுநர் இருக்கை", en: "The Driver's Seat" },
      headline: {
        ta: "மக்கள் சேவைக்காகத் துறந்த ஓட்டுநர் இருக்கை.",
        en: "The hands on the wheel.",
      },
      shortLine: {
        ta: "16 ஆண்டுகால அரசுப் பணியை விடுத்து, மக்களின் அன்றாடத் தேவைகளுக்காக முழுநேரக் களப்பணிக்கு வந்தவர்.",
        en: "Stepped down from government bus driving to serve the people full-time.",
      },
      chips: [
        { label: { ta: "பெரம்பூர் பணிமனை", en: "Perambur Depot" }, icon: "bus" },
        { label: { ta: "MTC மாநகரப் பேருந்து", en: "MTC City Bus Driver" }, icon: "bus" },
        { label: { ta: "16 ஆண்டுகள் அரசுப் பணி", en: "16 Years Government Service" } },
      ],
      moreDetails: {
        summary: { ta: "சாரதி வாழ்வு", en: "Driving Experience" },
        items: [
          { ta: "பெரம்பூர் பணிமனை ஓட்டுநராகப் பணியாற்றி, சென்னை சாலைகளில் மக்களின் அன்றாடப் பயணத்தில் பங்கேற்றார்.", en: "Began as a Perambur depot driver, navigating the main arteries of Chennai." },
          { ta: "அதிகாலை முதல் நள்ளிரவு வரை பயணிக்கும் சாமானிய மக்களின் வாழ்வியலை ஓட்டுநர் இருக்கையிலிருந்தே நெருக்கமாக அறிந்தார்.", en: "Deeply understood commuters' everyday realities from behind the steering wheel." },
          { ta: "தமிழக வெற்றிக் கழகத்தில் முழுநேர மக்கள் சேவையாற்ற அரசுப் பேருந்து ஓட்டுநர் பணியை மனமுவந்து துறந்தார்.", en: "Left the government job to dedicate my life full-time to TVK grassroots work." },
        ],
      },
      images: [
        {
          src: "/story/driver-bus-46.jpg",
          alt: {
            ta: "MTC தடம் 46 அரசுப் பேருந்துடன் ஓட்டுநர் சீருடையில் தணிகா",
            en: "Thaniga in driver uniform with MTC Route 46 city bus",
          },
          caption: {
            ta: "MTC தடம் 46 (திரு.வி.க. நகர்) அரசுப் பேருந்துடன் ஓட்டுநர் சீருடையில்",
            en: "Perambur Depot MTC Route 46 — Thaniga in driver uniform",
          },
        },
      ],
    },

    // Stop 6 · பொறுப்புகள்
    {
      id: "stop-6-tvk-posts",
      stopNumber: 6,
      stopCode: "ST-06",
      yearOrStop: "TVK",
      destinationTitle: { ta: "கழகப் பொறுப்புகள்", en: "TVK Responsibilities" },
      headline: {
        ta: "தொண்டனாய் உழைத்து உயர்ந்த பாதை.",
        en: "Rising with the cadres.",
      },
      shortLine: {
        ta: "மேடைப் பேச்சால் அல்ல, தெருக்களில் நின்று ஆற்றிய உழைப்பால் கிடைத்த பொறுப்பு.",
        en: "Built through ground-level sweat, step by step.",
      },
      timeline: [
        {
          stage: "01",
          post: { ta: "மாணவர் அணி மாவட்டத் தலைவர்", en: "Student Wing District President" },
          jurisdiction: { ta: "கொளத்தூர், பெரம்பூர், திரு. வி. க. நகர்", en: "Kolathur, Perambur, Thiru. Vi. Ka. Nagar" },
        },
        {
          stage: "02",
          post: { ta: "மாவட்டத் தலைவர்", en: "District President" },
          jurisdiction: { ta: "கொளத்தூர், திரு. வி. க. நகர்", en: "Kolathur, Thiru. Vi. Ka. Nagar" },
        },
        {
          stage: "03",
          post: { ta: "சென்னை வடமேற்கு மாவட்டச் செயலாளர், த.வெ.க", en: "Chennai North West District Secretary, TVK" },
          jurisdiction: { ta: "தற்போதைய பொறுப்பு", en: "Current Post" },
        },
      ],
      images: [
        {
          src: "/story/tvk-responsibility-honour.jpg",
          alt: {
            ta: "கழகப் பொறுப்பேற்பு மற்றும் மோதிரம் வழங்கி கௌரவிப்பு",
            en: "Induction and honor with official party ring",
          },
          caption: {
            ta: "கழகப் பொறுப்பேற்பு மற்றும் மோதிரம் வழங்கி கௌரவிப்பு",
            en: "Induction and honour by senior leadership",
          },
          objectPosition: "object-top",
        },
        {
          src: "/story/tvk-gold-ring.jpg",
          alt: {
            ta: "கழகக் கொடி பொறித்த தங்க மோதிரம்",
            en: "Official TVK party flag ring emblem",
          },
          caption: {
            ta: "கழகக் கொடி பொறித்த தங்க மோதிரம்",
            en: "Official TVK flag engraved gold ring",
          },
          objectPosition: "object-center",
        },
      ],
    },

    // Stop 7 · மக்கள் சேவை
    {
      id: "stop-7-service",
      stopNumber: 7,
      stopCode: "ST-07",
      yearOrStop: "சேவை",
      destinationTitle: { ta: "மக்கள் சேவை", en: "People's Service" },
      headline: {
        ta: "பிரச்சனை என்றால் முதலில் நிற்பவர்.",
        en: "First to show up when trouble strikes.",
      },
      shortLine: {
        ta: "சொல்லில் அல்ல, செயலால் மக்களுக்குத் துணை நிற்கும் நற்பணிகள்.",
        en: "Real ground relief and civic action, not empty stage speeches.",
      },
      chips: [
        { label: { ta: "விலையில்லா உணவகம்", en: "Vilayilla Unavagam (Free Meals)" }, icon: "heart" },
        { label: { ta: "முட்டை பால் திட்டம்", en: "Nutritious Egg & Milk Scheme" }, icon: "check" },
        { label: { ta: "படிப்பகம்", en: "Padippagam Study Centre" }, icon: "book" },
        { label: { ta: "வடிகால் & குடிநீர்", en: "Drainage & Clean Water Action" }, icon: "tool" },
        { label: { ta: "வர்தா புயல் நிவாரணம்", en: "Vardah Flood Relief" }, icon: "heart" },
      ],
      moreDetails: {
        summary: { ta: "மக்கள் பணிகள் விவரம்", en: "Welfare Details" },
        items: [
          { ta: "விலையில்லா உணவகம் மூலம் எளிய மக்களுக்குத் தொடர்ந்து பசியாற்றி வருகிறார்.", en: "Free community food distribution providing meals to needy neighbours." },
          { ta: "முட்டை-பால் திட்டம் மற்றும் தளபதி படிப்பகம் மூலம் மாணவர்களின் ஆரோக்கியத்திற்கும் கல்விக்கும் துணை நிற்கிறார்.", en: "Ongoing egg & milk nutrition for youth, and community study centre." },
          { ta: "வர்தா புயல் வெள்ள நிவாரண உதவிகள் மற்றும் கொளத்தூரில் கழிவுநீர், குடிநீர் பிரச்சனைகளுக்குத் தொடர்ந்து தீர்வு கண்டு வருகிறார்.", en: "Vardah flood relief assistance, alongside persistent resolution of sewage and drinking water leaks." },
        ],
      },
      images: [
        {
          src: "/story/stage7-flood-food-relief.jpg",
          alt: {
            ta: "சென்னை பெருவெள்ளத்தில் இடுப்பளவு நீரில் நின்று சூடான உணவு வழங்கல்",
            en: "Distributing hot meals in waist-deep floodwaters in Chennai",
          },
          caption: {
            ta: "மழை வெள்ளத்தில் இடுப்பளவு நீரில் நின்று சூடான உணவு வழங்கல் — MGR நகர்",
            en: "Serving hot cooked meals in waist-deep floodwaters — MGR Nagar, Chennai",
          },
          objectPosition: "object-center",
        },
        {
          src: "/story/stage7-flood-ration-relief.jpg",
          alt: {
            ta: "வெள்ள நிவாரண அத்தியாவசிய மளிகைப் பொருட்கள் தொகுப்பு வழங்கல்",
            en: "Distributing essential flood relief grocery packs directly to elders",
          },
          caption: {
            ta: "பாதிக்கப்பட்ட தாய்மார்களுக்கு வெள்ள நிவாரண அத்தியாவசிய மளிகைப் பொருட்கள் வழங்கல்",
            en: "Direct handover of essential flood relief groceries to affected families",
          },
          objectPosition: "object-top",
        },
        {
          src: "/story/stage7-free-food-pantry.jpg",
          alt: {
            ta: "தளபதி விஜய் விலையில்லா விருந்தகம் — தினசரி அன்னதான சேவை",
            en: "Thalapathy Vijay Free Food Pantry meal distribution",
          },
          caption: {
            ta: "தளபதி விஜய் விலையில்லா விருந்தகம் — வடசென்னை மாவட்டத்தில் பொதுமக்களுக்கு அன்னதானம்",
            en: "Thalapathy Vijay Free Food Pantry — daily community meal service",
          },
          objectPosition: "object-center",
        },
        {
          src: "/story/stage7-community-food-service.jpg",
          alt: {
            ta: "குழந்தைகள் மற்றும் பொதுமக்களுக்கு சத்தான உணவு வழங்கல்",
            en: "Community food service and nutritious meals for children & families",
          },
          caption: {
            ta: "குழந்தைகள் மற்றும் பொதுமக்களுக்கு சத்தான உணவு மற்றும் கஞ்சி வழங்கல்",
            en: "Nutritious meal and porridge service for neighborhood families & children",
          },
          objectPosition: "object-top",
        },
      ],
    },

    // Stop 8 · தொண்டர்களுடன்
    {
      id: "stop-8-cadres",
      stopNumber: 8,
      stopCode: "ST-08",
      yearOrStop: "தோழமை",
      destinationTitle: { ta: "தொண்டர்களுடன்", en: "With Cadres" },
      headline: {
        ta: "தொண்டர்களில் ஒருவராய்...",
        en: "One among the cadres.",
      },
      shortLine: {
        ta: "எளிதில் அணுகக்கூடிய இனிய பண்பு; கழகத் தோழர்களே தனது குடும்பம்.",
        en: "Deeply approachable; treating every grassroots volunteer as family.",
      },
      chips: [
        { label: { ta: "வி.எஸ். பாபு அவர்களுடன் கொளத்தூர் களப்பணி", en: "Groundwork in Kolathur with VS Babu" }, icon: "users" },
        { label: { ta: "எப்போதும் எளிதில் அணுகக்கூடியவர்", en: "Always Approachable & Humble" } },
      ],
      moreDetails: {
        summary: { ta: "தோழமை சுபாவம்", en: "Comradeship Spirit" },
        items: [
          { ta: "பதவித் திமிரோ ஆடம்பரமோ இன்றி, தொண்டர்களின் இன்ப துன்பங்களில் முதல் ஆளாகத் துணை நிற்பவர்.", en: "Always the first to show up for cadres in times of grief or joy, without hierarchy." },
          { ta: "கொளத்தூரில் வி.எஸ். பாபு அவர்களுடன் இணைந்து அடிமட்டக் கழகக் கட்டமைப்பை வலுப்படுத்த முன்னின்று உழைத்தார்.", en: "Stood with VS Babu in Kolathur to build the door-to-door cadre network." },
        ],
      },
      images: [
        {
          src: "/story/cadres-temple.png",
          alt: {
            ta: "களப்பணியில் கழக முன்னோடிகளுடன் தோழமை",
            en: "Standing united with senior movement comrades",
          },
          caption: {
            ta: "களப்பணியில் கழக முன்னோடிகளுடன் தோழமை",
            en: "Grassroots unity with movement elders & cadres",
          },
          objectPosition: "object-[center_35%]",
        },
        {
          src: "/story/cadres-whistle-stage.jpg",
          alt: {
            ta: "மேடையில் கழகத் தோழர்களுடன் விசில் ஒலி எழுப்பி உற்சாகம்",
            en: "Rallying together on stage with cadres and TVK whistle",
          },
          caption: {
            ta: "மேடையில் கழகத் தோழர்களுடன் விசில் ஒலி எழுப்பி உற்சாகம்",
            en: "On stage rallying with cadres and TVK whistle symbol",
          },
        },
      ],
    },

    // Stop 9 · சிறு குறிப்பு
    {
      id: "stop-9-personal",
      stopNumber: 9,
      stopCode: "ST-09",
      yearOrStop: "சினிமா",
      destinationTitle: { ta: "சிறு குறிப்பு", en: "Personal Note" },
      headline: {
        ta: "அரசியலுக்கு அப்பால்.",
        en: "Beyond the political stage.",
      },
      shortLine: {
        ta: "அரசியல் களத்தைத் தாண்டி, தளபதியின் ஆக்‌ஷன் திரைப்படங்களை விரும்பி ரசிக்கும் எளிய மனிதர்.",
        en: "A simple neighbour who loves cinema and high-energy action.",
      },
      films: [
        {
          title: { ta: "துள்ளாத மனமும் துள்ளும் (1999)", en: "Thullatha Manamum Thullum (1999)" },
          tag: { ta: "அன்பு & தியாகம்", en: "Sacrifice & Love" },
        },
        {
          title: { ta: "திருமலை (2003)", en: "Thirumalai (2003)" },
          tag: { ta: "உழைக்கும் இளைஞனின் வேகம்", en: "Youth Energy & Action" },
        },
      ],
      images: [
        {
          src: "/story/thullatha-manamum-thullum.png",
          alt: {
            ta: "துள்ளாத மனமும் துள்ளும் (1999)",
            en: "Thullatha Manamum Thullum (1999)",
          },
          caption: {
            ta: "துள்ளாத மனமும் துள்ளும் (1999) — அன்பு & தியாகம்",
            en: "Thullatha Manamum Thullum (1999) — Love & Sacrifice",
          },
          objectPosition: "object-top",
        },
        {
          src: "/story/thirumalai.jpg",
          alt: {
            ta: "திருமலை (2003)",
            en: "Thirumalai (2003)",
          },
          caption: {
            ta: "திருமலை (2003) — உழைக்கும் இளைஞனின் வேகம்",
            en: "Thirumalai (2003) — Youth Energy & Action",
          },
          objectPosition: "object-top",
        },
      ],
    },
  ] as StoryChapter[],

  contactForm: {
    terminalHeader: {
      ta: "மக்கள் குறைதீர்ப்பு மையம்",
      en: "TERMINUS REACHED",
    },
    title: {
      ta: "உங்கள் பிரச்சனையைச் சொல்லுங்கள்",
      en: "Tell Me Your Problem",
    },
    subtitle: {
      ta: "கொளத்தூர் மற்றும் சென்னை வடமேற்கு தொகுதி மக்கள் குறைகளை நேரடியாக என்னிடம் தெரிவிக்கலாம்.",
      en: "Residents of Kolathur & Chennai North West can report civic grievances directly.",
    },
    fields: {
      name: {
        label: { ta: "உங்கள் பெயர்", en: "Your Full Name" },
        placeholder: { ta: "எ.கா. குமார்", en: "e.g. Kumar" },
      },
      area: {
        label: { ta: "பகுதி / தெரு", en: "Area or Street" },
        placeholder: { ta: "எ.கா. விநாயகபுரம், கொளத்தூர்", en: "e.g. Vinayagapuram, Kolathur" },
      },
      issueType: {
        label: { ta: "பிரச்சனை வகை", en: "Issue Type" },
        options: [
          { value: "drainage", label: { ta: "பாதாள சாக்கடை (Drainage)", en: "Drainage / Sewage" } },
          { value: "water", label: { ta: "குடிநீர் (Drinking Water)", en: "Drinking Water" } },
          { value: "road", label: { ta: "சாலை சீரமைப்பு (Roads)", en: "Road & Potholes" } },
          { value: "light", label: { ta: "தெருவிளக்கு (Streetlights)", en: "Streetlights" } },
          { value: "other", label: { ta: "இதர பொதுப் பிரச்சனை (Other)", en: "Other Issue" } },
        ],
      },
      message: {
        label: { ta: "பிரச்சனை விவரம்", en: "Issue Details" },
        placeholder: {
          ta: "பிரச்சனை மற்றும் அடையாளக் குறியைக் குறிப்பிடவும்...",
          en: "Describe the civic issue and exact landmark...",
        },
      },
      submitWhatsApp: {
        ta: "WhatsApp வழியாக அனுப்புக",
        en: "Send via WhatsApp",
      },
      submitEmail: {
        ta: "மின்னஞ்சல் வழியாக அனுப்புக",
        en: "Send via Email",
      },
      validation: {
        nameRequired: { ta: "தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்", en: "Please enter your name" },
        areaRequired: { ta: "பகுதி அல்லது தெருவை உள்ளிடவும்", en: "Please enter your area or street" },
        messageRequired: { ta: "தயவுசெய்து பிரச்சனையின் விவரத்தைக் குறிப்பிடவும்", en: "Please describe the problem" },
        successNotice: {
          ta: "நன்றி! உங்கள் கோரிக்கை பதிவு செய்யப்பட்டது. செயலியைத் திறந்து அனுப்பவும்.",
          en: "Thank you! Your ticket is stamped. Please send it in your messaging app.",
        },
      },
    },
  },

  galleryData: [
    {
      id: "gal-1",
      title: { ta: "விலையில்லா உணவகம் (தளபதி விஜய் அன்னதானம்)", en: "Vilayilla Unavagam (Free Community Kitchen)" },
      category: "service",
      location: { ta: "கொளத்தூர் தொகுதி மையங்கள்", en: "Kolathur Community Centres" },
      year: { ta: "தொடர் மக்கள் பணி", en: "Ongoing Civic Mission" },
      caption: {
        ta: "எளிய உழைக்கும் மக்கள், முதியவர்கள் மற்றும் சாலையோர ஏழை மக்களுக்கு தினசரி தரமான, சூடான உணவு தடையின்றி வழங்கும் உன்னத மக்கள் சேவை. பசித்த வயிறுகளுக்கு இன்முகத்தோடு உணவளித்து பசிப்பிணி போக்கும் தொடர் இயக்கம்.",
        en: "Daily free community food distribution providing hot, hygienic meals to working-class residents, elders, and daily-wage earners across Kolathur.",
      },
      impact: {
        ta: "தினமும் நூற்றுக்கணக்கான உழைக்கும் மக்களுக்கு ஊட்டச்சத்து மிக்க உணவு வழங்கப்படுகிறது.",
        en: "Hundreds of underprivileged residents served nutritious hot meals every single day.",
      },
    },
    {
      id: "gal-2",
      title: { ta: "முட்டை & பால் ஊட்டச்சத்து திட்டம்", en: "Nutritious Egg & Milk Welfare Drive" },
      category: "service",
      location: { ta: "கொளத்தூர் & வடசென்னை பகுதிகள்", en: "Kolathur & North Chennai" },
      year: { ta: "குழந்தைகள் & முதியோர் நலம்", en: "Child & Elder Wellness" },
      caption: {
        ta: "வளரும் குழந்தைகள், ஏழைப் பள்ளி மாணவர்கள் மற்றும் முதியோரின் ஆரோக்கியத்தை மேம்படுத்த ஊட்டச்சத்து நிறைந்த முட்டை மற்றும் தூய பசும்பால் தொடர்ச்சியாக வழங்கும் திட்டம்.",
        en: "Targeted nutrition support delivering fresh boiled eggs and nutritious milk to strengthen child health and support elderly wellbeing.",
      },
      impact: {
        ta: "பள்ளி மாணவர்கள் மற்றும் முதியோருக்கு நேரடி ஊட்டச்சத்து உறுதி செய்யப்படுகிறது.",
        en: "Regular dietary nutrition provided to school children and elderly residents.",
      },
    },
    {
      id: "gal-3",
      title: { ta: "தளபதி படிப்பகம் (மாணவர் நூலகம் & வழிகாட்டி மையம்)", en: "Thalapathy Padippagam (Student Study Centre)" },
      category: "service",
      location: { ta: "கொளத்தூர் பகுதி வார்டுகள்", en: "Kolathur Ward Center" },
      year: { ta: "இலவச கல்வி வழிகாட்டல்", en: "Educational Guidance" },
      caption: {
        ta: "அரசுப் பள்ளி மாணவர்கள் அமைதியாகப் படிக்கவும், போட்டித் தேர்வுகளுக்குத் தயாராகவும் பாடப்புத்தகங்கள், நாளிதழ்கள் மற்றும் வழிகாட்டிக் குறிப்புகள் கொண்ட இலவச படிப்பகம்.",
        en: "A free reference library and quiet study sanctuary equipped with school textbooks, exam guides, and quiet reading desks for youth.",
      },
      impact: {
        ta: "தொகுதி இளைஞர்கள் மற்றும் மாணவர்கள் கட்டணமின்றி கல்வி கற்கும் களம்.",
        en: "Equipping grassroots students and youth with essential learning resources free of charge.",
      },
    },
    {
      id: "gal-4",
      title: { ta: "வர்தா & மிக்சாம் புயல் அவசர வெள்ள நிவாரணம்", en: "Vardah & Michaung Cyclone Emergency Flood Relief" },
      category: "relief",
      location: { ta: "எம்.ஜி.ஆர் நகர், கொளத்தூர் மற்றும் தாழ்வான பகுதிகள்", en: "MGR Nagar & Low-lying Kolathur Areas" },
      year: { ta: "பேரிடர் களப்பணி", en: "Disaster Emergency Fieldwork" },
      caption: {
        ta: "கடுமையான புயல் வெள்ளப் பெருக்கின் போது, வீடுகளை விட்டு வெளியேற முடியாமல் தவித்த கொளத்தூர் பகுதி குடும்பங்களுக்கு இடுப்பளவு வெள்ள நீரில் இறங்கி சூடான உணவு, குடிநீர், மருந்து, போர்வைகள் நேரில் வழங்கிய துயர் துடைப்பு களப்பணி.",
        en: "During severe cyclone inundation, wading through chest-deep floodwaters to deliver hot cooked meals, bottled water, medical kits, and dry rations directly to stranded residents.",
      },
      impact: {
        ta: "வெள்ளப் பாதிப்பில் சிக்கிய குடும்பங்களுக்கு உடனடி உணவு மற்றும் துயர் துடைப்பு உறுதி.",
        en: "Immediate relief and sustenance delivered to stranded families in inundated wards.",
      },
    },
    {
      id: "gal-5",
      title: { ta: "தொண்டர்களோடு களத்தில் - மக்கள் சேவை அணி", en: "Standing Shoulder-to-Shoulder with Ground Cadres" },
      category: "cadres",
      location: { ta: "சென்னை வடமேற்கு மாவட்டம்", en: "Chennai North West District" },
      year: { ta: "கழகத் தோழமை & ஒற்றுமை", en: "Cadre Camaraderie & Field Unity" },
      caption: {
        ta: "தளபதி விஜய் அவர்களின் மக்கள் நலக் கொள்கைகளை நெஞ்சில் ஏந்தி, அடிமட்டத் தோழர்களோடு என்றும் ஒருவனாக களத்தில் நின்று மக்களின் ஒவ்வொரு பிரச்சனைக்கும் தோளோடு தோள் கொடுத்து களப்பணியாற்றுதல்.",
        en: "Side-by-side with ground-level volunteers and grassroots youth, channeling selfless compassion into disciplined collective community action.",
      },
      impact: {
        ta: "தோழர்களின் அர்ப்பணிப்புடன் களப் பணிகள் தொடர்ந்து தொய்வின்றி முன்னெடுப்பு.",
        en: "Mobilizing disciplined grassroots cadre strength into responsive neighborhood assistance.",
      },
    },
    {
      id: "gal-6",
      title: { ta: "நேரடி மக்கள் சந்திப்பு & குறைகேட்பு நடைபயணம்", en: "Door-to-Door Civic Outreach & Listening Walks" },
      category: "cadres",
      location: { ta: "கொளத்தூர் தொகுதியின் அனைத்து வார்டுகள்", en: "All Wards of Kolathur Constituency" },
      year: { ta: "நேரடி மக்கள் தொடர்பு", en: "Direct Citizen Outreach" },
      caption: {
        ta: "அலுவலகத்தில் அமராமல் தொகுதித் தெருக்கள்தோறும் நடந்து சென்று தாய்மார்கள், வியாபாரிகள், முதியவர்கள் மற்றும் இளைஞர்களை நேரில் சந்தித்து சாக்கடை, குடிநீர், தெருவிளக்கு மற்றும் சாலை குறைகளைக் கேட்டுப் பதிவு செய்யும் மக்களுக்கான நடைபயணம்.",
        en: "Walking through streets and neighborhood lanes: meeting residents directly to record pressing civic issues, water supply bottlenecks, and drainage repairs for prompt resolution.",
      },
      impact: {
        ta: "மக்களின் முறையீடுகள் உடனடியாக பதிவு செய்யப்பட்டு தீர்வு காண நடவடிக்கை.",
        en: "Directly registering public grievances on the spot and following through to resolution.",
      },
    },
  ],

  civicBeforeAfter: {
    title: {
      ta: "முன்பு மற்றும் பின்பு: களத்தில் செய்த மாற்றம்",
      en: "Before & After: Civic Transformation",
    },
    subtitle: {
      ta: "மக்களின் முறையீட்டிற்குப் பின் உடனடியாக சரிசெய்யப்பட்ட பிரச்சனைகள்.",
      en: "Civic pain points resolved directly on the ground.",
    },
    items: [
      {
        id: "civic-drainage",
        title: { ta: "பாதாள சாக்கடை அடைப்பு", en: "Sewage Overflow Resolution" },
        location: { ta: "கொளத்தூர் மெயின் ரோடு", en: "Kolathur Main Road" },
        beforeLabel: { ta: "முன்பு: கழிவுநீர் தேக்கம்", en: "Before: Overflow" },
        afterLabel: { ta: "பின்பு: முழுமையான சீரமைப்பு", en: "After: Cleared & Restored" },
        beforeImage: "/gallery/drainage-before.jpg",
        afterImage: "/gallery/drainage-after.jpg",
        desc: {
          ta: "தேங்கி நின்ற கழிவுநீரை உடனடியாக அகற்றி புதிய பைப்லைன் இணைப்பு வழங்கப்பட்டது.",
          en: "Persistent sewage cleared with new pipeline connection within 48 hours.",
        },
      },
      {
        id: "civic-water",
        title: { ta: "குடிநீர் குழாய் சீரமைப்பு", en: "Drinking Water Fix" },
        location: { ta: "பெரியார் நகர், கொளத்தூர்", en: "Periyar Nagar, Kolathur" },
        beforeLabel: { ta: "முன்பு: குடிநீர் தட்டுப்பாடு", en: "Before: Dry taps" },
        afterLabel: { ta: "பின்பு: தடையற்ற குடிநீர்", en: "After: Clean water restored" },
        beforeImage: "/gallery/water-before.jpg",
        afterImage: "/gallery/water-after.jpg",
        desc: {
          ta: "உடைந்த குழாய்கள் மாற்றப்பட்டு 120-க்கும் மேற்பட்ட வீடுகளுக்கு குடிநீர் உறுதி செய்யப்பட்டது.",
          en: "Damaged supply lines replaced, restoring clean potable water to over 120 homes.",
        },
      },
    ],
  },

  victoryPath: {
    badge: {
      ta: "த.வெ.க. அரசியல் களம்",
      en: "TVK Political Journey",
    },
    title: {
      ta: "தளபதியுடன் தொடரும் வெற்றிப் பயணம்",
      en: "The Victory Path Continues with Thalapathy",
    },
    subtitle: {
      ta: "சாமானிய உழைப்பாளியாகத் தொடங்கி, தளபதி விஜய் அவர்களின் மக்கள் நலக் கொள்கைகளை நெஞ்சில் ஏந்தி சென்னை வடமேற்கு மாவட்டச் செயலாளராக முன்னெடுக்கும் களப்பணி.",
      en: "From a humble grassroots worker to Chennai North West District Secretary: advancing the people-first political revolution with Thalapathy Vijay.",
    },
    photos: [
      {
        id: "fellowship",
        src: "/story/thaniga-with-thalapathy-vijay.jpg",
        alt: {
          ta: "தளபதி விஜய் அவர்களுடன் MTC N. தணிகா",
          en: "MTC N. Thaniga standing alongside TVK President Thalapathy Vijay",
        },
        tag: { ta: "தோழமையும் பாசமும்", en: "Brotherhood & Fellowship" },
        title: { ta: "தளபதியின் பாசமிகு தோழமை", en: "Fellowship with Thalapathy" },
        caption: {
          ta: "அடிமட்டத்திலிருந்து உழைத்த களப்பணியாளருக்கு தளபதி விஜய் அவர்கள் தோளோடு தோள் நின்று தந்த ஆதரவும் பாசமிகு தோழமையும்.",
          en: "A bond forged in selfless grassroots labour: Thalapathy Vijay standing shoulder-to-shoulder with MTC Thaniga.",
        },
      },
      {
        id: "appointment",
        src: "/story/thaniga-tvk-appointment-order-with-vijay.jpg",
        alt: {
          ta: "தளபதி விஜய் அவர்களிடமிருந்து த.வெ.க. மாவட்டச் செயலாளர் நியமன ஆணை பெறும் தருணம்",
          en: "Receiving the official TVK District Secretary appointment order from Thalapathy Vijay",
        },
        tag: { ta: "அதிகாரப்பூர்வ நியமனம்", en: "Official TVK Appointment" },
        title: { ta: "கழகப் பொறுப்பேற்பு & நியமனம்", en: "Official TVK Responsibility" },
        caption: {
          ta: "தமிழக வெற்றிக் கழகத்தின் சென்னை வடமேற்கு மாவட்டச் செயலாளராக தளபதி அவர்களிடமிருந்து வரலாற்றுச் சிறப்புமிக்க நியமனக் கடிதத்தைப் பெற்ற உன்னத தருணம்.",
          en: "The historic milestone: officially receiving the appointment as TVK Chennai North West District Secretary directly from Thalapathy Vijay.",
        },
      },
    ],
    quote: {
      ta: "மக்களுக்கான நமது உழைப்பு ஓயாது; கொளத்தூர் தொகுதியின் ஒவ்வொரு குடும்பத்தின் குரலாகவும் தளபதியின் வெற்றிப் பயணத்தில் நாம் என்றும் முன்னிற்போம்!",
      en: "Our selfless service for the people will never pause; as the voice of every family in Kolathur, we march forward on Thalapathy's path of victory!",
    },
    leader: {
      ta: "MTC N. தணிகா — சென்னை வடமேற்கு மாவட்டச் செயலாளர், த.வெ.க.",
      en: "MTC N. Thaniga — Chennai North West District Secretary, TVK",
    },
  },
};
