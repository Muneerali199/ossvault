export interface BackendPillar {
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

export interface BackendPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const BACKEND_PILLARS: BackendPillar[] = [
  {
    number: 1,
    slug: "first-principles",
    name: "Backend First Principles",
    subtitle: "HTTP, DNS, Routing, Auth, Queues",
    level: "Beginner",
    channel: "Sriniously",
    playlistTitle: "Backend from first principles",
    url: "https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1",
    angle:
      "Framework se pehle dimaag kholne wala — request server tak kaise jaati hai, kyun jaati hai.",
    focus: ["HTTP", "DNS", "Routing", "Auth", "Queues"],
  },
  {
    number: 2,
    slug: "node-express-mongodb",
    name: "Core Node.js + Express + MongoDB",
    subtitle: "Hands-on Build",
    level: "Beginner → Intermediate",
    channel: "Sheryians Coding School",
    playlistTitle:
      "Master Backend Development Series | NodeJS | MongoDB | Express JS",
    url: "https://www.youtube.com/playlist?list=PLbtI3_MArDOkXRLxdMt1NOMtCS-84ibHH",
    angle:
      "Zero se REST APIs, middleware, sessions, cookies aur real CRUD app.",
    focus: [
      "Node.js",
      "Express",
      "REST APIs",
      "Middleware",
      "MongoDB",
      "Sessions & Cookies",
    ],
  },
  {
    number: 3,
    slug: "java-backend",
    name: "Enterprise Stack",
    subtitle: "Java Backend Alternative",
    level: "Intermediate",
    channel: "Hum aur Code",
    playlistTitle: "Java Backend Developer Full Course 2026",
    url: "https://www.youtube.com/playlist?list=PLq0IPBF63Mw3fI4qcB6OwAJ50viUQoR9y",
    angle:
      "JS se alag track — college placements, OOP, exception handling, JDBC aur SQL.",
    focus: ["Java", "OOP", "Exception Handling", "JDBC", "SQL", "Placements"],
  },
  {
    number: 4,
    slug: "production-clone",
    name: "Production Real-World Clone",
    subtitle: "Microservices + Kafka + Redis + Docker + Razorpay",
    level: "Advanced",
    channel: "designKarle - System Design By Shivam Tiwari",
    playlistTitle:
      "IRCTC Backend with Node.js, PostgreSQL, Kafka, Docker, Redis, Elastic Search & Razorpay",
    url: "https://www.youtube.com/playlist?list=PLhNPruYZ0mVOF-poB1cDcU8ICktc_ehxs",
    angle:
      "Toy app nahi — real ticket-booking architecture, Docker Compose, OTP, aur payments.",
    focus: [
      "Node.js",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Docker",
      "Elasticsearch",
      "Razorpay",
    ],
  },
  {
    number: 5,
    slug: "system-design-scaling",
    name: "System Design & Scaling",
    subtitle: "HLD, Kafka, SSL, Auth Internals",
    level: "Intermediate → Advanced",
    channel: "Rohit Negi",
    playlistTitle: "System Design Full Course",
    url: "https://www.youtube.com/playlist?list=PLd7PleJR_EFf4WljrxcmHZaw2LhMhhuCG",
    angle:
      "Interview-ready concepts — SSH, JWT, SSL/TLS, Docker, Kafka, aur High-Level Design.",
    focus: ["SSH", "JWT", "SSL/TLS", "Docker", "Kafka", "HLD"],
  },
  {
    number: 6,
    slug: "production-architecture",
    name: "Pure Production Architecture",
    subtitle: "Classic HLD Playlist",
    level: "All levels",
    channel: "Gaurav Sen",
    playlistTitle: "System Design Playlist",
    url: "https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX",
    angle:
      "Globally famous system design breakdowns — load balancing, sharding, caching, CDN.",
    focus: ["Load Balancing", "Sharding", "Caching", "CDN", "HLD"],
  },
  {
    number: 7,
    slug: "interview-revision",
    name: "Rapid Interview Revision",
    subtitle: "50 Core Backend Concepts",
    level: "Revision",
    channel: "Learn Code With Durgesh",
    playlistTitle:
      "50 Backend Concepts | Backend System Design and Interview Preparation",
    url: "https://www.youtube.com/playlist?list=PL0zysOflRCelEgoXpARFjrMFJD7chtnQY",
    angle:
      "Bite-sized interview cheat-sheet — jo cheezein last-minute revision mein kaam aati hain.",
    focus: ["50 Concepts", "Revision", "Interview Prep"],
  },
];

export const BACKEND_PHASES: BackendPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "Foundations: how the web actually works",
    summary:
      "Start with Pillar 1 before touching Express. Jab tak request ka safar clear nahi hai, har framework magic lagega.",
    pillars: [1],
    tasks: [
      "Ek URL type karne se request server tak kaise pahunchti hai — DNS, TCP/TLS, HTTP, routing trace karo.",
      "HTTP methods, status codes, headers, cookies aur sessions ko real requests me dekho.",
      "Session vs token/JWT ka difference aur queues kahan use hote hain, yeh samjho.",
      "Node ke built-in http module se ek chhota server banao — bina kisi framework ke.",
    ],
    deliverable:
      "Hand-written HTTP server + apne words me 1-page request lifecycle notes.",
  },
  {
    step: "02",
    weeks: "Weeks 3–6",
    title: "Build real REST APIs with Node, Express & MongoDB",
    summary:
      "Ab Pillar 2 se hands-on shuru. Har video ke baad code likho — sirf dekhna kaafi nahi hai.",
    pillars: [2],
    tasks: [
      "Express project structure, routes, controllers, middleware aur error handling.",
      "MongoDB schemas, CRUD endpoints aur request validation.",
      "Signup → login → protected routes tak sessions, cookies aur auth implement karo.",
      "Postman/Insomnia se API test karo aur live deploy karo.",
    ],
    deliverable:
      "Deployed REST API (notes app ya URL shortener) — auth, CRUD, MongoDB aur clean error responses ke saath.",
  },
  {
    step: "03",
    weeks: "Weeks 7–10",
    title: "Ship a production-grade clone",
    summary:
      "Pillar 4 me toy app nahi banta — tickets, payments, queues aur search wala real architecture banta hai.",
    pillars: [4],
    tasks: [
      "Microservices split, PostgreSQL schema design aur Docker Compose setup.",
      "Redis caching, Kafka queue aur Elasticsearch search integrate karo.",
      "OTP verification aur Razorpay payment flow end-to-end wire karo.",
      "Apne service ko load test karo aur bottlenecks note karo.",
    ],
    deliverable:
      "Ticket-booking backend jo ek command (docker compose up) me chale — queue, cache, search aur payments ke saath.",
  },
  {
    step: "04",
    weeks: "Weeks 11–13",
    title: "System design & scaling",
    summary:
      "Pillars 5 aur 6 ko saath padho: pehle concepts (JWT, SSL/TLS, Kafka, HLD), phir Gaurav Sen ke classic breakdowns.",
    pillars: [5, 6],
    tasks: [
      "JWT, SSL/TLS, SSH, Docker aur Kafka ke internals revise karo.",
      "Load balancing, sharding, caching, CDN aur HLD patterns samjho.",
      "Gaurav Sen ke architectures ko apne words me diagram bana ke summarize karo.",
      "Apne Phase 3 project ka scaling plan likho.",
    ],
    deliverable:
      "2-page architecture doc: aapka Phase 3 app 50k users pe kaise scale karega (cache, queue, DB, CDN).",
  },
  {
    step: "05",
    weeks: "Optional · parallel",
    title: "Enterprise track: Java backend",
    summary:
      "Sirf tab karo jab college placements ya Java stack target ho. JS track chalte hue Pillar 3 parallel me complete karo.",
    pillars: [3],
    optional: true,
    tasks: [
      "Java basics, OOP, collections aur exception handling.",
      "JDBC + SQL — queries, joins aur transactions.",
      "Ek Java + SQL CRUD project banao.",
    ],
    deliverable:
      "Java + SQL CRUD app aur OOP notes — placement interviews ke liye ready.",
  },
  {
    step: "06",
    weeks: "Week 14+",
    title: "Interview revision & portfolio polish",
    summary:
      "Pillar 7 ko last-minute revision ke liye bachao, aur apna best project portfolio-ready banao.",
    pillars: [7],
    tasks: [
      "50 backend concepts ka rapid revision karo.",
      "Har concept ka 2-line answer + ek chhota diagram banao.",
      "Phase 3 project ko README, architecture diagram aur live link ke saath polish karo.",
      "Ek mock interview do aur feedback note karo.",
    ],
    deliverable:
      "Revision cheat-sheet + deployed portfolio project + mock interview notes.",
  },
];

export const BACKEND_RULES = [
  {
    step: "01",
    title: "Build > binge",
    body: "Har playlist ke baad code likho. 1 hour video, 2 hour code — tutorial hell se bahar nikalne ka sirf yahi rasta hai.",
  },
  {
    step: "02",
    title: "Deploy every phase",
    body: "Phase 2 ke baad har deliverable GitHub pe push karo aur live URL pe deploy karo. Recruiter code se zyada live app dekhta hai.",
  },
  {
    step: "03",
    title: "Java optional hai",
    body: "Placements target hain to Pillar 3 parallel chalao. Warna skip karke Pillar 4 aur system design pe focus karo.",
  },
  {
    step: "04",
    title: "Revise last week",
    body: "Pillar 7 ke 50 concepts ko flashcards me badlo aur interview se ek hafta pehle daily 20 minute revise karo.",
  },
];
