export const SYSTEM_DESIGN_ROADMAP_URL = "https://roadmap.sh/system-design";

export type SystemDesignFormat = "Playlist" | "Full Course";

export interface SystemDesignPillar {
  number: number;
  slug: string;
  name: string;
  subtitle: string;
  level: string;
  channel: string;
  playlistTitle: string;
  url: string;
  format: SystemDesignFormat;
  angle: string;
  focus: string[];
}

export interface SystemDesignPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const SYSTEM_DESIGN_PILLARS: SystemDesignPillar[] = [
  {
    number: 1,
    slug: "system-design-gaurav-sen",
    name: "System Design Foundations",
    subtitle: "Whiteboard HLD basics · scaling, sharding & consistent hashing",
    level: "Beginner → Intermediate",
    channel: "Gaurav Sen",
    playlistTitle: "System Design Playlist (Gaurav Sen)",
    url: "https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX",
    format: "Playlist",
    angle:
      "Classic whiteboard system design — scaling, load balancing, sharding aur consistent hashing ka strong mental model, bilkul first principles se.",
    focus: [
      "HLD Basics",
      "Scaling",
      "Consistent Hashing",
      "Sharding",
      "Messaging",
    ],
  },
  {
    number: 2,
    slug: "system-design-bytebytego",
    name: "Visual Building Blocks",
    subtitle: "System Design Fundamentals · visual whiteboard explanations",
    level: "Beginner",
    channel: "ByteByteGo",
    playlistTitle: "System Design Fundamentals (ByteByteGo)",
    url: "https://www.youtube.com/playlist?list=PLCRMIe5FDPsd0gVs500xeOewfySTsmEjf",
    format: "Playlist",
    angle:
      "Visual diagrams ke saath databases, caching, queues, load balancers aur real-world architectures ke building blocks.",
    focus: ["Visual Diagrams", "Caching", "Queues", "Databases", "Architecture"],
  },
  {
    number: 3,
    slug: "system-design-concept-coding",
    name: "HLD Patterns & Case Studies",
    subtitle: "High Level Design from Basics to Advanced · Hindi + English",
    level: "Intermediate → Advanced",
    channel: "Concept && Coding (Shrayansh Jain)",
    playlistTitle:
      "High Level Design from Basics to Advanced (Concept && Coding)",
    url: "https://www.youtube.com/playlist?list=PL6W8uoQQ2c63W58rpNFDwdrBnq5G3EfT7",
    format: "Playlist",
    angle:
      "HLD interview patterns aur full case studies — URL shortener, WhatsApp, rate limiter, distributed cache aur microservices patterns, Hindi/English mix me.",
    focus: [
      "HLD Patterns",
      "Case Studies",
      "Microservices",
      "Caching",
      "Rate Limiter",
    ],
  },
  {
    number: 4,
    slug: "system-design-coder-army",
    name: "Hinglish Full Course",
    subtitle: "System Design Full Course · Hinglish basics to advanced",
    level: "Beginner → Intermediate",
    channel: "Coder Army (Aditya Tandon)",
    playlistTitle: "System Design Full Course (Coder Army)",
    url: "https://www.youtube.com/playlist?list=PLQEaRBV9gAFvzp6XhcNFpk1WdOcyVo9qT",
    format: "Playlist",
    angle:
      "Hinglish me structured system design course — basics se advanced tak, college exams aur interviews dono ke liye easy explanations.",
    focus: ["Hinglish", "Full Course", "Fundamentals", "Interview Prep"],
  },
  {
    number: 5,
    slug: "system-design-piyush-garg",
    name: "Practical Architecture",
    subtitle: "System Design Playlist · practical builds & real architectures",
    level: "Beginner → Intermediate",
    channel: "Piyush Garg",
    playlistTitle: "System Design Playlist (Piyush Garg)",
    url: "https://www.youtube.com/playlist?list=PLinedj3B30sBlBWRox2V2tg9QJ2zr4M3o",
    format: "Playlist",
    angle:
      "Backend-focused practical system design — real projects aur architectures ke through scaling, queues, caching aur cloud patterns ko implement karke samjho.",
    focus: ["Practical", "Backend", "Queues", "Scaling", "Cloud"],
  },
  {
    number: 6,
    slug: "system-design-arpit-bhayani",
    name: "Production Depth",
    subtitle: "System Design · database internals & distributed systems",
    level: "Intermediate → Advanced",
    channel: "Arpit Bhayani",
    playlistTitle: "System Design — Asli Engineering (Arpit Bhayani)",
    url: "https://www.youtube.com/playlist?list=PLsdq-3Z1EPT27BuTnJ_trF7BsaTpYLqst",
    format: "Playlist",
    angle:
      "Production engineering ki asli depth — databases, replication, distributed transactions, concurrency aur real systems ke trade-offs, no-fluff explanations.",
    focus: [
      "Production Systems",
      "Databases",
      "Distributed Systems",
      "Concurrency",
      "Trade-offs",
    ],
  },
  {
    number: 7,
    slug: "system-design-keerti-purswani",
    name: "Interview Reasoning",
    subtitle: "System Design Playlist · HLD interview strategy & trade-offs",
    level: "Intermediate → Advanced",
    channel: "Keerti Purswani",
    playlistTitle: "System Design Playlist (Keerti Purswani)",
    url: "https://www.youtube.com/playlist?list=PLliXPok7ZonnZd99TE0Zzn1MZlE4u08GW",
    format: "Playlist",
    angle:
      "Interview-style HLD — requirements se architecture tak structured reasoning, trade-offs explain karna aur interviewer ke questions handle karna.",
    focus: [
      "HLD Interviews",
      "Reasoning",
      "Trade-offs",
      "Networking",
      "Databases",
    ],
  },
  {
    number: 8,
    slug: "system-design-freecodecamp",
    name: "One-Shot Revision",
    subtitle: "Full course · complete system design revision in one video",
    level: "All levels",
    channel: "freeCodeCamp",
    playlistTitle: "System Design for Beginners Course (freeCodeCamp)",
    url: "https://www.youtube.com/watch?v=m8Icp_Cid5o",
    format: "Full Course",
    angle:
      "Ek hi long video me complete system design walkthrough — concepts revise karo, end-to-end design dekho aur interview se pehle quick revision karo.",
    focus: ["One-Shot", "Full Course", "Revision", "End-to-End Design"],
  },
];

export const SYSTEM_DESIGN_PHASES: SystemDesignPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–3",
    title: "Foundations: building blocks & scale",
    summary:
      "Gaurav Sen se first-principles mental model banao aur ByteByteGo se visual building blocks pakdo — load balancers, caching, databases, queues aur scaling ke basics.",
    pillars: [1, 2],
    tasks: [
      "Client-server se shuru karke scaling, load balancing, caching, CDN aur queues ka 1-page mental model banao.",
      "CAP theorem, SQL vs NoSQL aur consistency vs availability ke trade-offs apne words me likho.",
      "Consistent hashing aur sharding ka diagram haath se draw karo.",
      "Ek URL shortener ka basic high-level flow sketch karo — bina details me jaaye.",
    ],
    deliverable:
      "1-page system design building-blocks cheat sheet + URL shortener ka basic architecture sketch.",
  },
  {
    step: "02",
    weeks: "Weeks 4–7",
    title: "HLD patterns & full course in Hinglish",
    summary:
      "Concept && Coding ki HLD playlist se interview patterns aur case studies karo, aur Coder Army ke full course se Hinglish me structured revision.",
    pillars: [3, 4],
    tasks: [
      "HLD vs LLD ka difference aur interview me requirements kaise clarify karte hain — notes banao.",
      "URL shortener, WhatsApp, rate limiter aur distributed cache — 4 case studies ka flow samjho.",
      "Microservices patterns (SAGA, CQRS, API gateway, service discovery) ke use-cases likho.",
      "Coder Army ke full course se topics cross-check karo aur jo miss ho gaya use notes me add karo.",
    ],
    deliverable:
      "4 HLD case-study sheets (requirements → estimation → API → data model → components → trade-offs).",
  },
  {
    step: "03",
    weeks: "Weeks 8–9",
    title: "Practical builds & real architecture",
    summary:
      "Piyush Garg ke practical playlist ke saath concepts ko real backend projects aur architectures se jodo.",
    pillars: [5],
    tasks: [
      "Ek chhota project banao jisme cache, queue aur load balancer ka concept use ho.",
      "Scaling, rate limiting aur event-driven architecture ko real example se map karo.",
      "Project ka architecture diagram aur request flow README me document karo.",
      "GitHub pe push karo aur ek 5-min walkthrough video/notes banao.",
    ],
    deliverable:
      "GitHub repo + architecture diagram + README me scaling aur caching decisions.",
  },
  {
    step: "04",
    weeks: "Weeks 10–12",
    title: "Production depth: databases & distributed systems",
    summary:
      "Arpit Bhayani ki Asli Engineering playlist se database internals, replication, consistency, concurrency aur distributed transactions ki asli depth me jao.",
    pillars: [6],
    tasks: [
      "B+ tree indexing, replication, sharding aur transaction isolation ke notes banao.",
      "2PC vs SAGA, idempotency aur exactly-once delivery ke trade-offs samjho.",
      "3 real production failures/outages ka root-cause analysis likho.",
      "Ek database choose karna ho to kaise decide karoge — decision framework banao.",
    ],
    deliverable:
      "Production notes: database internals + distributed transactions + 3 outage case studies.",
  },
  {
    step: "05",
    weeks: "Weeks 13–14",
    title: "Interview reasoning & trade-offs",
    summary:
      "Keerti Purswani ki playlist se HLD interview ka structured approach, reasoning aur trade-off communication practice karo.",
    pillars: [7],
    tasks: [
      "HLD roadmap follow karke networking, databases, scaling aur end-to-end design ke gaps list karo.",
      "3 system design questions timer laga ke solve karo — 35–45 min each.",
      "Har answer me requirements, estimation, API, data model, components aur trade-offs cover karo.",
      "Ek mock interview lo ya khud ko record karke reasoning clearly explain karna practice karo.",
    ],
    deliverable:
      "3 timed HLD mock answers with trade-off justifications + personal gap checklist.",
  },
  {
    step: "06",
    weeks: "Weeks 15+",
    title: "One-shot revision & interactive roadmap check",
    summary:
      "freeCodeCamp ka one-shot full course complete revision ke liye dekho, aur roadmap.sh ka interactive path use karke apne topics ke gaps close karo.",
    pillars: [8],
    tasks: [
      "freeCodeCamp one-shot course dekho aur key concepts ko apne notes se compare karo.",
      "roadmap.sh/system-design ke boxes tick karke jo topics weak hain unki list banao.",
      "Har weak topic ke liye ek relevant video aur ek diagram banao.",
      "2 full mock system design interviews do aur feedback ke action points fix karo.",
    ],
    deliverable:
      "Final revision checklist + roadmap.sh completion notes + 2 mock interview feedback summaries.",
  },
];

export const SYSTEM_DESIGN_RULES = [
  {
    step: "01",
    title: "Requirements pehle",
    body: "Diagram pe boxes lagane se pehle 5 minute requirements clear karo — scale, users, reads/writes, latency, availability aur constraints likho.",
  },
  {
    step: "02",
    title: "Trade-off likho",
    body: "Koi architecture perfect nahi hota. Har choice ke saath likho kyun chuna — consistency vs availability, SQL vs NoSQL, cache vs DB, sync vs async.",
  },
  {
    step: "03",
    title: "Diagram banao",
    body: "Video dekhna kaafi nahi. Har design ka 1-page architecture diagram banao — components, data flow, bottlenecks aur failure points mark karo.",
  },
  {
    step: "04",
    title: "Mock interview lo",
    body: "Har hafte ek timed design question solve karo. Answer ko loud explain karo aur feedback se next week ka focus fix karo.",
  },
];
