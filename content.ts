// All the words on the site live here. Edit this file, save, and the page updates.
// Each section is a list: add, remove or reorder entries and the layout follows.

export const hero = {
  name: "Josh Lo",
  tagline: "Computer science at UNC Chapel Hill. Building toward AI engineering.",
  photoAlt: "Josh standing on a rock summit above the Blue Ridge mountains under a clear blue sky",
};

export const featuredProject = {
  name: "Radianite",
  year: "2026",
  text: "A place for Valorant players to review skins, build their collections and share loadouts. Live, with real users.",
  image: "/radianite.jpg",
  imageAlt: "Radianite's loadout page showing a player's equipped skins for every weapon",
  stack: "Next.js, TypeScript, PostgreSQL, Prisma",
  link: { label: "Visit myradianite.com", href: "https://myradianite.com" },
};

// Leave `link` out for a project with nothing to link to.
export const projects: { name: string; year: string; text: string; link?: { label: string; href: string } }[] = [
  {
    name: "Lightstore-C",
    year: "2026",
    text: "A key-value database written from scratch in C, with its own hash table, a TCP server, a binary protocol and an append-only log so data survives restarts.",
    link: { label: "Source on GitHub", href: "https://github.com/Joshualo022/lightstore-c" },
  },
  {
    name: "NoteBear",
    year: "2026",
    text: "A small Windows overlay that sits in the corner of your screen for quick reminders, helped by a local AI model so there are no API keys to set up.",
  },
  {
    name: "ArctiTrak",
    year: "2025",
    text: "QR code attendance for teachers at my high school. This is where it started.",
    link: { label: "See my earlier work", href: "/archive/" },
  },
];

export const experience = [
  {
    org: "Handshake AI",
    role: "Fellow",
    year: "2026",
    where: "Remote",
    text: "Evaluated frontier language models by writing hard prompts designed to find where they fail.",
  },
  {
    org: "Yiliang Electric",
    role: "AI intern",
    year: "2025",
    where: "Kaohsiung, Taiwan",
    text: "Labeled image data and ran training iterations for YOLOv8 object detection models, with a first look at Q-learning.",
  },
];

export const education = {
  school: "University of North Carolina at Chapel Hill",
  year: "2028",
  text: "B.S. in Computer Science.",
};

// Each string is its own paragraph.
export const about = [
  "I co-founded the Taiwanese American Student Association at UNC, led a 40-person brass section in marching band, and I've performed diabolo on stage for years.",
  "Try it. Steer the sticks, then tap or click to toss. Drop it and a new one falls in, in one of nine colors. Some are rarer than others.",
];

export const contact = {
  heading: "Say hi",
  text: "I'm looking for software and AI engineering internships.",
  email: "joshualo1247220@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Joshualo022" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/joshualo022" },
  ],
};

// The "Earlier work" page. Leave `link` out if there's no source to show.
export const archive = {
  heading: "Earlier work",
  intro: "Things I built in high school, kept here to show where I started.",
  items: [
    {
      name: "ArctiTrak",
      year: "2025",
      text: "An attendance system built to replace the clipboard for teachers at my high school. Anyone can make a roster, and students check in by scanning a QR code. I learned Flask while building it, on my own over a semester, and presented it at a county-wide Advanced Studies showcase.",
      stack: "Python, Flask",
    },
    {
      name: "Pixodrip",
      year: "2024",
      text: "Paint on a pixel canvas and shift hue, saturation and brightness.",
      stack: "Java",
      link: "https://github.com/Joshualo022/pixodrip",
    },
    {
      name: "Textsweeper",
      year: "2021",
      text: "Minesweeper in the terminal. My first real program.",
      stack: "Python",
      link: "https://github.com/Joshualo022/textsweeper",
    },
  ] as { name: string; year: string; text: string; stack: string; link?: string }[],
};
