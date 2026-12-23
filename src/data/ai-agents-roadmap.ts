export interface AiAgentsPillar {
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

export interface AiAgentsPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const AI_AGENTS_PILLARS: AiAgentsPillar[] = [
  {
    number: 1,
    slug: "llm-tool-calling-foundations",
    name: "LLM & Tool-Calling Foundations",
    subtitle: "Prompts · Structured outputs · Function calling",
    level: "Beginner",
    channel: "Rohit Negi",
    playlistTitle: "GenAI Full Course (Rohit Negi)",
    url: "https://www.youtube.com/playlist?list=PLd7PleJR_EFfRYiLdagOsv4FczMl1Cxt_",
    angle:
      "Tokenization, context limits, function calling aur deterministic schemas — agent banane se pehle LLM ko control me karo.",
    focus: [
      "Tokenization",
      "Context Limits",
      "Function Calling",
      "Structured Outputs",
      "Schemas",
    ],
  },
  {
    number: 2,
    slug: "knowledge-retrieval-rag",
    name: "Knowledge & Retrieval Layer",
    subtitle: "RAG · Vector pipelines · Reranking",
    level: "Beginner → Intermediate",
    channel: "Krish Naik",
    playlistTitle: "Complete RAG Playlist (Krish Naik)",
    url: "https://www.youtube.com/playlist?list=PLZoTAELRMXVM8Pf4U67L4UuDRgV4TNX9D",
    angle:
      "Chunking, hybrid search, reranking aur hallucination reduction — agent ko apna data sahi tarike se padhna sikhao.",
    focus: [
      "Chunking",
      "Embeddings",
      "Vector Search",
      "Hybrid Search",
      "Reranking",
      "Hallucination Reduction",
    ],
  },
  {
    number: 3,
    slug: "mcp-servers-clients",
    name: "Standard Tool Connectors",
    subtitle: "MCP · servers, clients, auth boundaries",
    level: "Intermediate",
    channel: "theailanguage",
    playlistTitle: "MCP - Model Context Protocol End-To-End Course 2026 (theailanguage)",
    url: "https://www.youtube.com/playlist?list=PL6tW9BrhiPTCDteflzehKS6Cn3a79-iCs",
    angle:
      "Custom MCP servers, auth boundaries aur clean DB/file access — ek hi standard se agent ko tools do.",
    focus: [
      "MCP Servers",
      "MCP Clients",
      "Custom Tools",
      "Auth Boundaries",
      "DB & File Access",
    ],
  },
  {
    number: 4,
    slug: "langgraph-stateful-agents",
    name: "Stateful Graph Execution",
    subtitle: "LangGraph · state machines, checkpoints, retries",
    level: "Intermediate",
    channel: "Krish Naik",
    playlistTitle: "Agentic AI With Langgraph (Krish Naik)",
    url: "https://www.youtube.com/playlist?list=PLZoTAELRMXVPFd7JdvB-rnTb_5V26NYNO",
    angle:
      "State machines, checkpoints, retries aur human-in-the-loop pauses — agent ko predictable aur resumable banao.",
    focus: [
      "LangGraph",
      "State Machines",
      "Checkpoints",
      "Retries",
      "Human-in-the-Loop",
    ],
  },
  {
    number: 5,
    slug: "multi-agent-orchestration",
    name: "Multi-Agent Orchestration",
    subtitle: "AutoGen · CrewAI · planner-executor loops",
    level: "Intermediate → Advanced",
    channel: "Analytics Vidhya",
    playlistTitle:
      "Agentic AI Masterclass: Building Multi-Agent Systems (Analytics Vidhya)",
    url: "https://www.youtube.com/playlist?list=PLdKd-j64gDcDjZgJw6bECfdcTx0YrrSVF",
    angle:
      "Role delegation, planner-executor loops aur kab multi-agent avoid karna chahiye — team of agents ko sahi kaam do.",
    focus: [
      "AutoGen",
      "CrewAI",
      "Role Delegation",
      "Planner-Executor",
      "When Not to Use Multi-Agent",
    ],
  },
  {
    number: 6,
    slug: "end-to-end-agent-builds",
    name: "End-to-End Agent Builds",
    subtitle: "Hindi masterclass · memory, workflows, debugging",
    level: "Intermediate → Advanced",
    channel: "AI Learners India",
    playlistTitle:
      "Building AI Agents Full Masterclass in Hindi (AI Learners India)",
    url: "https://www.youtube.com/playlist?list=PLwdhOAfEpxTaHqf_o0waIy-EPz0PWEvFh",
    angle:
      "Practical workflows, memory wiring aur real-world debugging — zero se ek complete agent khud banao.",
    focus: [
      "Agent Workflows",
      "Memory Wiring",
      "Tool Use",
      "Real-World Debugging",
    ],
  },
  {
    number: 7,
    slug: "production-agent-reliability",
    name: "Production Agent Bootcamps",
    subtitle: "Evals · guardrails · reliability",
    level: "Advanced",
    channel: "DSwithBappy",
    playlistTitle:
      "Complete Agentic AI Course: Build AI Agents & Automate Workflows (DSwithBappy)",
    url: "https://www.youtube.com/playlist?list=PLkz_y24mlSJZ9SFlc9O4Q4Grli5SQDbrB",
    angle:
      "Tracing, cost caps, failure recovery aur shipping agents safely — demo se production tak ka last mile.",
    focus: [
      "Evals",
      "Guardrails",
      "Tracing",
      "Cost Caps",
      "Failure Recovery",
      "Reliability",
    ],
  },
];

export const AI_AGENTS_PHASES: AiAgentsPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "LLM control aur structured output",
    summary:
      "Step 1 (Rohit Negi GenAI) se shuru karo. Tokenization, context limits, function calling aur deterministic schemas ko code me use karo.",
    pillars: [1],
    tasks: [
      "Ek LLM API call karo aur tokenization ko khud inspect karo (tokens vs characters).",
      "Context limit test karo: lamba prompt bhejo aur limit cross hone pe behaviour dekho.",
      "Prompt se strict JSON output nikaalo ek schema (Zod ya Pydantic) ke saath.",
      "Ek function call define karo: LLM tool choose kare, aapka code execute kare.",
    ],
    deliverable:
      "1 small CLI/script that calls an LLM, validates a strict JSON schema and runs one tool call.",
  },
  {
    step: "02",
    weeks: "Weeks 3–4",
    title: "RAG pipeline end-to-end",
    summary:
      "Step 2 (Krish Naik RAG) me chunking, hybrid search, reranking aur hallucination reduction cover karo.",
    pillars: [2],
    tasks: [
      "Apne documents ko chunk karo (size aur overlap test karke best choose karo).",
      "Vector store me embeddings daalo aur top-k retrieval chalao.",
      "Hybrid search (keyword + vector) aur reranker add karo, results compare karo.",
      "10 questions ka test set banao aur grounded answers vs hallucination check karo.",
    ],
    deliverable:
      "RAG pipeline over your own docs + before/after comparison of retrieval and reranking.",
  },
  {
    step: "03",
    weeks: "Weeks 5–6",
    title: "Tools ko MCP se standard banao",
    summary:
      "Step 3 (theailanguage MCP) me custom MCP servers, auth boundaries aur clean DB/file access seekho.",
    pillars: [3],
    tasks: [
      "Ek custom MCP server banao jo 2 tools expose kare (DB query aur file read).",
      "MCP client se server connect karo aur ek LLM agent me tools wire karo.",
      "Auth boundary lagao: tool ka scope aur permissions define karo.",
      "Tool errors aur invalid inputs handle karo bina agent crash kiye.",
    ],
    deliverable:
      "Custom MCP server with 2 scoped tools, connected to an LLM client with auth and error handling.",
  },
  {
    step: "04",
    weeks: "Weeks 7–9",
    title: "LangGraph me stateful agent",
    summary:
      "Step 4 (Krish Naik LangGraph) me state machines, checkpoints, retries aur human-in-the-loop pauses cover karo.",
    pillars: [4],
    tasks: [
      "Ek simple graph banao: router node + tool node + answer node.",
      "State aur checkpoints add karo taaki agent kaam resume kar sake.",
      "Retry logic lagao jab tool fail ho ya LLM galat format de.",
      "Human-in-the-loop pause add karo: risky action pe approval maango.",
    ],
    deliverable:
      "LangGraph agent with checkpoints, retry handling and a human approval step.",
  },
  {
    step: "05",
    weeks: "Weeks 10–11",
    title: "Multi-agent orchestration",
    summary:
      "Step 5 (Analytics Vidhya) me role delegation, planner-executor loops aur kab multi-agent avoid karna chahiye seekho.",
    pillars: [5],
    tasks: [
      "AutoGen ya CrewAI me 2-3 roles wale agents banao (planner, worker, reviewer).",
      "Planner-executor loop test karo aur output quality check karo.",
      "Ek single agent se same task chalao aur token cost + time compare karo.",
      "Likho kab multi-agent fayde me hai aur kab simple single agent behtar hai.",
    ],
    deliverable:
      "Multi-agent demo + 1-page note comparing multi-agent vs single agent on cost, time and quality.",
  },
  {
    step: "06",
    weeks: "Weeks 12–13",
    title: "Ek complete agent build karo",
    summary:
      "Step 6 (AI Learners India masterclass) me practical workflows, memory wiring aur real-world debugging cover karo.",
    pillars: [6],
    tasks: [
      "Ek real problem choose karo (research assistant, support bot ya data helper).",
      "Memory add karo: short-term chat history aur long-term notes store.",
      "Workflow banao: input → plan → tools → verify → final answer.",
      "Errors debug karo: logs padho, prompt aur tool descriptions improve karo.",
    ],
    deliverable:
      "1 complete working agent with memory, tools and a clear workflow README.",
  },
  {
    step: "07",
    weeks: "Weeks 14+",
    title: "Production pe safely ship karo",
    summary:
      "Step 7 (DSwithBappy agentic bootcamp) me tracing, cost caps, failure recovery aur safe shipping cover karo.",
    pillars: [7],
    tasks: [
      "Tracing add karo: har LLM call, tool call aur cost log ho.",
      "Cost cap lagao: per request aur per user limit.",
      "Eval set banao aur guardrails add karo (PII, prompt injection, risky actions).",
      "Failure recovery test karo: tool down ho ya timeout ho to agent gracefully handle kare.",
    ],
    deliverable:
      "Deployed agent API with tracing, cost caps, guardrails and an eval report.",
  },
];

export const AI_AGENTS_RULES = [
  {
    step: "01",
    title: "Schema pehle, prompt baad me",
    body: "Har LLM output ko strict schema se validate karo. Free-text output pe agent kabhi mat banao.",
  },
  {
    step: "02",
    title: "Tools ko chhota rakho",
    body: "Har tool ka ek clear kaam aur clear permission ho. Zyada tools se agent confuse hota hai aur security risk badhta hai.",
  },
  {
    step: "03",
    title: "Har call trace karo",
    body: "Prompt, tool call, output, latency aur cost log karo. Bina logs ke agent debug karna guess work hai.",
  },
  {
    step: "04",
    title: "Eval set banao",
    body: "10-20 real tasks ka test set banao. Har change ke baad usi pe check karo — prompt tweak se pata chale ki sudhar hua ya nahi.",
  },
];
