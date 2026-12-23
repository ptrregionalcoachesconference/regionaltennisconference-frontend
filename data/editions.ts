export type Person = {
  name: string;
  role: string;
  image: string;
  title?: string;
  bio?: string;
  specialties?: string[];
  details?: string;
  sessions?: string[];
  undisclosed?: boolean;
};

export type Speaker = Person;

export type Edition = {
  year: number;
  status: "upcoming" | "past";
  theme: string;
  dates: string;
  venue: string;
  summary: string;
  stats: { label: string; value: string }[];
  highlights: string[];
  organizers: Person[];
  speakers: Speaker[];
  gallery: { src: string; alt: string }[];
  testimonials: { quote: string; author: string }[];
  /** YouTube embed URL, e.g. https://www.youtube.com/embed/VIDEO_ID */
  videoUrl?: string;
};

// ---------------------------------------------------------------------------
// ORGANIZERS
// People who appear in more than one year are defined once here,
// then listed under each year's organizers.
// ---------------------------------------------------------------------------
const convener: Person = {
  name: "Abel Ubiebi",
  role: "Convener",
  title: "Professional Tennis Coach & Consultant",
  bio: "Founder of Aces Tennis Academy with over 26 years in the tennis teaching profession. Recognized all over the world for his innovative teaching method. Has produced multiple champions dispersed across globes.",
  image: "/Abel-1.jpg",
  specialties: [
    "Player Development",
    "Tactical Analysis",
    "Sports Psychology",
    "Fitness & Conditioning",
    "Cardio Tennis",
  ],
};

const henry: Person = {
  name: "Henry Shedrack",
  role: "Host",
  image: "/Coach Henry.jpg",
  title: "PTR and ITF-Certified Tennis Coach",
  bio: "Founder of Henry Shedrack Tennis Academy and former National Junior Champion with over 20 years of teaching experience. Passionate about developing young tennis players.",
  specialties: [
    "JuniorPlayer Development",
    "Competitive Tennis",
    "Professional Tennis Coaching",
  ],
};

const linda: Person = {
  name: "Akosile Afolarin Linda",
  role: "Host",
  image: "/Linda.jpg",
  title: "ITF Level 1 & PTR-Certified Tennis Coach",
  bio: "Head Coach of Unbeatable Tennis Swing Model and a competitive tennis player with ten years of coaching experience, dedicated to player development and tennis excellence.",
  specialties: [
    "Player Development",
    "Competitive Tennis",
    "Professional Tennis Coaching",
  ],
};

const spencer: Person = {
  name: "C.Spencer",
  role: "Host",
  image: "/Spencer.jpg",
  title: "Certified PTR & ITF Tennis Coach",
  bio: "Founder & Head Pro of C.Spencer Tennis Pro Concepts with over 5 years of teaching experience. Passionate about inspiring the next generation to build confidence, purpose, and excellence through tennis.",
  specialties: [
    "Youth Player Development",
    "Confidence-Building Coaching",
    "Tennis Fundamentals",
    "Competitive player development",
  ],
};

// ---------------------------------------------------------------------------
// RETURNING SPEAKERS
// Speakers who appear in more than one year are defined once here.
// To change something for one year only, use { ...name, sessions: [...] }
// in that year's list instead of editing the shared entry.
// ---------------------------------------------------------------------------
const brian: Speaker = {
  name: "Brian de Villiers",
  role: "Co-Director, Van Der Meer Tennis Academy",
  image: "/brian.jpeg",
  bio: "Renowned high-performance tennis coach and Academy Co-Director at the Van Der Meer Tennis Academy with over 30 years of coaching experience.",
  details:
    "Brian de Villiers is a highly respected high-performance tennis coach and Co-Director at the Van Der Meer Tennis Academy in South Carolina. With over three decades of experience, he has developed five WTA top 40 players and is best known for coaching Melanie Oudin from age 9 through her breakthrough 2009 US Open quarterfinal run and her 2011 US Open Mixed Doubles title.",
  specialties: [
    "High Performance Coaching",
    "Junior Player Development",
    "Technical Instruction",
  ],
};

const mark: Speaker = {
  name: "Mark Tennant",
  role: "Director and Owner, Coach Central",
  image: "/mark.jpeg",
  bio: "UK-based LTA Level 5 coach, educator, and mentor with extensive experience in global tennis coach development.",
  details:
    "Mark Tennant is the Director and Owner of Coach Central and a certified LTA Level 5 coach, Coach Education Tutor and Assessor. He has worked with the LTA and ITF, playing a key role in launching the ITF Tennis Play and Stay global campaign, and has spoken at ITF Worldwide Coaches Workshops and Regional Conferences.",
  specialties: [
    "Coach Education & Tutoring",
    "Transformational Coaching",
    "ITF Play and Stay Methodology",
  ],
};

const abdul: Speaker = {
  name: "Abdul Idi",
  role: "USPTA Elite Professional Tennis Coach",
  image: "/abdul.jpeg",
  bio: "Former Nigerian junior tennis champion and US-based tennis coach dedicated to player development and mentorship.",
  details:
    "Abdul Idi is a former Nigerian junior tennis champion and 1985 National Sports Festival winner who earned a tennis scholarship to Livingstone College in the US. Now a USPTA Elite Professional coach, he develops player pathways and mentors Nigerian athletes seeking tennis scholarships in America.",
  specialties: [
    "Player Development Pathways",
    "Scholarship Mentorship",
    "High Performance Training",
  ],
};

const benson: Speaker = {
  name: "Benson Ishicheli",
  role: "Non-Playing Captain, Nigeria Davis Cup Team",
  image: "/Benson.jpg",
  bio: "Nigerian tennis coach and national team leader focused on developing grassroots and elite junior talent.",
  details:
    "Benson Ishicheli is a respected Nigerian tennis coach and the non-playing captain of the Nigeria Davis Cup team. He plays a key role in identifying, nurturing, and preparing young athletes for national and international competition, with a strong focus on grassroots development and future talent pathways.",
  specialties: [
    "Talent Identification",
    "Player Development",
    "High Performance Coaching",
  ],
};

const rotimi: Speaker = {
  name: "Coach Rotimi Akinloye",
  role: "Former Nigerian Tennis Director",
  image: "/Rotimi.jpg",
  bio: "Ex-national and Davis Cup player with over 40 years of coaching experience and leadership in Nigerian tennis development.",
  details:
    "Rotimi Akinloye is a highly respected Nigerian tennis coach who has served as Technical Director for the Nigeria Tennis Federation and Aurum Tennis Academy. A former national team and Davis Cup player, he has dedicated over 40 years to coaching, player development, and tennis education, actively contributing to national team preparations and grassroots talent development.",
  specialties: [
    "Coaching Education",
    "Player Development",
    "National Team Leadership",
  ],
};

const frank: Speaker = {
  name: "Frank Termena",
  role: "Head Coach, Nigeria Wheelchair Tennis Team",
  image: "/frank.jpeg",
  bio: "ITF-certified tennis coach and Head Coach of the Nigeria Wheelchair Tennis Team with extensive international experience.",
  details:
    "Frank Termena is the Head Coach of the Nigeria Wheelchair Tennis Team and an ITF certified coach. He has led Team Nigeria through multiple international competitions including Paralympic appearances, and serves as an ITF Regional Development Instructor for West and Central Africa, advancing wheelchair tennis and coaching education across the region.",
  specialties: [
    "Wheelchair Tennis Coaching",
    "High Performance Team Leadership",
    "Coach Education & Development",
  ],
};

// ---------------------------------------------------------------------------
// EDITIONS
// Newest first. To roll over a year: flip its status to "past", fill in
// stats / gallery / speakers, then add the next year as "upcoming".
// ---------------------------------------------------------------------------
export const editions: Edition[] = [
  {
    year: 2027,
    status: "upcoming",
    theme: "To be announced",
    dates: "April 2027",
    venue: "Lagos, Nigeria",
    summary: "",
    stats: [],
    highlights: [],
    organizers: [convener, henry, linda],
    speakers: [
      // New for 2027
      {
        name: "Dr. Dario Novak",
        role: "Strength, Conditioning & Performance Coach",
        image: "/dario.jpg",
        bio: "Associate Professor at the University of Zagreb and fitness coach to three-time Grand Slam champion Stan Wawrinka and ATP and WTA tennis professionals.",
        details:
          "Dr. Dario Novak is a strength, conditioning, and performance coach and an Associate Professor at the University of Zagreb. His professional experience includes working with three-time Grand Slam champion Stan Wawrinka, as well as ATP and WTA tennis professionals, combining sports science with high-performance athletic development.",
        specialties: [
          "Strength & Conditioning",
          "High-Performance Athletic Development",
          "Sports Science & Tennis Performance",
        ],
        sessions: [
          "Strength & Conditioning for Tennis Players",
          "Sports Science in High-Performance Tennis",
        ],
      },
      {
        name: "Kehinde Ijaola",
        role: "International Grand Slam Umpire",
        image: "/kenny.jpg",
        bio: "One of Nigeria's highest-rated tennis officials and former Chairman of the Nigeria Tennis Umpires Association (NTUA).",
        details:
          "An international Grand Slam umpire and one of Nigeria's highest-rated tennis officials, with experience in international tennis officiating and sports administration. He previously served as Chairman of the Nigeria Tennis Umpires Association (NTUA) and serves as Assistant Sports Director at the Ogun State Sports Council.",
        specialties: [
          "International Tennis Officiating",
          "Tennis Rules & Regulations",
          "Sports Administration & Leadership",
        ],
        sessions: [
          "Professional Tennis Officiating & Standards",
          "Rules, Regulations & On-Court Decision-Making",
        ],
      },

      // Returning from 2026.
      // To give one a 2027 session, write e.g.
      //   { ...brian, sessions: ["Session title"] },
      brian,
      mark,
      abdul,
      benson,
      rotimi,
      frank,
    ],
    gallery: [],
    testimonials: [],
  },
  {
    // TODO: every field below except the speakers is placeholder text.
    year: 2026,
    status: "past",
    theme: "Shaping Tennis Teaching Methodology",
    dates: "April 2026",
    venue: "Abuja, Nigeria",
    summary:
      "Coaches from across the region came together for workshops, certification and a lot of time on court.",
    stats: [
      { label: "Attendees", value: "36" },
      { label: "Coaches certified", value: "20" },
      { label: "Workshops", value: "2" },
      { label: "Speakers", value: "8" },
    ],
    highlights: [
      "Record attendance for a regional PTR event",
      "First 10 & Under certification track",
    ],
    organizers: [convener, spencer], // add the 2026 host(s) here
    speakers: [
      // 2026 only
      {
        name: "Pfungwa Mahefu",
        role: "Founder & President, CATE",
        image: "/pfungwa.jpg",
        bio: "Former Zimbabwe Davis Cup player and coach, founder of The Children's Academy of Tennis Excellence (CATE).",
        details:
          "Pfungwa Mahefu is a former Zimbabwe Davis Cup player and has coached ATP player Tankayi. He is the founder and president of The Children's Academy of Tennis Excellence (CATE), where he focuses on developing young tennis talent and promoting excellence in youth tennis education.",
        specialties: [
          "Youth Development",
          "Player Mentorship",
          "Tennis Coaching",
        ],
      },
      brian,
      mark,
      abdul,
      benson,
      rotimi,
      {
        name: "Shina Atilola",
        role: "Director, Premium Trust Bank",
        image: "/Shina.jpg",
        bio: "Senior banking executive with 24+ years' experience in business development and strategy across leading financial institutions.",
        details:
          "Shina Atilola is a seasoned business development and strategy expert with over 24 years of experience in top financial institutions. His background spans marketing, branding, and auditing, and he has been invited to speak at multiple industry events, sharing insights on growth, leadership, and corporate strategy.",
        specialties: ["Business Strategy", "Marketing", "Leadership"],
      },
      frank,
    ],
    gallery: [
      // Put photos in public/archive/2026/ and list them here.
      // { src: "/archive/2026/1.jpg", alt: "Opening session" },
    ],
    testimonials: [],
  },
];

export const upcomingEdition = editions.find((e) => e.status === "upcoming");

export const pastEditions = editions
  .filter((e) => e.status === "past")
  .sort((a, b) => b.year - a.year);

export const getEdition = (year: number) =>
  editions.find((e) => e.year === year);

export function getAdjacent(year: number) {
  const i = pastEditions.findIndex((e) => e.year === year);
  return {
    newer: i > 0 ? pastEditions[i - 1] : undefined,
    older: i >= 0 ? pastEditions[i + 1] : undefined,
  };
}