export interface AiAutomationPillar {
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

export interface AiAutomationPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const AI_AUTOMATION_PILLARS: AiAutomationPillar[] = [
  {
    number: 1,
    slug: "visual-workflow-basics",
    name: "Visual Workflow Basics",
    subtitle: "Triggers · Webhooks & APIs · JSON mapping",
    level: "Beginner",
    channel: "Masters of AI & Automation",
    playlistTitle: "Zapier 101 (Masters of AI & Automation)",
    url: "https://www.youtube.com/playlist?list=PLcFpLbKfavFwFmQj8rPlVFFRrcKApYl7X",
    angle:
      "App-to-app triggers, webhooks aur JSON mapping — no-code automation ka clean mental model.",
    focus: ["Triggers", "Webhooks", "APIs", "JSON Mapping", "No-Code"],
  },
  {
    number: 2,
    slug: "visual-ai-automation-builder",
    name: "Visual AI Automation Builder",
    subtitle: "Nodes · Loops · Routers & error handling",
    level: "Beginner → Intermediate",
    channel: "Musharaf Khan",
    playlistTitle:
      "Learn Full Course on Make.com AI Automation in Hindi & Urdu (2025) (Musharaf Khan)",
    url: "https://www.youtube.com/playlist?list=PLEnL96TUuJ_T7DFYx7bYlfWKDXRzDlvuo",
    angle:
      "Make.com ke multi-branch routers, data formatting aur error handling — client-ready automations banane ke liye.",
    focus: ["Make.com", "Nodes", "Loops", "Routers", "Error Handling"],
  },
  {
    number: 3,
    slug: "self-hosted-n8n-foundations",
    name: "Self-Hosted Workflow Engine",
    subtitle: "n8n foundations · credentials, HTTP nodes, zero lock-in",
    level: "Beginner → Intermediate",
    channel: "n8n",
    playlistTitle: "n8n Beginner course (n8n)",
    url: "https://www.youtube.com/playlist?list=PLlET0GsrLUL59YbxstZE71WszP3pVnZfI",
    angle:
      "Apna workflow engine khud host karo — credentials pe control, custom HTTP nodes aur zero lock-in pipelines.",
    focus: ["n8n", "Self-Hosted", "Credentials", "HTTP Nodes", "Zero Lock-In"],
  },
  {
    number: 4,
    slug: "end-to-end-automation-mastery",
    name: "End-to-End Automation Mastery",
    subtitle: "Monetization · production workflows · agency delivery",
    level: "Intermediate → Advanced",
    channel: "The Techzeen",
    playlistTitle:
      "n8n AI Automation Mastery: Zero to Job-Ready AI Automation Expert (2026) (The Techzeen)",
    url: "https://www.youtube.com/playlist?list=PL5OhSdfH4uDvUeV9hOqg1XEl3IPMyteZu",
    angle:
      "Real-world business workflows, webhooks aur freelance/agency delivery patterns — job-ready banne ke liye.",
    focus: [
      "Business Workflows",
      "Webhooks",
      "Freelancing",
      "Agency Delivery",
      "AI Automation",
    ],
  },
  {
    number: 5,
    slug: "mcp-tool-context-layer",
    name: "Tool & Context Layer",
    subtitle: "MCP — Model Context Protocol, clean tool connections",
    level: "Intermediate",
    channel: "CampusX",
    playlistTitle: "Model Context Protocol (CampusX)",
    url: "https://www.youtube.com/playlist?list=PLKnIA16_Rmva_oZ9F4ayUu9qcWgF7Fyc0",
    angle:
      "Models ko live files, databases aur external tools se standard, clean tareeke se connect karna.",
    focus: ["MCP", "Model Context Protocol", "Tools", "Context", "Integrations"],
  },
  {
    number: 6,
    slug: "stateful-multi-agent-systems",
    name: "Stateful Multi-Agent Systems",
    subtitle: "LangGraph · memory, retries, human-in-the-loop",
    level: "Intermediate → Advanced",
    channel: "CampusX",
    playlistTitle: "Agentic AI using LangGraph (CampusX)",
    url: "https://www.youtube.com/playlist?list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL",
    angle:
      "Memory, retries, human-in-the-loop approvals aur graph-based agent execution — stateful agents ke liye.",
    focus: [
      "LangGraph",
      "Memory",
      "Retries",
      "Human-in-the-Loop",
      "Multi-Agent",
    ],
  },
  {
    number: 7,
    slug: "production-agentic-architecture",
    name: "Production Agentic Architecture",
    subtitle: "System design for AI · guardrails, evals, latency",
    level: "Advanced",
    channel: "Piyush Garg",
    playlistTitle:
      "Master Agentic AI, Agentic Workflows, and Generative AI (Piyush Garg)",
    url: "https://www.youtube.com/playlist?list=PLinedj3B30sCzJnjhtEZBpKGtC1Xk7z5Z",
    angle:
      "Guardrails, evals, latency control aur shippable agentic products ka system design.",
    focus: ["Guardrails", "Evals", "Latency", "Agentic Architecture", "Production"],
  },
];

export const AI_AUTOMATION_PHASES: AiAutomationPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "Build the workflow mental model",
    summary:
      "Step 1 se shuru karo. Trigger, action, webhook aur JSON mapping ka clear picture bane — tabhi baaki tools aasan lagenge.",
    pillars: [1],
    tasks: [
      "Ek app-to-app automation banao: trigger → action → result, step by step note karo.",
      "Webhook ko Postman ya curl se hit karo aur JSON payload ka structure samjho.",
      "JSON mapping practice karo: ek app ka field doosre app ke field me map karo.",
      "3 daily kaam choose karo (email, form, report) jinhe automate karna hai.",
    ],
    deliverable:
      "3 working no-code automations + trigger, webhook aur API ke 1-page notes.",
  },
  {
    step: "02",
    weeks: "Weeks 3–4",
    title: "Visual builder: nodes, loops & errors",
    summary:
      "Step 2 (Make.com) me multi-branch routers, loops aur error handling seekho — automation ko client-ready banao.",
    pillars: [2],
    tasks: [
      "Make.com free account banao aur ek 2-step scenario run karo.",
      "Router se 2 branches banao — condition ke hisaab se data alag route karo.",
      "Iterator aur aggregator se list data ko loop karo.",
      "Error handler lagao: retry aur fallback route set karo.",
    ],
    deliverable:
      "2 multi-branch Make scenarios with routers, loops aur error handling.",
  },
  {
    step: "03",
    weeks: "Weeks 5–6",
    title: "Own your engine with n8n",
    summary:
      "Step 3 (n8n) me apna self-hosted workflow engine chalao — credentials aur custom HTTP nodes pe full control lo.",
    pillars: [3],
    tasks: [
      "Docker se n8n locally run karo aur ek workflow save karo.",
      "Credentials aur triggers set karo (schedule, webhook, manual).",
      "HTTP Request node se ek external API call karo aur response ko transform karo.",
      "Apne phase 1 ke 3 automations me se ek n8n me rebuild karo.",
    ],
    deliverable:
      "Self-hosted n8n instance + 2 exported workflow JSON files, GitHub pe push.",
  },
  {
    step: "04",
    weeks: "Weeks 7–8",
    title: "Production workflows & monetization",
    summary:
      "Step 4 (The Techzeen) me real business workflows, webhooks aur freelance/agency delivery patterns seekho.",
    pillars: [4],
    tasks: [
      "Ek business use case choose karo: lead capture, support triage ya content pipeline.",
      "AI step add karo: prompt se summarize, classify ya draft karwao.",
      "Workflow ko webhook pe expose karo aur ek client-facing demo banao.",
      "Pricing sheet banao: setup cost, monthly fee, maintenance scope.",
    ],
    deliverable:
      "1 client-ready workflow + demo recording + 1-page pricing and scope sheet.",
  },
  {
    step: "05",
    weeks: "Weeks 9–10",
    title: "Give agents tools with MCP",
    summary:
      "Step 5 (CampusX) me Model Context Protocol seekho — models ko files, databases aur external tools se connect karo.",
    pillars: [5],
    tasks: [
      "MCP client aur server ka architecture diagram banao.",
      "Ek MCP server chalao jo local files ya database read kare.",
      "Model ko MCP tools se connect karke ek real query chalao.",
      "Perfect setup notes likho: tool, resource aur prompt ka role.",
    ],
    deliverable:
      "MCP server connecting a model to local files/DB + setup README.",
  },
  {
    step: "06",
    weeks: "Weeks 11–12",
    title: "Stateful agents with LangGraph",
    summary:
      "Step 6 (CampusX) me graph-based agent execution, memory, retries aur human-in-the-loop approvals seekho.",
    pillars: [6],
    tasks: [
      "LangGraph me ek stateful graph banao: nodes, edges aur shared state.",
      "Agent me memory add karo — multi-turn conversation yaad rakhe.",
      "Retry path aur human approval node add karo.",
      "Failures simulate karo aur errors ko gracefully handle karao.",
    ],
    deliverable:
      "LangGraph agent with memory, retry path and human-in-the-loop approval node.",
  },
  {
    step: "07",
    weeks: "Week 13+",
    title: "Ship production agentic architecture",
    summary:
      "Step 7 (Piyush Garg) me guardrails, evals, latency control aur shippable agentic products ka system design cover karo.",
    pillars: [7],
    tasks: [
      "Ek capstone agent banao jo phase 5 ke MCP tools use kare.",
      "Guardrails add karo: input validation, tool limits, output checks.",
      "Eval set likho (10 test cases) aur pass rate measure karo.",
      "Latency profile karo aur sabse slow step optimize karo.",
    ],
    deliverable:
      "Capstone agent with guardrails, 10-case eval report and latency notes.",
  },
];

export const AI_AUTOMATION_RULES = [
  {
    step: "01",
    title: "Automate your own work first",
    body: "Apne repeated kaam pehle automate karo — reports, inbox triage, form replies. Real use case se sabse zyada seekhoge.",
  },
  {
    step: "02",
    title: "Ek trigger, ek action",
    body: "Pehle chhota workflow chalao: ek trigger, ek action. Kaam kare tab hi branches, loops aur AI steps add karo.",
  },
  {
    step: "03",
    title: "Don't skip error handling",
    body: "Har workflow me retry, fallback aur logs lagao. Client ke saamne automation tabhi tikegi jab failures handle ho.",
  },
  {
    step: "04",
    title: "Client-ready deliverable",
    body: "Har workflow ke saath README, ek short demo video aur pricing/scope sheet banao. Yahi freelancing ko real banata hai.",
  },
];
