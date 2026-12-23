export interface UiUxPillar {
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

export interface UiUxPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const UIUX_PILLARS: UiUxPillar[] = [
  {
    number: 1,
    slug: "ui-ux-beginners-projects",
    name: "UI/UX for Beginners with Projects",
    subtitle: "2026 · Zero to first project",
    level: "Beginner",
    channel: "Ali Hassan",
    playlistTitle: "UI/UX Design For Beginners with Projects 2026",
    url: "https://www.youtube.com/playlist?list=PLdvOfoe7PXT0ouChAnR1nHlT8BJIo5hP_",
    angle:
      "2026 ke fresh curriculum se UI/UX fundamentals + real projects — bilkul zero se shuru karo.",
    focus: ["UI/UX Basics", "Design Process", "Projects"],
  },
  {
    number: 2,
    slug: "learn-ui-ux-30-days",
    name: "Learn UI/UX in 30 Days",
    subtitle: "Daily plan · DesignCourse",
    level: "Beginner",
    channel: "DesignCourse",
    playlistTitle: "Learn UI/UX in 30 Days",
    url: "https://www.youtube.com/playlist?list=PL0lNJEnwfVVOQ8qKmLoT7tLdTDKhEDzmG",
    angle:
      "30 din ka structured plan — har din ek concept aur ek practice task, consistency ke saath.",
    focus: ["30-Day Plan", "UI/UX", "Practice"],
  },
  {
    number: 3,
    slug: "graphic-design-theory",
    name: "Graphic Design Theory",
    subtitle: "Color, composition & visual grammar",
    level: "Beginner",
    channel: "GFXMentor",
    playlistTitle: "Graphic Design Theory Classes",
    url: "https://www.youtube.com/playlist?list=PLW-zSkCnZ-gBA67ZtNUjIMfc_kwLo3MET",
    angle:
      "Design theory Hindi me — color, composition aur visual hierarchy ke basics strong karo.",
    focus: ["Design Theory", "Color", "Composition", "Hindi"],
  },
  {
    number: 4,
    slug: "typography-design",
    name: "Typography & Design",
    subtitle: "Type, layout & brand craft",
    level: "Intermediate",
    channel: "The Futur",
    playlistTitle: "Typography & Design",
    url: "https://www.youtube.com/playlist?list=PLzKJi2GjpkEHaM3ViS4MfTpzoP5dqYQi1",
    angle:
      "Typography ko seriously lena seekho — type pairing, layout aur brand design ke principles.",
    focus: ["Typography", "Layout", "Branding"],
  },
  {
    number: 5,
    slug: "figma-beginners-2025",
    name: "Figma for Beginners",
    subtitle: "Official Figma course · 2025",
    level: "Beginner",
    channel: "Figma",
    playlistTitle: "Figma Design for beginners 2025",
    url: "https://www.youtube.com/playlist?list=PLXDU_eVOJTx5IuSrbtanZHnDuPB3Hx0hq",
    angle:
      "Figma ka official beginner course — interface, frames, components aur prototyping.",
    focus: ["Figma", "UI Design", "Components"],
  },
  {
    number: 6,
    slug: "figma-hindi",
    name: "Figma Tutorial in Hindi",
    subtitle: "Step-by-step UI design",
    level: "Beginner",
    channel: "Thapa Technical",
    playlistTitle: "Figma Tutorial in Hindi",
    url: "https://www.youtube.com/playlist?list=PLwGdqUZWnOp0TlgR6uPLR1s6X_w65FlTl",
    angle:
      "Figma Hindi me — beginners ke liye step-by-step UI design walkthrough.",
    focus: ["Figma", "Hindi", "UI Design"],
  },
  {
    number: 7,
    slug: "auto-layout",
    name: "Auto Layout & Components",
    subtitle: "Flexible, responsive designs",
    level: "Intermediate",
    channel: "Figma",
    playlistTitle:
      "Auto layout: Learn to create flexible designs and components",
    url: "https://www.youtube.com/playlist?list=PLXDU_eVOJTx55HFubfbTL3ellJjBM2QE2",
    angle:
      "Auto Layout aur components ka official deep-dive — flexible, responsive designs banao.",
    focus: ["Auto Layout", "Components", "Responsive"],
  },
  {
    number: 8,
    slug: "framer-motion",
    name: "Framer Animations & Interactions",
    subtitle: "Motion & prototyping",
    level: "Intermediate",
    channel: "Framer",
    playlistTitle: "Mastering animations and interactions in Framer",
    url: "https://www.youtube.com/playlist?list=PL9p5auxyrweOBEOn3cS7O809ImN5j42i6",
    angle:
      "Framer me animations aur interactions — prototypes ko alive feel karwao.",
    focus: ["Framer", "Motion", "Prototyping"],
  },
  {
    number: 9,
    slug: "ux-case-study",
    name: "UX Case Study",
    subtitle: "Portfolio-ready case studies",
    level: "Intermediate",
    channel: "Tharani Subramanian",
    playlistTitle: "How To Do UX Case Study?",
    url: "https://www.youtube.com/playlist?list=PLLrq0SHuzwL-FR828XN8H4V5mg-G2oi41",
    angle:
      "Research se final presentation tak — portfolio-ready UX case study kaise likhte hain.",
    focus: ["UX Case Study", "Portfolio", "Research"],
  },
];

export const UIUX_PHASES: UiUxPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "Foundations: UI/UX aur design theory",
    summary:
      "Pehle dimaag kholo — user problem se screen tak ka flow samjho, aur design theory ke basics pakke karo.",
    pillars: [1, 3],
    tasks: [
      "UI/UX kya hai, designer ka process kya hota hai — user problem se final screen tak ka flow samjho.",
      "Design theory ke basics: color, contrast, hierarchy, composition aur spacing.",
      "Roz 1 UI screen pick karo aur likho: kya achha hai, kya confusing hai, kyun.",
    ],
    deliverable: "Ek moodboard + 3 screens ka teardown notes.",
  },
  {
    step: "02",
    weeks: "Week 3",
    title: "Typography & visual craft",
    summary:
      "Typography hi UI ka 80% hai. Type scale, pairing aur layout ke rules clear karo.",
    pillars: [4],
    tasks: [
      "Type scale, font pairing aur readability rules seekho.",
      "Ek existing landing page ka typography audit karo.",
      "Apna ek typography-led landing page redesign banao.",
    ],
    deliverable: "Typography-first landing page redesign (Figma).",
  },
  {
    step: "03",
    weeks: "Weeks 4–6",
    title: "Figma: interface design & components",
    summary:
      "Ab tool uthao. Figma ke basics se shuru karke Auto Layout aur reusable components tak jao.",
    pillars: [5, 6, 7],
    tasks: [
      "Figma interface, frames, shapes aur pen tool se comfortable ho jao.",
      "Auto Layout se responsive components banao — buttons, cards, navbars.",
      "3-screen app flow design karo aur components reuse karo.",
    ],
    deliverable:
      "Figma me 3-screen responsive app design — components aur Auto Layout ke saath.",
  },
  {
    step: "04",
    weeks: "Week 7",
    title: "Motion & interaction",
    summary:
      "Static screens se aage — Framer me micro-interactions aur transitions se design ko alive karo.",
    pillars: [8],
    tasks: [
      "Framer me basic animations, transitions aur micro-interactions banao.",
      "Apne Phase 3 design ko Framer me import karke interactive prototype banao.",
      "Prototype me 2–3 key interactions add karo (hover, page transition, scroll).",
    ],
    deliverable: "Interactive Framer prototype with 3 polished interactions.",
  },
  {
    step: "05",
    weeks: "Weeks 8–10",
    title: "UX process & case study",
    summary:
      "Ab portfolio ka time. Real problem lo, research karo, aur ek complete case study likho.",
    pillars: [2, 9],
    tasks: [
      "DesignCourse ke 30-day plan se daily practice continue rakho.",
      "Ek real problem choose karo — user research, personas aur user flow banao.",
      "Tharani ke framework se complete UX case study likho: problem → research → wireframes → final UI → learnings.",
    ],
    deliverable:
      "Portfolio-ready UX case study (PDF + Figma link) with 3–5 final screens.",
  },
];

export const UIUX_RULES = [
  {
    step: "01",
    title: "Practice > watching",
    body: "Har playlist ke baad Figma me kuch banao. 1 hour video, 2 hour practice — yahi ratio yaad rakho.",
  },
  {
    step: "02",
    title: "Copy, then create",
    body: "Pehle best apps ko reverse-engineer karo, phir apna original design banao. Copying se hi taste banti hai.",
  },
  {
    step: "03",
    title: "Ship a case study",
    body: "Har phase ka output ek Figma file ya case study ke roop me publish karo — portfolio hi aapka proof hai.",
  },
  {
    step: "04",
    title: "Portfolio > certificates",
    body: "2–3 polished case studies 20 incomplete screens se zyada strong hain. Depth pe focus karo.",
  },
];
