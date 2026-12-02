// ---------------------------------------------------------------------------
// YOUR CONTENT LIVES HERE.
// Edit this file to update the site — no component changes needed.
// ---------------------------------------------------------------------------

export const site = {
  name: "David Van Bawi Dawt Bik",
  shortName: "David",
  role: "Student, Independent Developer & Autodidact",
  intro: "I am a student developing open-source stuff.",
  location: "Mandalay, Myanmar",
  studying: "Studying in Yangon",
  email: "davidtheimperial@gmail.com",
  availability: "Open to new opportunities",
  heroHeadingTop: "Hi, I'm David Van Bawi Dawt Bik.",
  heroHeadingAccent: "I build things for the web.",
  aboutIntro: "A student, an independent developer, and an autodidact learning in public.",
  aboutParagraphs: [
    "I'm a student and an independent developer — an autodidact who learns by building. I spend most of my time writing code in the open, sharing what I make, and getting better one project at a time.",
    "I'm based in Mandalay and currently studying in Yangon, with my focus on open-source work and growing as a developer. I'm always glad to connect with people who care about building useful things, and my faith shapes how I work: with humility, honesty, and a heart to serve.",
  ],
};

export const testimony = {
  label: "Faith",
  heading: "My Salvation Testimony",
  paragraphs: [
    "For a long time I was confused. I asked questions, I begged for help, and I knocked on doors — because I knew I was lacking, and I knew I was lost.",
    "Then, on Friday the 13th of November — an unlucky day for most people, but the most wonderful one for me — I was answered. I had a personal encounter with Christ.",
    "Since then, my life has turned 90 degrees. I'm learning to reflect Christ in me: in how I think, how I work, and how I treat people. I'm still a student, still learning, but I'm no longer walking on my own.",
  ],
  verse: {
    text: "For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord.",
    reference: "Romans 6:23, ESV",
  },
};

export type Project = {
  title: string;
  description: string;
  year: string;
  tags: string[];
  href: string;
  repo?: string;
  accent: "sage" | "clay" | "sky" | "plum";
};

export const projects: Project[] = [
  {
    title: "Myanmar Travel Guide",
    description:
      "An open-source travel guide to Myanmar — live on the web and developed in public on GitHub.",
    year: "2026",
    tags: ["Open Source", "Web", "Travel"],
    href: "https://myanmartravelguide.netlify.app/",
    repo: "https://github.com/davidtheimperial/myanmar-travel-guide",
    accent: "clay",
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/davidtheimperial" },
  { label: "X", href: "https://x.com/davidteimperial" },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCZrd1xTrMji8RDGgO8DUPEw",
  },
  { label: "TikTok", href: "https://www.tiktok.com/@davideinzimmerman" },
];
