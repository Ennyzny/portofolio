export const profile = {
  name: "Eniz Dajić",
  location: "Vitez, Bosnia and Herzegovina",
  email: "dajiceniz@gmail.com",
  phone: "063-806-241",
  linkedin: "https://www.linkedin.com/in/eniz-daji%C4%87-209008304/",
  github: "https://github.com/Ennyzny",
  tagline: "Software Engineering Student — Web & Embedded",
  summary:
    "Third-year Software Engineering student at the University of Zenica, building practical web software and exploring embedded systems and AI. The discipline I learned on the mat shows in every sprint: precise work, steady iteration, and finishing what I start.",
};

export const stats = [
  { value: "3rd", label: "Year, Software Engineering" },
];

export const education = [
  {
    period: "2023 — Present",
    place: "Faculty of Polytechnic Studies, University of Zenica",
    degree: "Software Engineering",
    detail: "Third-year, ongoing.",
  },
  {
    period: "2019 — 2023",
    place: "Mixed Secondary School Vitez",
    degree: "Computer Science and Informatics Technician",
    detail: "Graduated with grade 5 (excellent).",
  },
];

export const experience = [
  {
    period: "07/2026 — 08/2026",
    role: "Frontend Developer, Internship",
    org: "RizqDev",
    detail:
      "Developed a responsive web page using React and Next.js, combined with TypeScript and Tailwind CSS.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export const competitions = [
  {
    period: "April 15, 2023",
    name: "Cantonal Programming Competition for secondary schools",
    place: "Central Bosnia Canton, Travnik",
  },
  {
    period: "May 7, 2022",
    name: "IT Challenge, powered by NSoft",
    place: "Maglaj",
  },
];

export type ProjectCategory = "university" | "internship" | "personal";

export const projectCategories: { key: ProjectCategory; title: string; note: string }[] = [
  { key: "university", title: "University Projects", note: "Built as part of my studies" },
  { key: "internship", title: "Internship", note: "Built during professional practice" },
  { key: "personal", title: "Personal Projects", note: "Built in my free time" },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  link?: string;
  inDevelopment?: boolean;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "GameHub",
    subtitle: "Mobile application for online game purchases",
    description:
      "A mobile application built with .NET MAUI that lets users browse, purchase, and manage digital games from one place.",
    tags: [".NET MAUI"],
    category: "university",
  },
  {
    title: "“Who Wants to Be a Millionaire?” Quiz",
    subtitle: "Full-stack quiz platform",
    description:
      "An IT quiz app inspired by the TV format: players register, log in, answer rounds, and climb a leaderboard, with a separate admin panel to manage content.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Radix UI",
      "Express.js",
      "MySQL",
      "JWT",
      "Bcrypt",
    ],
    category: "university",
  },
  {
    title: "Demo Website",
    subtitle: "Client site for a German company",
    description:
      "A modern, responsive demo site built for a German company — page structure, reusable components, and cross-device layout, from scratch.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    category: "internship",
  },
  {
    title: "Plaza",
    subtitle: "Real-time party games for you and your crew",
    description:
      "Create a room, send the code and start playing — no installs, no accounts. A mobile-first game-night hub built from isolated game modules, with real-time rooms and EN/BS language support.",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Drizzle", "Tailwind CSS"],
    category: "personal",
    link: "https://plaza-games.vercel.app/",
    image: "/projects/plaza.png",
  },
  {
    title: "Wordle-BA",
    subtitle: "Wordle-style word game for the Bosnian language",
    description:
      "A Wordle-style word-guessing game with a Bosnian keyboard (č, ć, š, ž, đ, dž, lj, nj), a daily challenge and a practice mode.",
    tags: ["JavaScript", "Vite", "HTML", "CSS"],
    category: "personal",
    link: "https://wordle-ba.vercel.app/",
    image: "/projects/wordle-ba.png",
  },
  {
    title: "Ko sam ja?",
    subtitle: "Bosnian “guess the subject” quiz with progressive clues",
    description:
      "A Bosnian-language quiz where players guess the subject from clues that unlock one by one — fewer clues used means more points. Daily challenge and free play, with streak tracking.",
    tags: ["Next.js", "React", "TypeScript", "CSS"],
    category: "personal",
    link: "https://ko-sam-ja-kviz.vercel.app/",
    image: "/projects/ko-sam-ja.png",
  },
  {
    title: "Melura Booking Platform",
    subtitle: "Multi-tenant booking platform for salons and service businesses",
    description:
      "Native booking platform for hair and beauty salons and other service businesses, built together with a colleague. One Flutter codebase and a shared backend power multiple independently branded client apps. The repository is private while the project is in active development; the landing page is live.",
    tags: ["Flutter", "Supabase", "Firebase FCM", "Next.js"],
    category: "personal",
    link: "https://melura.vercel.app",
    image: "/projects/melura.png",
    inDevelopment: true,
  },
];

export const skills = {
  "Frontend & Mobile": ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "Flutter"],
  "Other technologies": ["C#", ".NET", "MySQL", "SQL Server", "Supabase"],
  Tools: ["Git", "GitHub", "Docker"],
  "Currently learning": ["AI Engineering", "Machine Learning", "Embedded Systems"],
};

export const softSkills = ["Teamwork", "Responsibility", "Communication", "Organization", "Fast learning"];

export const languages = [
  { name: "Bosnian", level: "Native" },
  { name: "English", level: "C1" },
];

export const additional = [
  { label: "Driving license", value: "Category B" },
  { label: "Karate", value: "Black belt, 2nd Dan" },
];
