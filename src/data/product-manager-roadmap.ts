export type ProductManagerFormat = "Playlist";

export interface ProductManagerResource {
  number: number;
  slug: string;
  name: string;
  subtitle: string;
  level: string;
  channel: string;
  playlistTitle: string;
  url: string;
  format: ProductManagerFormat;
  angle: string;
  focus: string[];
}

export interface ProductManagerPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  resources: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export interface ProductManagerCareerLevel {
  level: string;
  years: string;
  focus: string;
}

export interface ProductManagerArtifact {
  step: string;
  title: string;
  body: string;
}

export const PRODUCT_MANAGER_RESOURCES: ProductManagerResource[] = [
  {
    number: 1,
    slug: "product-manager-foundations-hellopm",
    name: "Zero-to-One Foundations",
    subtitle: "Getting Started with Product Management · how to become a PM",
    level: "Beginner",
    channel: "HelloPM",
    playlistTitle:
      "Getting Started with Product Management — How to Become a Product Manager (HelloPM)",
    url: "https://www.youtube.com/playlist?list=PLJE844cffEGOvJTTlokZSpL93ywuYA7I0",
    format: "Playlist",
    angle:
      "Product management ka pehla mental model — PM actually karta kya hai, product lifecycle kaise chalta hai, aur users aur problems se shuru karke zero se one product kaise banta hai.",
    focus: ["PM Role", "Product Lifecycle", "Discovery", "Zero-to-One", "User Problems"],
  },
  {
    number: 2,
    slug: "product-manager-stanford",
    name: "Academic & Industry Depth",
    subtitle: "Product Management · Stanford-level frameworks & industry practice",
    level: "Beginner → Intermediate",
    channel: "Stanford Online",
    playlistTitle: "Product Management (Stanford Online)",
    url: "https://www.youtube.com/playlist?list=PLoROMvodv4rMZs66WrOI0mRJ9placS8QP",
    format: "Playlist",
    angle:
      "Academic rigor aur industry practice ka mix — customer discovery, product strategy, roadmapping aur cross-functional decision-making ke frameworks structured lectures me samjho.",
    focus: ["Product Strategy", "Customer Discovery", "Roadmapping", "Frameworks", "Case Studies"],
  },
  {
    number: 3,
    slug: "product-manager-dianna-yau",
    name: "Product Sense & Strategy",
    subtitle: "Product Sense/Strategy Interviews · frameworks & structured thinking",
    level: "Intermediate",
    channel: "Dianna Yau",
    playlistTitle: "Product Sense/Strategy Interviews (Dianna Yau)",
    url: "https://www.youtube.com/playlist?list=PLejl_r9a59gtDlXZ1Na95296rPI1uoyBu",
    format: "Playlist",
    angle:
      "Interview-style product sense — ambiguous prompts ko clarify karna, user segments banana, pain points prioritize karna aur winning solution ko trade-offs ke saath defend karna.",
    focus: ["Product Sense", "Strategy", "User Segmentation", "Prioritization", "Trade-offs"],
  },
  {
    number: 4,
    slug: "product-manager-sql-metrics",
    name: "Metrics, SQL & Experimentation",
    subtitle: "SQL for Product Managers · data fluency & A/B testing",
    level: "Beginner → Intermediate",
    channel: "Toluwaniyi Babalola",
    playlistTitle: "SQL for Product Managers (Toluwaniyi Babalola)",
    url: "https://www.youtube.com/playlist?list=PLkSL5hRJgXngffpZsgdKMR7_MECI7pyOX",
    format: "Playlist",
    angle:
      "PM ke liye SQL aur metrics — funnel analysis, retention, north-star metrics aur experimentation ko hands-on queries ke through seekho, na ki sirf theory me.",
    focus: ["SQL", "North-Star Metrics", "Funnels", "A/B Testing", "Analytics"],
  },
  {
    number: 5,
    slug: "product-manager-mock-rounds",
    name: "Real Mock Rounds",
    subtitle: "Mock Interviews with Product Managers · PM School by NextLeap",
    level: "Intermediate → Advanced",
    channel: "PM School by NextLeap",
    playlistTitle: "Mock Interviews with Product Managers (PM School by NextLeap)",
    url: "https://www.youtube.com/playlist?list=PLqtwvdE26B_TzYjZf4dMn7RI7qsmbRT-4",
    format: "Playlist",
    angle:
      "Real mock interviews dekho aur khud practice karo — product sense, execution, metrics, prioritization aur behavioral rounds ka interview-ready structure.",
    focus: ["Mock Interviews", "Product Execution", "Metrics Rounds", "Behavioral", "Feedback"],
  },
  {
    number: 6,
    slug: "product-manager-ai",
    name: "AI Product Management",
    subtitle: "Free AI Product Management Course for Beginners · AI for PMs",
    level: "Beginner → Intermediate",
    channel: "Technomanagers",
    playlistTitle:
      "Free AI Product Management Course for Beginners (Technomanagers)",
    url: "https://www.youtube.com/playlist?list=PL-q2MNxDekiQSUA8XJMK62lR_NRjoGncS",
    format: "Playlist",
    angle:
      "AI PM ka practical playbook — LLM use-cases, evaluations, guardrails, data privacy aur AI features ko responsibly ship karne ka end-to-end workflow.",
    focus: ["AI PM", "LLM Use-Cases", "Evals", "Guardrails", "AI Roadmap"],
  },
];

export const PRODUCT_MANAGER_PHASES: ProductManagerPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–3",
    title: "Foundations: PM ka mental model banao",
    summary:
      "HelloPM ki playlist se shuru karo. Product management ka role, product lifecycle, users aur problems ka basic mental model clear karo — features se pehle problem ke baare me sochna seekho.",
    resources: [1],
    tasks: [
      "PM ka role, responsibilities aur product lifecycle ka 1-page map banao — discovery, design, build, launch aur learn.",
      "Ek familiar app ka user problem, target user aur business goal likho; features list se pehle problem statement clear karo.",
      "Zero-to-one vs scaling product ka difference aur har stage me PM ka focus note karo.",
      "Apna 30-second \"Why PM?\" answer likho aur loud practice karo.",
    ],
    deliverable:
      "PM role map + 1-page product teardown + 30-second \"Why PM?\" answer.",
  },
  {
    step: "02",
    weeks: "Weeks 4–6",
    title: "Academic & industry depth: frameworks + discovery",
    summary:
      "Stanford Online ki playlist se customer discovery, product strategy, roadmapping aur opportunity assessment ke structured frameworks samjho aur ek real product par apply karo.",
    resources: [2],
    tasks: [
      "Customer discovery, segmentation aur opportunity assessment ke frameworks ke notes banao.",
      "Ek product ke liye 5 customer interview questions likho — leading questions avoid karo.",
      "Product roadmap ke 3 formats compare karo — now/next/later, outcome roadmap aur theme-based roadmap.",
      "Stanford playlist ke 2 lectures se ek real company case par framework apply karo.",
    ],
    deliverable:
      "Customer discovery script + opportunity assessment + outcome-based roadmap.",
  },
  {
    step: "03",
    weeks: "Weeks 7–9",
    title: "Product sense & strategy: ambiguous problems solve karo",
    summary:
      "Dianna Yau ki playlist se product sense aur strategy interviews ka structure seekho — clarify karna, segments banana, solutions generate karna aur trade-offs ke saath recommend karna.",
    resources: [3],
    tasks: [
      "Product sense answer ka structure likho — clarify → user segments → pain points → solutions → prioritization → success metric → risks.",
      "3 classic prompts 20 minute me solve karo — favourite app improve karo, naya feature launch karo, failing metric fix karo.",
      "Har answer me ek clear trade-off aur ek guardrail metric add karo.",
      "Ek answer record karke apni clarity, structure aur time management review karo.",
    ],
    deliverable:
      "3 written product sense answers + 1 recorded mock answer with self-review.",
  },
  {
    step: "04",
    weeks: "Weeks 10–12",
    title: "Metrics, SQL & experimentation",
    summary:
      "Toluwaniyi Babalola ki SQL for Product Managers playlist ke saath data fluency banao — north-star metrics, funnel aur retention analysis, SQL queries aur A/B testing ka practical workflow.",
    resources: [4],
    tasks: [
      "North-star metric, input metrics aur guardrail metrics ka framework banao aur ek product par apply karo.",
      "Playlist ke saath SQL practice karo — joins, aggregations, funnel aur retention queries.",
      "Ek feature ke liye A/B test plan likho — hypothesis, metric, sample size, duration aur decision rule.",
      "Ek dashboard ka wireframe banao jo PM ke 4 core questions answer kare.",
    ],
    deliverable:
      "Metrics tree + 10 SQL queries + A/B test plan + dashboard wireframe.",
  },
  {
    step: "05",
    weeks: "Weeks 13–15",
    title: "Real mock rounds & interview execution",
    summary:
      "PM School by NextLeap ki mock interview playlist dekho aur khud rounds practice karo. Product sense, execution, metrics aur behavioral interviews ka feedback loop banao.",
    resources: [5],
    tasks: [
      "Product sense, execution, metrics aur behavioral — har round ke rubric aur evaluation criteria note karo.",
      "3 full mock interviews do — 1 self-recorded aur 2 peer/mentor ke saath — aur feedback likho.",
      "Apna resume PM impact bullets me rewrite karo — action, metric aur outcome clear rakho.",
      "2-page portfolio outline banao: product teardown, PRD, strategy memo aur metrics case.",
    ],
    deliverable:
      "Mock interview log + PM resume + portfolio outline.",
  },
  {
    step: "06",
    weeks: "Weeks 16–18+",
    title: "AI product management & capstone",
    summary:
      "Technomanagers ki AI product management playlist se AI features ko responsibly define karna seekho, aur apna capstone portfolio publish karo — traditional PM + AI PM dono skills ka proof.",
    resources: [6],
    tasks: [
      "Ek AI feature ka PRD likho — user problem, model approach, evals, guardrails, fallback, privacy aur cost.",
      "AI product ke liye offline + online evaluation plan aur human review workflow define karo.",
      "Capstone complete karo — ek product teardown + PRD + strategy memo + metrics plan + AI feature proposal.",
      "Portfolio Notion, GitHub ya apni website par publish karo aur 2 final mock interviews do.",
    ],
    deliverable:
      "AI PM PRD + published capstone portfolio + final mock interview feedback.",
  },
];

export const PRODUCT_MANAGER_RULES = [
  {
    step: "01",
    title: "User problem pehle",
    body: "Feature ya solution sochne se pehle likho — kaun user hai, kya problem hai, abhi kaise solve kar raha hai, aur ye problem worth solving kyun hai.",
  },
  {
    step: "02",
    title: "Metric pehle decide karo",
    body: "Har PRD ya experiment me success metric, guardrail metric aur decision rule pehle likho. Jo measure nahi hota, usse ship karke learn nahi kar sakte.",
  },
  {
    step: "03",
    title: "Artifact banao, sirf notes nahi",
    body: "Har playlist ke baad ek output banao — teardown, PRD, strategy memo, SQL analysis ya experiment plan. Portfolio interview me proof deta hai.",
  },
  {
    step: "04",
    title: "Har hafte mock lo",
    body: "Product sense, metrics aur behavioral rounds rotate karo. Record karo, feedback likho aur next mock me ek specific improvement par kaam karo.",
  },
];

export const PRODUCT_MANAGER_CAREER_LEVELS: ProductManagerCareerLevel[] = [
  {
    level: "Associate PM / APM",
    years: "0–2 years",
    focus: "Small features, user research, specs, metrics aur launch support own karo.",
  },
  {
    level: "Product Manager",
    years: "2–4 years",
    focus: "Ek product area ka roadmap, outcomes aur experiments own karo.",
  },
  {
    level: "Senior PM",
    years: "4–7 years",
    focus: "Multi-team strategy, business impact aur complex trade-offs lead karo.",
  },
  {
    level: "Group PM / Lead PM",
    years: "7+ years",
    focus: "PMs ko coach karo, portfolio strategy aur org-level execution align karo.",
  },
  {
    level: "Director / Head of Product",
    years: "10+ years",
    focus: "Product vision, hiring, P&L aur company-level priorities set karo.",
  },
];

export const PRODUCT_MANAGER_ARTIFACTS: ProductManagerArtifact[] = [
  {
    step: "01",
    title: "Product teardown",
    body: "Ek app ka user journey, pain points, business model aur 3 improvement opportunities — solution se pehle problem ke saath.",
  },
  {
    step: "02",
    title: "PRD + wireframe",
    body: "Problem statement, goals, non-goals, user stories, success metrics, edge cases aur low-fi wireframe.",
  },
  {
    step: "03",
    title: "Strategy memo",
    body: "Market context, target segment, positioning, moat, priorities aur 6-month outcome roadmap.",
  },
  {
    step: "04",
    title: "Metrics + SQL case",
    body: "North-star tree, funnel/retention SQL queries, dashboard wireframe aur A/B test decision plan.",
  },
  {
    step: "05",
    title: "Mock interview log",
    body: "5+ timed interviews — product sense, execution, metrics aur behavioral — feedback aur next action ke saath.",
  },
  {
    step: "06",
    title: "AI PM capstone",
    body: "AI feature PRD with evals, guardrails, fallback plan, cost estimate aur human review workflow.",
  },
];
