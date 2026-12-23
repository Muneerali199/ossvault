export interface FrontendPillar {
  number: number;
  slug: string;
  name: string;
  subtitle: string;
  level: string;
  channel: string;
  playlistTitle: string;
  url: string;
  angle: string;
  focus: string[];
}

export interface FrontendPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const FRONTEND_PILLARS: FrontendPillar[] = [
  {
    number: 1,
    slug: "html-css-js-git",
    name: "HTML, CSS, JS & Git Foundations",
    subtitle: "Core DOM, layouts, JS basics & Git workflow",
    level: "Beginner",
    channel: "Apna College",
    playlistTitle: "HTML, CSS, JavaScript, Project, Git & GitHub",
    url: "https://www.youtube.com/playlist?list=PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i",
    angle: "Core DOM, layouts, JS basics aur Git workflow.",
    focus: ["HTML", "CSS", "JavaScript", "DOM", "Git & GitHub"],
  },
  {
    number: 2,
    slug: "45-hours-13-projects",
    name: "Web Dev in 45 Hours + 13 Projects",
    subtitle: "Hands-on build reps · tutorial hell breaker",
    level: "Beginner",
    channel: "Complete Coding by Prashant Sir",
    playlistTitle:
      "Complete FrontEnd/Web Development in 45 Hours with 13 Projects",
    url: "https://www.youtube.com/playlist?list=PL78RhpUUKSwfYr_bKHq7SWfTCBGad_xxP",
    angle: "Hands-on build reps taaki tutorial hell toote.",
    focus: ["45 Hours", "13 Projects", "Hands-on", "Build Reps"],
  },
  {
    number: 3,
    slug: "sigma-web-development",
    name: "Sigma Web Development",
    subtitle: "Hindi · broad web fundamentals backup",
    level: "Beginner",
    channel: "CodeWithHarry",
    playlistTitle: "Sigma Web Development Course",
    url: "https://www.youtube.com/playlist?list=PLu0W_9lII9agq5TrH9XLIKQvv0iaF2X3w",
    angle: "Hindi mein broad web fundamentals backup.",
    focus: ["Hindi", "Web Fundamentals", "Full Course"],
  },
  {
    number: 4,
    slug: "react-in-hindi",
    name: "React in Hindi",
    subtitle: "Components, state & hooks · mental models",
    level: "Intermediate",
    channel: "CodeWithHarry",
    playlistTitle: "React Js Tutorials in Hindi",
    url: "https://www.youtube.com/playlist?list=PLu0W_9lII9agx66oZnT6IyhcMIbUMNMdt",
    angle: "Components, state, hooks aur mental models.",
    focus: ["React", "Components", "State", "Hooks", "Hindi"],
  },
  {
    number: 5,
    slug: "nextjs-15",
    name: "Next.js 15: Beginner to Advanced",
    subtitle: "App Router · SSR/RSC · production routing",
    level: "Intermediate → Advanced",
    channel: "Codevolution",
    playlistTitle: "Next.js 15 Tutorial - Beginner to Advanced",
    url: "https://www.youtube.com/playlist?list=PLC3y8-rFHvwhIEc4I4YsRz5C7GOBnxSJY",
    angle: "App Router, SSR/RSC patterns aur production routing.",
    focus: ["Next.js 15", "App Router", "SSR/RSC", "Routing"],
  },
  {
    number: 6,
    slug: "nextjs-2026-seo",
    name: "Next.js 2026: SEO & Deployment",
    subtitle: "App Router, metadata & shipping flow",
    level: "Intermediate → Advanced",
    channel: "Mohit Decodes",
    playlistTitle: "Next.js Full Course 2026 (App Router, SEO & Deployment)",
    url: "https://www.youtube.com/playlist?list=PLsjpRo2EZP1IThXeCNj_QBG8hWQu7YpSK",
    angle: "Modern SEO, metadata aur shipping flow.",
    focus: ["Next.js 2026", "App Router", "SEO", "Deployment"],
  },
  {
    number: 7,
    slug: "web-dev-full-course-2026",
    name: "Web Development Full Course 2026",
    subtitle: "Full-stack bridge · big-picture thinking",
    level: "All levels",
    channel: "Coder Army",
    playlistTitle: "Web Development Full Course 2026",
    url: "https://www.youtube.com/playlist?list=PLQEaRBV9gAFsistSzOgnD4cWgFGRVda4X",
    angle:
      "Frontend se backend/system integration ka big-picture bridge.",
    focus: ["Full Stack", "API Integration", "Big Picture"],
  },
];

export const FRONTEND_PHASES: FrontendPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–3",
    title: "Foundations: HTML, CSS, JavaScript & Git",
    summary:
      "Pehla base pakka karo — semantic HTML, CSS layouts, JS ke core concepts aur Git workflow.",
    pillars: [1, 3],
    tasks: [
      "Apna College playlist se HTML, CSS aur JavaScript ke core concepts cover karo.",
      "DOM, events aur layouts browser me live experiment karke samjho.",
      "Git aur GitHub se har practice file commit karo — roz ka habit banao.",
      "Sigma course ko backup ki tarah use karo jab koi topic Hindi me dobara samajhna ho.",
    ],
    deliverable:
      "GitHub repo me ek responsive 3-page static site (HTML + CSS + JS).",
  },
  {
    step: "02",
    weeks: "Weeks 4–6",
    title: "Build reps: 13 projects se tutorial hell todo",
    summary:
      "Ab sirf videos mat dekho — projects banao. Har project ek naya concept permanently pakka karega.",
    pillars: [2, 7],
    tasks: [
      "Prashant Sir ke 45-hour course ke 13 projects follow karke banao.",
      "Coder Army course se overall web development ka big picture samjho — frontend, backend aur deployment ka connection.",
      "Kam se kam 3 projects apne se extend karo: naya feature, better UI, ya API integration.",
      "Har project Vercel pe deploy karo aur README me live link add karo.",
    ],
    deliverable:
      "3 deployed projects (live URLs + READMEs) aur ek personal portfolio page.",
  },
  {
    step: "03",
    weeks: "Weeks 7–9",
    title: "React: components, state & hooks",
    summary:
      "Modern frontend ki jaan React hai. Components, props, state aur hooks ke mental models clear karo.",
    pillars: [4],
    tasks: [
      "CodeWithHarry ki React Hindi playlist se JSX, components aur props cover karo.",
      "useState, useEffect aur custom hooks ke saath ek real app banao jo API se data fetch kare.",
      "Loading, error aur empty states handle karna seekho — sirf happy path mat banao.",
    ],
    deliverable:
      "Deployed React app with routing, API data, aur loading/error states.",
  },
  {
    step: "04",
    weeks: "Weeks 10–12",
    title: "Next.js 15 & App Router",
    summary:
      "React se next level — file-based routing, server components aur production-ready patterns.",
    pillars: [5],
    tasks: [
      "Codevolution playlist follow karke App Router, layouts aur dynamic routes samjho.",
      "Server vs client components aur data fetching patterns practice karo.",
      "Phase 3 ka React app Next.js me migrate karo ya ek naya multi-page app banao.",
    ],
    deliverable:
      "Next.js App Router app with 4+ routes, server components aur metadata.",
  },
  {
    step: "05",
    weeks: "Weeks 13–15",
    title: "SEO, deployment & full-stack bridge",
    summary:
      "Ab project ko production me ship karo — SEO, performance aur backend integration ke saath.",
    pillars: [6, 7],
    tasks: [
      "Mohit Decodes ke 2026 course se built-in SEO, metadata, sitemap aur deployment flow follow karo.",
      "Coder Army ke full course se API integration ka big-picture samjho aur ek real API connect karo.",
      "Lighthouse run karo (performance, accessibility, SEO) aur 90+ score fix karo.",
      "Final project Vercel pe live karo aur portfolio me add karo.",
    ],
    deliverable:
      "Production-deployed Next.js project with SEO metadata, 90+ Lighthouse aur live URL.",
  },
];

export const FRONTEND_RULES = [
  {
    step: "01",
    title: "Build > binge",
    body: "Har playlist ke baad code editor kholo. 1 hour video, 2 hour code — yahi ratio tutorial hell se bahar nikalta hai.",
  },
  {
    step: "02",
    title: "Ship every phase",
    body: "Har phase ka deliverable GitHub pe push karo aur Vercel pe deploy karo. Live link hi aapka proof hai.",
  },
  {
    step: "03",
    title: "Read the docs",
    body: "React aur Next.js me docs ko first source banao — crash course basics deta hai, docs clarity dete hain.",
  },
  {
    step: "04",
    title: "No copy-paste",
    body: "Har project me kam se kam ek feature apne se add karo. Khud debug karna hi asli learning hai.",
  },
];
