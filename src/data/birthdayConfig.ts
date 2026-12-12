export interface MemoryItem {
  id: string;
  image: string;
  caption: string;
  date: string;
  description: string;
  tag?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  badge: string;
}

export interface GalaxyWish {
  id: number;
  starName: string;
  coordinates: [number, number, number];
  color: string;
  title: string;
  type: 'video' | 'photo';
  video?: string;
  image?: string;
  message?: string;
  tag?: string;
}

export const birthdayConfig = {
  // ----------------------------------------------------
  // PRIMARY RECIPIENT INFORMATION
  // Change these to personalize the entire website instantly!
  // ----------------------------------------------------
  name: "JESU",
  nickname: "JESU",
  age: 22,
  birthDate: "DECEMBER 15",
  tagline: "ANOTHER YEAR. ANOTHER LEVEL. STILL CRAZY.",
  heroSubtitle: "TONIGHT, THE SPOTLIGHT BELONGS TO ONE PERSON.",

  // ----------------------------------------------------
  // HERO & PORTRAIT PHOTOGRAPHS
  // Place custom photos in public/images/ or use external URLs
  // ----------------------------------------------------
  heroImage: "/images/hero.jpg",
  heroImageFallback: "/images/hero.jpg",
  characterAvatar: "/images/hero.jpg",

  // ----------------------------------------------------
  // CHARACTER PROFILE & STATS (SCENE 03)
  // ----------------------------------------------------
  playerClass: "PROFESSIONAL PEACEMAKER AND PART TIME MENACE",
  rank: "LEGENDARY S-TIER",
  title: "CEO Staying Calm While Annoying Everyone",
  moralAlignment: "CALM EVIL",
  personality: {
    humor: 70,
    confidence: 20,
    intelligence: 10,
    loyalty: 100,
    irritationAndCraziness: 999,
    bigFatBody: 1000,
  },

  achievements: [
    { title: "Certified Legend", desc: "Always brings the best energy into every room." },
    { title: "Professional Memory Maker", desc: "Turned ordinary moments into unforgettable stories." },
    { title: "Chaos Specialist", desc: "Known for unexpected brilliance and spontaneous plans." },
    { title: "Impossible To Replace", desc: "Stats too high to be duplicated anywhere." },
    { title: "Main Character Since Day 1", desc: "Naturally in the spotlight wherever he walks." },
    { title: "Master of the Comeback", desc: "Never out of the fight, always leveling up." },
  ],

  // ----------------------------------------------------
  // MEMORY MULTIVERSE ARCHIVE (SCENE 04)
  // High quality memories with title, date, and story
  // ----------------------------------------------------
  memories: [
    {
      id: "mem-1",
      image: "/images/memory-1.jpg",
      caption: "The Day One Protagonist",
      date: "Early Chapters",
      description: "Way before Level 22, the legendary journey began right here. Cute, curious, and already rocking maximum main character energy alongside his day-one partner in crime.",
      tag: "ORIGINS"
    },
    {
      id: "mem-2",
      image: "/images/memory-2.jpg",
      caption: "Golden Sun & Good Vibes",
      date: "Cafe Afternoon",
      description: "Sunlit cafe corners, endless conversations, and the kind of radiant smiles that make any ordinary day feel like a movie scene. Pure warmth and comfort.",
      tag: "VIBES"
    },
    {
      id: "mem-3",
      image: "/images/memory-3.jpg",
      caption: "The Unbreakable Bond",
      date: "Chill Moments",
      description: "No filters, no pretenses — just genuine laughter, shared inside jokes, and the unspoken comfort of having each other's back through every single chapter.",
      tag: "FAMILY"
    },
    {
      id: "mem-4",
      image: "/images/memory-4.jpg",
      caption: "The Bandra Fair Squad",
      date: "Bandra Fair",
      description: "Carnival rides, Bandra Fair madness, hilarious poses, and unmatched squad energy outside Mount Carmel. Memories that truly define an era.",
      tag: "BANDRA FAIR"
    },
    {
      id: "mem-5",
      image: "/images/memory-5.jpg",
      caption: "Timeless Moments",
      date: "Quiet Evenings",
      description: "A candid capture of trust, support, and deep connection. The people who make you feel completely at home no matter how chaotic the world gets.",
      tag: "CHERISHED"
    },
    {
      id: "mem-6",
      image: "/images/memory-6.jpg",
      caption: "Midnight Brotherhood",
      date: "Night Expeditions",
      description: "Standing under the midnight sky with the real day-ones. Unfiltered brotherhood, spontaneous late-night adventures, and stories that will be told for decades.",
      tag: "BROTHERHOOD"
    }
  ] as MemoryItem[],

  // ----------------------------------------------------
  // SIDE QUEST: BIRTHDAY CHALLENGE QUIZ (SCENE 05)
  // ----------------------------------------------------
  quiz: [
    {
      id: 1,
      question: "What is your verified superpower?",
      options: [
        "Uncontrollable Main Character Energy",
        "Ability to survive on 3 hours of sleep and caffeine",
        "Always finding the funniest roast in 2 seconds",
        "All of the above (Maximum Chad)"
      ],
      correctIndex: 3,
      explanation: "No mortal can possess just one of these. You carry the entire combo pack!",
      badge: "ULTIMATE CHAD"
    },
    {
      id: 2,
      question: "When someone says 'Don't do anything stupid tonight', what is your response?",
      options: [
        "'I solemnly promise to behave.'",
        "'Define stupid.'",
        "'Too late, I already started.'",
        "'Bro hold my drink and watch this.'"
      ],
      correctIndex: 3,
      explanation: "Iconic. A true legend doesn't ask permission, they provide the entertainment.",
      badge: "CHAOS INCARNATE"
    },
    {
      id: 3,
      question: "What is the official forecast for this new age / level?",
      options: [
        "100% chance of conquering goals",
        "Massive gains & unprecedented success",
        "More legendary trips with the crew",
        "All of the above without hesitation"
      ],
      correctIndex: 3,
      explanation: "Statistically speaking, your success rate is currently breaking the sound barrier.",
      badge: "FUTURE CONQUEROR"
    },
    {
      id: 4,
      question: "If your life was an action movie, what genre would it be?",
      options: [
        "Fast & Furious with more laughter",
        "A Marvel blockbuster where you're the superhero",
        "A high-stakes comedy thriller",
        "An Oscar-winning cinematic masterpiece"
      ],
      correctIndex: 3,
      explanation: "Direct from Hollywood: 10/10 Rotten Tomatoes rating guaranteed.",
      badge: "BOX OFFICE HIT"
    },
    {
      id: 5,
      question: "Who holds the title of the coolest person celebrating today?",
      options: [
        "Someone else (Incorrect)",
        "Not sure (Also incorrect)",
        "YOU, the Birthday Legend",
        "Obviously you (There is literally no other answer)"
      ],
      correctIndex: 3,
      explanation: "PERFECT SCORE! The crown is officially secured on your head.",
      badge: "BIRTHDAY LEGEND"
    }
  ] as QuizQuestion[],

  // ----------------------------------------------------
  // GALAXY OF GOOD THINGS (SCENE 06)
  // Interactive glowing stars with personal video & photo transmissions
  // ----------------------------------------------------
  galaxyWishes: [
    {
      id: 1,
      starName: "Stella Aurora",
      coordinates: [-2.6, 1.8, -1.2],
      color: "#4388FF",
      title: "Holographic Memory I",
      type: "video",
      video: "/images/video-1.mp4",
      tag: "VIDEO",
      message: "Unfiltered laughter, candid vibes, and pure legendary energy captured in motion."
    },
    {
      id: 2,
      starName: "Aura Ridere",
      coordinates: [2.4, 2.1, -1.6],
      color: "#E9C477",
      title: "Holographic Memory II",
      type: "video",
      video: "/images/video-2.mp4",
      tag: "VIDEO",
      message: "The kind of moments that make you smile every time you look back."
    },
    {
      id: 3,
      starName: "Vigor Animi",
      coordinates: [-3.2, -1.1, -0.9],
      color: "#8A5CFF",
      title: "Holographic Memory III",
      type: "video",
      video: "/images/video-3.mp4",
      tag: "VIDEO",
      message: "Living completely in the moment with the people who matter most."
    },
    {
      id: 4,
      starName: "Socii Fidelis",
      coordinates: [3.3, -1.4, -1.9],
      color: "#00F0FF",
      title: "Holographic Memory IV",
      type: "video",
      video: "/images/video-4.mp4",
      tag: "VIDEO",
      message: "Real connections, real laughs, and unmatched camaraderie."
    },
    {
      id: 5,
      starName: "Iter Novum",
      coordinates: [0.0, 2.9, -1.4],
      color: "#FF8A5C",
      title: "Holographic Memory V",
      type: "video",
      video: "/images/video-5.mp4",
      tag: "VIDEO",
      message: "Another chapter, another adventure, and endless memories ahead."
    },
    {
      id: 6,
      starName: "Lux Interna",
      coordinates: [-1.4, -2.5, -1.1],
      color: "#E9C477",
      title: "Holographic Memory VI",
      type: "video",
      video: "/images/video-6.mp4",
      tag: "VIDEO",
      message: "Never lose the effortless charm and kindness you bring into every room."
    },
    {
      id: 7,
      starName: "Apex Gloria",
      coordinates: [1.6, -2.2, -1.9],
      color: "#4388FF",
      title: "Holographic Memory VII",
      type: "video",
      video: "/images/video-7.mp4",
      tag: "VIDEO",
      message: "To Level 22 — the best chapter is unfolding right now. Keep shining."
    },
    {
      id: 8,
      starName: "Somnus Tranquillus",
      coordinates: [-2.1, 0.3, -2.2],
      color: "#A37FFF",
      title: "Recharging the Battery",
      type: "photo",
      image: "/images/galaxy-photo-1.jpg",
      tag: "PHOTO",
      message: "Floor comfort over bed comfort, always. Proof that even legendary main characters need to power down into low-battery mode occasionally."
    },
    {
      id: 9,
      starName: "Oculus Insanus",
      coordinates: [2.2, 0.1, -2.4],
      color: "#FF007F",
      title: "Zero Percent Sanity",
      type: "photo",
      image: "/images/galaxy-photo-2.jpg",
      tag: "PHOTO",
      message: "The face someone makes right before sending a 2-second voice note that ruins a group chat forever. Maximum chaotic energy in 4K."
    },
    {
      id: 10,
      starName: "Aureus Splendor",
      coordinates: [0.3, -1.2, -2.1],
      color: "#E9C477",
      title: "The 24K Gold Glow-Up",
      type: "photo",
      image: "/images/galaxy-photo-3.jpg",
      tag: "PHOTO",
      message: "Dermatologists hate this one simple trick. When you take the glow-up literally and become the golden idol you were always destined to be."
    }
  ] as GalaxyWish[],

  // ----------------------------------------------------
  // SECRET EASTER EGG (SCENE 07)
  // ----------------------------------------------------
  secretEasterEgg: {
    clue: "A quiet, pulsing relic is hidden within the cosmos...",
    title: "CLASSIFIED TRANSMISSION UNLOCKED",
    subtitle: "YOU FOUND SOMETHING THAT WASN'T MEANT TO BE FOUND.",
    message: "Between us: everyone sees the confidence and the laughs, but what truly makes you legendary is your huge heart and the effortless way you take care of the people around you. You never brag about it, but everyone notices. The universe is genuinely lucky to have you in it."
  },

  // ----------------------------------------------------
  // THE BIRTHDAY LETTER (SCENE 08)
  // Sincere, warm, deeply meaningful, emotionally resonant
  // ----------------------------------------------------
  letter: {
    salutation: "Dear JESU,",
    intro: "As another chapter begins today, take a pause to look back at the incredible journey you have walked.",
    paragraphs: [
      "Life moves so quickly that we often forget to celebrate the person steering the wheel. You've navigated challenges with grace, turned difficult moments into wisdom, and always managed to keep a smile on your face.",
      "What stands out most isn't just your ambition or your energy — it's your authenticity. You don't pretend to be someone you're not. When you walk into a room, people feel comfortable, valued, and entertained. That is a rare gift.",
      "As you step into Level 21, my wish for you is simple: pursue the things that set your soul on fire. Don't worry about pleasing everyone, keep your circle tight, trust your instincts, and never settle for ordinary when you were built for extraordinary.",
      "Thank you for being someone who makes life so much richer and more fun for everyone lucky enough to know you."
    ],
    closing: "With absolute respect, admiration, and love,",
    signature: "The People in Your Corner",
    date: "November 4, 2026"
  },

  // ----------------------------------------------------
  // GRAND FINALE (SCENE 09)
  // ----------------------------------------------------
  finale: {
    headline: "HAPPY BIRTHDAY, JULIAN!",
    subheadline: "THE NEXT CHAPTER STARTS NOW. MAKE IT LEGENDARY.",
    toast: "Raise your glass, blast the music, and conquer this year.",
    cta: "REPLAY YOUR UNIVERSE"
  },

  // ----------------------------------------------------
  // AUDIO & SOUND SETTINGS
  // ----------------------------------------------------
  audio: {
    src: "/audio/soundtrack.mp4",
    title: "FINE SHYT",
    artist: "Guru Randhawa",
    enabledByDefault: true,
    ambientFrequency: 432,
  }
};

