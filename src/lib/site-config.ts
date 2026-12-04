export const SITE_CONFIG = {
  brandName: "MIXTAPE CLUB",
  shortName: "MIXTAPE CLUB",
  tagline: "Your soundtrack. Our playground.",
  communityMotto: "Play it. Sing it. Feel it.",
  footerMantra: "MADE OF MUSIC. BUILT ON MEMORIES.",
  location: "Chhatrapati Sambhajinagar, Maharashtra",
  founded: "EST. OCT 2026",
  description:
    "A community built around music in Chhatrapati Sambhajinagar. Live music nights, open mics, acoustic sets, and interactive jam sessions—play it, sing it, feel it.",
  socials: {
    instagramHandle: "@mixtapeclub.live",
    instagramUrl: "https://instagram.com/mixtapeclub.live",
    youtubeUrl: "https://youtube.com",
    email: "mixtapeclub.events@gmail.com",
  },
  announcement: {
    active: true,
    text: "NEXT EXPERIENCE COMING SOON — STAY IN THE MIX",
    href: "/get-involved?tab=updates",
  },
  navLinks: [
    { label: "Experiences", href: "/experiences" },
    { label: "Collective", href: "/collective" },
    { label: "Artists", href: "/artists" },
    { label: "Culture", href: "/culture" },
  ],
} as const;

export const PILLARS = [
  {
    index: "01",
    title: "LIVE EXPERIENCES",
    subtitle: "Open Mics. Acoustic Sets. Jam Nights.",
    description:
      "Intimate live music nights, unplugged sessions, and interactive jams built for people who actually listen.",
    href: "/experiences",
    image: "/images/diwali-jam/stage-ensemble-wide.webp",
    imageAlt: "Bansuri, tabla, and acoustic guitarists performing live under fairy lights",
  },
  {
    index: "02",
    title: "ARTIST COLLECTIVE",
    subtitle: "Local Musicians. Collaborations. Stage Time.",
    description:
      "A welcoming home where emerging singers, instrumentalists, and bands share the mic and build together.",
    href: "/artists",
    image: "/images/diwali-jam/collective-group-banner.webp",
    imageAlt: "Musicians, hosts, and collective crew gathered beneath the MIXTAPE CLUB stage banner",
  },
  {
    index: "03",
    title: "CREATIVE CULTURE",
    subtitle: "Production. Venue Takeovers. Ideas.",
    description:
      "Thoughtful sound, warm atmospheric staging, and local brand or venue collaborations without corporate stiffness.",
    href: "/collective",
    image: "/images/diwali-jam/rooftop-rehearsal-circle.webp",
    imageAlt: "Musicians seated in a rooftop circle with tabla, cajon, and acoustic guitars",
  },
  {
    index: "04",
    title: "THE COMMUNITY",
    subtitle: "Play It. Sing It. Feel It.",
    description:
      "Not a commercial club crowd—an inclusive circle of music lovers sharing stories, songs, and memories.",
    href: "/get-involved",
    image: "/images/diwali-jam/full-house-finale.webp",
    imageAlt: "Full-room crowd and artists gathered together at Diwali Jamming Night",
  },
] as const;
