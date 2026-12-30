// Generated summary for the navbar and footer client bundles.
// Source of truth: src/data/tools.ts and src/data/resources.ts.
// Regenerate after catalog or course changes so the shared nav stays small.

export interface NavToolSummary {
  slug: string;
  name: string;
  tagline: string;
  licenseType: string;
  websiteUrl: string;
}

export interface NavSwapSummary {
  slug: string;
  paidName: string;
  monthlyCostInr: number;
  swap: { slug: string; name: string };
}

export interface NavTrackSummary {
  slug: string;
  name: string;
  courseCount: number;
  roadmapLabel: string;
}

export interface NavResourceItem {
  name: string;
  url: string;
  offer: string;
  tag?: string;
}

export const NAV_COUNTS = {
  tools: 408,
  paidTools: 112,
  chinaGems: 25,
  freeCourses: 207,
  tracks: 14,
  roadmaps: 18,
  freeApis: 28,
  freeGpu: 9,
};

export const NAV_TOOLS: Record<string, NavToolSummary> = {
  "ollama": {
    "slug": "ollama",
    "name": "Ollama",
    "tagline": "Run Llama, Mistral, Qwen and 100+ open LLMs locally with one command.",
    "licenseType": "MIT",
    "websiteUrl": "https://ollama.com"
  },
  "lm-studio": {
    "slug": "lm-studio",
    "name": "LM Studio",
    "tagline": "Desktop GUI to discover, download and chat with local LLMs on Mac/Windows/Linux.",
    "licenseType": "Proprietary (free)",
    "websiteUrl": "https://lmstudio.ai"
  },
  "jan": {
    "slug": "jan",
    "name": "Jan",
    "tagline": "Open-source ChatGPT alternative that runs 100% offline on your desktop.",
    "licenseType": "AGPL-3.0",
    "websiteUrl": "https://jan.ai"
  },
  "gpt4all": {
    "slug": "gpt4all",
    "name": "GPT4All",
    "tagline": "Run open-source LLMs locally on any CPU — no GPU, no cloud, no API keys.",
    "licenseType": "MIT",
    "websiteUrl": "https://gpt4all.io"
  },
  "anythingllm": {
    "slug": "anythingllm",
    "name": "AnythingLLM",
    "tagline": "All-in-one AI desktop app: chat with docs, agents, and multiple LLM providers.",
    "licenseType": "MIT",
    "websiteUrl": "https://anythingllm.com"
  },
  "privategpt": {
    "slug": "privategpt",
    "name": "PrivateGPT",
    "tagline": "Chat with your documents 100% privately — no data leaves your machine.",
    "licenseType": "Apache-2.0",
    "websiteUrl": "https://privategpt.dev"
  },
  "localai": {
    "slug": "localai",
    "name": "LocalAI",
    "tagline": "OpenAI-compatible local API — run any model on CPU/GPU without internet.",
    "licenseType": "MIT",
    "websiteUrl": "https://localai.io"
  },
  "perplexica": {
    "slug": "perplexica",
    "name": "Perplexica",
    "tagline": "Open-source AI-powered search engine — Perplexity alternative you self-host.",
    "licenseType": "MIT",
    "websiteUrl": "https://github.com/ItzCrazyKns/Perplexica"
  },
  "continue-dev": {
    "slug": "continue-dev",
    "name": "Continue.dev",
    "tagline": "Open-source AI code assistant inside VS Code & JetBrains (BYO model).",
    "licenseType": "Apache-2.0",
    "websiteUrl": "https://continue.dev"
  },
  "aider": {
    "slug": "aider",
    "name": "Aider",
    "tagline": "Git-native CLI pair programmer that edits multi-file repos and auto-commits.",
    "licenseType": "Apache-2.0",
    "websiteUrl": "https://aider.chat"
  },
  "openhands": {
    "slug": "openhands",
    "name": "OpenHands",
    "tagline": "Autonomous open-source software engineering agent that edits, tests & ships PRs.",
    "licenseType": "MIT",
    "websiteUrl": "https://all-hands.dev"
  },
  "cline": {
    "slug": "cline",
    "name": "Cline",
    "tagline": "Autonomous VS Code coding agent with terminal control, MCP & browser testing.",
    "licenseType": "Apache-2.0",
    "websiteUrl": "https://cline.bot"
  },
  "opencode": {
    "slug": "opencode",
    "name": "OpenCode",
    "tagline": "Terminal-first AI coding agent with Plan/Build split mode and 75+ LLM providers.",
    "licenseType": "MIT",
    "websiteUrl": "https://opencode.ai"
  },
  "tabby": {
    "slug": "tabby",
    "name": "TabbyML",
    "tagline": "Self-hosted AI coding assistant with VS Code & JetBrains plugins.",
    "licenseType": "Apache-2.0",
    "websiteUrl": "https://tabby.tabbyml.com"
  }
};

export const NAV_SWAPS: Record<string, NavSwapSummary> = {
  "cursor-pro": {
    "slug": "cursor-pro",
    "paidName": "Cursor Pro",
    "monthlyCostInr": 1650,
    "swap": {
      "slug": "continue-dev",
      "name": "Continue.dev"
    }
  },
  "github-copilot": {
    "slug": "github-copilot",
    "paidName": "GitHub Copilot",
    "monthlyCostInr": 850,
    "swap": {
      "slug": "continue-dev",
      "name": "Continue.dev"
    }
  },
  "postman": {
    "slug": "postman",
    "paidName": "Postman",
    "monthlyCostInr": 1200,
    "swap": {
      "slug": "hoppscotch",
      "name": "Hoppscotch"
    }
  },
  "vercel-pro": {
    "slug": "vercel-pro",
    "paidName": "Vercel Pro",
    "monthlyCostInr": 1650,
    "swap": {
      "slug": "coolify",
      "name": "Coolify"
    }
  },
  "openai-api": {
    "slug": "openai-api",
    "paidName": "OpenAI API",
    "monthlyCostInr": 2000,
    "swap": {
      "slug": "fastgpt",
      "name": "FastGPT"
    }
  },
  "sentry": {
    "slug": "sentry",
    "paidName": "Sentry",
    "monthlyCostInr": 2200,
    "swap": {
      "slug": "glitchtip",
      "name": "GlitchTip"
    }
  },
  "playwright-ai": {
    "slug": "playwright-ai",
    "paidName": "Playwright AI Test",
    "monthlyCostInr": 2500,
    "swap": {
      "slug": "midscene",
      "name": "MidScene.js"
    }
  },
  "canva-pro": {
    "slug": "canva-pro",
    "paidName": "Canva Pro",
    "monthlyCostInr": 1000,
    "swap": {
      "slug": "penpot",
      "name": "Penpot"
    }
  },
  "adobe-photoshop": {
    "slug": "adobe-photoshop",
    "paidName": "Adobe Photoshop",
    "monthlyCostInr": 1750,
    "swap": {
      "slug": "gimp",
      "name": "GIMP"
    }
  },
  "adobe-illustrator": {
    "slug": "adobe-illustrator",
    "paidName": "Adobe Illustrator",
    "monthlyCostInr": 1750,
    "swap": {
      "slug": "inkscape",
      "name": "Inkscape"
    }
  },
  "adobe-premiere": {
    "slug": "adobe-premiere",
    "paidName": "Adobe Premiere Pro",
    "monthlyCostInr": 1750,
    "swap": {
      "slug": "kdenlive",
      "name": "Kdenlive"
    }
  },
  "figma-pro": {
    "slug": "figma-pro",
    "paidName": "Figma Pro",
    "monthlyCostInr": 1250,
    "swap": {
      "slug": "penpot",
      "name": "Penpot"
    }
  },
  "sketch": {
    "slug": "sketch",
    "paidName": "Sketch",
    "monthlyCostInr": 1000,
    "swap": {
      "slug": "penpot",
      "name": "Penpot"
    }
  },
  "capcut-pro": {
    "slug": "capcut-pro",
    "paidName": "CapCut Pro",
    "monthlyCostInr": 700,
    "swap": {
      "slug": "shotcut",
      "name": "Shotcut"
    }
  },
  "notion-plus": {
    "slug": "notion-plus",
    "paidName": "Notion Plus",
    "monthlyCostInr": 850,
    "swap": {
      "slug": "affine",
      "name": "AFFiNE"
    }
  },
  "linear": {
    "slug": "linear",
    "paidName": "Linear",
    "monthlyCostInr": 650,
    "swap": {
      "slug": "plane",
      "name": "Plane"
    }
  },
  "slack-pro": {
    "slug": "slack-pro",
    "paidName": "Slack Pro",
    "monthlyCostInr": 700,
    "swap": {
      "slug": "mattermost",
      "name": "Mattermost"
    }
  },
  "zoom-pro": {
    "slug": "zoom-pro",
    "paidName": "Zoom Pro",
    "monthlyCostInr": 1200,
    "swap": {
      "slug": "jitsi-meet",
      "name": "Jitsi Meet"
    }
  },
  "trello": {
    "slug": "trello",
    "paidName": "Trello",
    "monthlyCostInr": 850,
    "swap": {
      "slug": "planka",
      "name": "Planka"
    }
  },
  "miro": {
    "slug": "miro",
    "paidName": "Miro",
    "monthlyCostInr": 800,
    "swap": {
      "slug": "excalidraw",
      "name": "Excalidraw"
    }
  },
  "microsoft-365": {
    "slug": "microsoft-365",
    "paidName": "Microsoft 365",
    "monthlyCostInr": 700,
    "swap": {
      "slug": "libreoffice",
      "name": "LibreOffice"
    }
  },
  "google-workspace": {
    "slug": "google-workspace",
    "paidName": "Google Workspace",
    "monthlyCostInr": 1150,
    "swap": {
      "slug": "onlyoffice",
      "name": "ONLYOFFICE Docs"
    }
  },
  "datadog": {
    "slug": "datadog",
    "paidName": "Datadog APM",
    "monthlyCostInr": 3500,
    "swap": {
      "slug": "signoz",
      "name": "SigNoz"
    }
  },
  "tableau-ai": {
    "slug": "tableau-ai",
    "paidName": "Tableau / BI AI",
    "monthlyCostInr": 3000,
    "swap": {
      "slug": "db-gpt",
      "name": "DB-GPT"
    }
  },
  "mailchimp": {
    "slug": "mailchimp",
    "paidName": "Mailchimp",
    "monthlyCostInr": 1300,
    "swap": {
      "slug": "listmonk",
      "name": "Listmonk"
    }
  },
  "hubspot": {
    "slug": "hubspot",
    "paidName": "HubSpot Marketing",
    "monthlyCostInr": 3500,
    "swap": {
      "slug": "mautic",
      "name": "Mautic"
    }
  },
  "salesforce": {
    "slug": "salesforce",
    "paidName": "Salesforce",
    "monthlyCostInr": 3500,
    "swap": {
      "slug": "twenty-crm",
      "name": "Twenty CRM"
    }
  },
  "zendesk": {
    "slug": "zendesk",
    "paidName": "Zendesk",
    "monthlyCostInr": 3200,
    "swap": {
      "slug": "zammad",
      "name": "Zammad"
    }
  },
  "chatgpt-plus": {
    "slug": "chatgpt-plus",
    "paidName": "ChatGPT Plus",
    "monthlyCostInr": 1900,
    "swap": {
      "slug": "open-webui",
      "name": "Open WebUI"
    }
  },
  "midjourney": {
    "slug": "midjourney",
    "paidName": "Midjourney",
    "monthlyCostInr": 850,
    "swap": {
      "slug": "comfyui",
      "name": "ComfyUI"
    }
  }
};

export const NAV_TRACKS: NavTrackSummary[] = [
  {
    "slug": "web-dev",
    "name": "Web Development",
    "courseCount": 13,
    "roadmapLabel": "Full Stack roadmap"
  },
  {
    "slug": "frontend",
    "name": "Frontend Development",
    "courseCount": 19,
    "roadmapLabel": "Frontend roadmap & playlists"
  },
  {
    "slug": "javascript",
    "name": "JavaScript & React",
    "courseCount": 13,
    "roadmapLabel": "Frontend roadmap"
  },
  {
    "slug": "backend",
    "name": "Backend Development",
    "courseCount": 14,
    "roadmapLabel": "Backend roadmap"
  },
  {
    "slug": "python",
    "name": "Python",
    "courseCount": 13,
    "roadmapLabel": "Python roadmap"
  },
  {
    "slug": "dsa",
    "name": "DSA & Interviews",
    "courseCount": 15,
    "roadmapLabel": "DSA roadmap"
  },
  {
    "slug": "ai-ml",
    "name": "AI & Machine Learning",
    "courseCount": 15,
    "roadmapLabel": "AI Engineer roadmap"
  },
  {
    "slug": "data",
    "name": "Data & SQL",
    "courseCount": 14,
    "roadmapLabel": "Data Analyst roadmap"
  },
  {
    "slug": "devops",
    "name": "DevOps & Cloud",
    "courseCount": 14,
    "roadmapLabel": "DevOps roadmap"
  },
  {
    "slug": "cyber",
    "name": "Cybersecurity",
    "courseCount": 13,
    "roadmapLabel": "Cyber Security roadmap"
  },
  {
    "slug": "mobile",
    "name": "Mobile Apps",
    "courseCount": 13,
    "roadmapLabel": "Android roadmap"
  },
  {
    "slug": "design",
    "name": "UI/UX & Design",
    "courseCount": 23,
    "roadmapLabel": "UI/UX roadmap & playlists"
  },
  {
    "slug": "git",
    "name": "Git & Open Source",
    "courseCount": 14,
    "roadmapLabel": "Git & GitHub guide"
  },
  {
    "slug": "cs",
    "name": "CS & System Design",
    "courseCount": 14,
    "roadmapLabel": "System Design roadmap"
  }
];

export const NAV_ROADMAPS: Array<{ label: string; url: string }> = [
  {
    "label": "Frontend",
    "url": "/frontend"
  },
  {
    "label": "Backend",
    "url": "/backend"
  },
  {
    "label": "Networking",
    "url": "/networking"
  },
  {
    "label": "System Design",
    "url": "/system-design"
  },
  {
    "label": "OOP & LLD",
    "url": "/oops"
  },
  {
    "label": "Product Manager",
    "url": "/product-manager"
  },
  {
    "label": "AI Automation",
    "url": "/ai-automation"
  },
  {
    "label": "AI / ML",
    "url": "/ai-ml"
  },
  {
    "label": "AI Agents",
    "url": "/ai-agents"
  },
  {
    "label": "Full Stack",
    "url": "https://roadmap.sh/full-stack"
  },
  {
    "label": "DevOps",
    "url": "https://roadmap.sh/devops"
  },
  {
    "label": "AI Engineer",
    "url": "https://roadmap.sh/ai-engineer"
  },
  {
    "label": "Data Analyst",
    "url": "https://roadmap.sh/data-analyst"
  },
  {
    "label": "Cyber Security",
    "url": "https://roadmap.sh/cyber-security"
  },
  {
    "label": "Android",
    "url": "https://roadmap.sh/android"
  },
  {
    "label": "Python",
    "url": "https://roadmap.sh/python"
  },
  {
    "label": "DSA",
    "url": "https://roadmap.sh/datastructures-and-algorithms"
  },
  {
    "label": "Git & GitHub",
    "url": "/git"
  }
];

export const NAV_FREE_API_ITEMS: NavResourceItem[] = [
  {
    "name": "Open-Meteo",
    "url": "https://open-meteo.com/",
    "offer": "Free weather API, no key",
    "tag": "Weather"
  },
  {
    "name": "Tomorrow.io",
    "url": "https://www.tomorrow.io/weather-api/",
    "offer": "Free weather plan with global coverage",
    "tag": "Weather"
  },
  {
    "name": "WeatherXu",
    "url": "https://weatherxu.com/",
    "offer": "Weather, forecasts and alerts API",
    "tag": "Weather"
  },
  {
    "name": "BigDataCloud",
    "url": "https://www.bigdatacloud.com/",
    "offer": "IP geolocation, geocoding and validation APIs",
    "tag": "Geo"
  },
  {
    "name": "ipapi.co",
    "url": "https://ipapi.co/",
    "offer": "IP geolocation API",
    "tag": "Geo"
  },
  {
    "name": "IPinfo",
    "url": "https://ipinfo.io/",
    "offer": "IP geolocation, ASN and company data",
    "tag": "Geo"
  },
  {
    "name": "Geoapify",
    "url": "https://www.geoapify.com/",
    "offer": "Maps, geocoding, routing and isolines",
    "tag": "Maps"
  },
  {
    "name": "LocationIQ",
    "url": "https://locationiq.com/",
    "offer": "Geocoding, maps and routing",
    "tag": "Maps"
  },
  {
    "name": "MapTiler",
    "url": "https://www.maptiler.com/cloud/",
    "offer": "Vector maps, tiles and SDKs",
    "tag": "Maps"
  },
  {
    "name": "Zipcodebase",
    "url": "https://zipcodebase.com/",
    "offer": "Worldwide postal code data",
    "tag": "Geo"
  },
  {
    "name": "CurrencyBeacon",
    "url": "https://currencybeacon.com/",
    "offer": "Realtime currency and crypto rates",
    "tag": "Finance"
  },
  {
    "name": "UniRateAPI",
    "url": "https://unirateapi.com/",
    "offer": "Exchange rates for 590+ currencies",
    "tag": "Finance"
  }
];

export const NAV_FREE_GPU_ITEMS: NavResourceItem[] = [
  {
    "name": "Google Colab",
    "url": "https://colab.research.google.com/",
    "offer": "Free T4 GPU sessions"
  },
  {
    "name": "Kaggle Notebooks",
    "url": "https://www.kaggle.com/code",
    "offer": "30 GPU hrs/week on P100 or 2x T4"
  },
  {
    "name": "SageMaker Studio Lab",
    "url": "https://studiolab.sagemaker.aws/",
    "offer": "Free T4 GPU notebooks, no AWS account"
  },
  {
    "name": "Lightning AI",
    "url": "https://lightning.ai/",
    "offer": "Free monthly GPU credits on cloud studios"
  },
  {
    "name": "Modal",
    "url": "https://modal.com/",
    "offer": "$30/month free compute credits"
  }
];
