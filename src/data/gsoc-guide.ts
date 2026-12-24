export type GsocToolCategory =
  | "Find issues"
  | "AI coding help"
  | "Git & PR"
  | "Official GSoC"
  | "Docs & community";

export type GsocPrice = "Free" | "Free + paid";

export interface GsocTool {
  slug: string;
  name: string;
  url: string;
  tagline: string;
  what: string;
  useFor: string;
  category: GsocToolCategory;
  price: GsocPrice;
  priceNote: string;
  tip: string;
  featured?: boolean;
}

export interface GsocKeyDate {
  date: string;
  title: string;
  detail: string;
  urgent?: boolean;
  done?: boolean;
}

export interface GsocPhase {
  step: string;
  window: string;
  title: string;
  goal: string;
  actions: string[];
  tip: string;
}

export interface GsocProposalSection {
  section: string;
  what: string;
  words: string;
}

export interface GsocChecklistGroup {
  title: string;
  window: string;
  items: string[];
}

export interface GsocFaq {
  question: string;
  answer: string;
}

export const GSOC_TOOL_CATEGORIES: GsocToolCategory[] = [
  "Find issues",
  "AI coding help",
  "Git & PR",
  "Official GSoC",
  "Docs & community",
];

export const GSOC_TOOLS: GsocTool[] = [
  {
    slug: "good-first-issue",
    name: "Good First Issue",
    url: "https://goodfirstissue.dev/",
    tagline: "Finds fresh starter issues fast.",
    what:
      "A clean list of beginner-friendly issues collected from real GitHub repos. Filter by language and repo, then open the issue straight on GitHub.",
    useFor: "Day 1 of issue hunting. Pick 2–3 small issues and read how the project works.",
    category: "Find issues",
    price: "Free",
    priceNote: "Free and open source. No signup.",
    tip: "Prefer issues with no assignee and recent comments. Old issues are often already fixed.",
    featured: true,
  },
  {
    slug: "codetriage",
    name: "CodeTriage",
    url: "https://www.codetriage.com/",
    tagline: "Daily target org issues in your inbox.",
    what:
      "Follow up to 3 repos or orgs, and CodeTriage emails you one open issue from each every day. It turns issue hunting into a small daily habit.",
    useFor: "Building a daily contribution habit before GSoC.",
    category: "Find issues",
    price: "Free",
    priceNote: "Free with a GitHub account.",
    tip: "Follow 2–3 GSoC orgs from the previous year list. Read the issue on GitHub and comment before you code.",
    featured: true,
  },
  {
    slug: "google-antigravity",
    name: "Google Antigravity",
    url: "https://antigravity.google/",
    tagline: "AI coding agents that debug and edit repos fast.",
    what:
      "Google's AI coding environment with an agent manager. Agents read a repo, edit many files, run commands and show a plan you can review. Works with Gemini models and more.",
    useFor: "Understanding a big unfamiliar org repo and making multi-file fixes.",
    category: "AI coding help",
    price: "Free",
    priceNote: "Free preview from Google. Usage limits and plans can change — check the site.",
    tip: "Always read the agent's diff before you commit. Never merge code you cannot explain to your mentor.",
    featured: true,
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    url: "https://github.com/features/copilot",
    tagline: "Writes inline code, tests, and PR descriptions.",
    what:
      "AI pair programmer inside VS Code, JetBrains and github.com. Completes code as you type, answers repo questions in chat, writes test cases and drafts pull request summaries.",
    useFor: "Small fixes, writing tests and describing your PR on GitHub.",
    category: "AI coding help",
    price: "Free + paid",
    priceNote: "Free tier has limited completions and chats. Paid plans add more.",
    tip: "Use it for tests and PR descriptions, not for the whole fix. Mentors check your understanding.",
    featured: true,
  },
  {
    slug: "gh-cli",
    name: "GitHub CLI (gh)",
    url: "https://cli.github.com/",
    tagline: "Tracks issues and opens PRs from terminal.",
    what:
      "GitHub's official terminal tool. Fork a repo, list org issues, create a branch, open a PR and watch CI checks without opening the browser.",
    useFor: "Daily Git and PR workflow inside the org repo.",
    category: "Git & PR",
    price: "Free",
    priceNote: "Free and open source. Install with brew, winget or apt.",
    tip: "Learn 5 commands first: gh auth login, gh repo fork, gh issue list, gh pr create, gh pr checks.",
    featured: true,
  },
  {
    slug: "github-issue-search",
    name: "GitHub Issue Search",
    url: "https://github.com/search?q=label%3A%22good+first+issue%22&type=issues",
    tagline: "Find good first issues inside one org.",
    what:
      "GitHub's own search. Filter issues by label, org, language and state. Combine org:name with label:\"good first issue\" to see only your target org.",
    useFor: "Checking starter issues for the 4–6 orgs you shortlisted.",
    category: "Find issues",
    price: "Free",
    priceNote: "Free with a GitHub account.",
    tip: "Save your query link. Re-check it twice a week during February and March.",
  },
  {
    slug: "up-for-grabs",
    name: "Up For Grabs",
    url: "https://up-for-grabs.net/",
    tagline: "Fresh beginner issues from many projects.",
    what:
      "A directory of open-source projects that label beginner issues. Filter by language, tech and project size, then jump straight to the issue.",
    useFor: "Finding first practice PRs before GSoC orgs are out.",
    category: "Find issues",
    price: "Free",
    priceNote: "Free and open source.",
    tip: "Pick one small bug, fix it fully with a test, then move to bigger repos.",
  },
  {
    slug: "first-contributions",
    name: "First Contributions",
    url: "https://firstcontributions.github.io/",
    tagline: "Practice your first PR in 5 minutes.",
    what:
      "A dummy public repo and a step-by-step guide to fork, branch, commit and open your first pull request. No pressure and no issue to solve.",
    useFor: "Getting the fork → branch → PR flow into muscle memory.",
    category: "Git & PR",
    price: "Free",
    priceNote: "Free and open source.",
    tip: "Do it once on the web and once with the gh CLI. Then you are ready for a real repo.",
  },
  {
    slug: "learn-git-branching",
    name: "Learn Git Branching",
    url: "https://learngitbranching.js.org/",
    tagline: "Visual game for branch, merge and rebase.",
    what:
      "Interactive Git playground. Type real commands and watch the commit tree move. Covers branching, merging, rebasing and cherry-pick.",
    useFor: "Fixing messy branches before you open a PR to an org.",
    category: "Git & PR",
    price: "Free",
    priceNote: "Free and open source.",
    tip: "Finish the main and remote sections. GSoC orgs care about clean commits.",
  },
  {
    slug: "opensource-guide",
    name: "Open Source Guides",
    url: "https://opensource.guide/",
    tagline: "How open source works, from GitHub.",
    what:
      "Short guides on how to contribute, write good issues, understand maintainer time and behave in a community.",
    useFor: "Knowing the unwritten rules before you post in an org's chat.",
    category: "Docs & community",
    price: "Free",
    priceNote: "Free from GitHub.",
    tip: "Read 'How to Contribute to Open Source' and 'Finding your first project' first.",
  },
  {
    slug: "gsoc-official",
    name: "GSoC 2027 Official Site",
    url: "https://summerofcode.withgoogle.com/",
    tagline: "Rules, timeline, org list and proposal submission.",
    what:
      "The only official source. Read the 2027 rules, check the exact timeline, browse accepted orgs from February 18 and submit your proposal here.",
    useFor: "Checking dates, eligibility and submitting the final proposal.",
    category: "Official GSoC",
    price: "Free",
    priceNote: "Free. A Google account is needed to apply.",
    tip: "Bookmark the timeline and rules pages. Do not trust dates from blogs over the official page.",
  },
  {
    slug: "gsoc-student-guide",
    name: "GSoC Student Guide",
    url: "https://google.github.io/gsocguides/student/",
    tagline: "Google's own guide for new contributors.",
    what:
      "Official handbook on how GSoC works: finding an org, talking to mentors, writing a proposal and surviving the coding period.",
    useFor: "Your first read before you start the full guide on this page.",
    category: "Official GSoC",
    price: "Free",
    priceNote: "Free from Google.",
    tip: "Start with the 'Finding a Project' and 'Writing a Proposal' chapters.",
  },
  {
    slug: "gsoc-proposal-guide",
    name: "Writing a GSoC Proposal",
    url: "https://google.github.io/gsocguides/student/writing-a-proposal",
    tagline: "Official proposal structure and tips.",
    what:
      "A chapter-length guide on what reviewers look for: a clear problem, a concrete plan, a realistic timeline and a little about you.",
    useFor: "Drafting your proposal in March.",
    category: "Official GSoC",
    price: "Free",
    priceNote: "Free from Google.",
    tip: "Write the timeline week by week. Mentors look for honesty, not big promises.",
  },
  {
    slug: "context7",
    name: "Context7",
    url: "https://context7.com/",
    tagline: "Fresh docs for the exact library version in the repo.",
    what:
      "Pulls up-to-date library docs inside your AI editor. Helps when an org repo uses a framework version you have not seen before.",
    useFor: "Checking API details before you edit code in a new stack.",
    category: "Docs & community",
    price: "Free",
    priceNote: "Free and open source. Works with MCP-compatible editors.",
    tip: "Ask the repo README which versions the org uses, then fetch docs for that version.",
  },
  {
    slug: "zulip",
    name: "Zulip",
    url: "https://zulip.com/",
    tagline: "Chat many GSoC orgs use for mentors and new contributors.",
    what:
      "Open-source team chat with topics. Many orgs run their own Zulip for GSoC and daily development. You join with a link from the org's website.",
    useFor: "Asking mentors questions in public instead of in DMs.",
    category: "Docs & community",
    price: "Free",
    priceNote:
      "Free to join org chats. Zulip itself is open source; large self-hosted teams use a paid plan or self-host.",
    tip: "Introduce yourself, ask specific questions with code links, and wait patiently. Public questions help others too.",
  },
  {
    slug: "aider",
    name: "Aider",
    url: "https://aider.chat/",
    tagline: "Open-source terminal AI pair programmer that commits each change.",
    what:
      "A terminal coding agent that maps your repo, edits files and makes clean Git commits you can review and revert. Bring your own model key or use a local model.",
    useFor: "Free AI help for multi-file changes and test writing.",
    category: "AI coding help",
    price: "Free",
    priceNote:
      "Open source. You pay only for the LLM if you use a paid model; a local model with Ollama is free.",
    tip: "Commit your own work first, then let Aider make one change at a time and review the diff.",
  },
  {
    slug: "cline",
    name: "Cline",
    url: "https://cline.bot/",
    tagline: "Open-source AI agent inside VS Code.",
    what:
      "VS Code extension where an AI agent reads files, edits code and runs terminal commands with your approval. Works with many model providers and local models.",
    useFor: "Repo-wide edits and debugging with visible approval steps.",
    category: "AI coding help",
    price: "Free",
    priceNote:
      "Open-source extension. Model usage costs are extra unless you use a local model.",
    tip: "Keep 'auto-approve' off. Approve each command and read every change.",
  },
];

export const FEATURED_GSOC_TOOLS = GSOC_TOOLS.filter((tool) => tool.featured);

export const GSOC_KEY_DATES: GsocKeyDate[] = [
  {
    date: "Dec 9, 2026",
    title: "GSoC 2027 announced",
    detail: "Program opened. Start your preparation now.",
    done: true,
  },
  {
    date: "Jan 18 – Feb 2, 2027",
    title: "Organizations apply",
    detail: "Mentoring orgs send their applications to Google. 18:00 UTC deadline on Feb 2.",
  },
  {
    date: "Feb 18, 2027",
    title: "Accepted orgs announced",
    detail: "The real org list goes live at 18:00 UTC (11:30 PM IST). Pick 4–6 orgs now.",
    urgent: true,
  },
  {
    date: "Feb 18 – Mar 14, 2027",
    title: "Talk to orgs and contribute",
    detail: "Read ideas lists, join chats, fix starter issues, share your proposal draft.",
  },
  {
    date: "Mar 15, 2027",
    title: "Contributor applications open",
    detail: "Submit on the GSoC site from 18:00 UTC on Mar 15.",
  },
  {
    date: "Mar 30, 2027",
    title: "Proposal deadline",
    detail: "Hard deadline at 18:00 UTC — 11:30 PM IST. Submit by Mar 28 to stay safe.",
    urgent: true,
  },
  {
    date: "Apr 29, 2027",
    title: "Accepted projects announced",
    detail: "Results at 18:00 UTC. Community bonding starts the same day.",
  },
  {
    date: "Apr 29 – May 23, 2027",
    title: "Community bonding",
    detail: "Meet mentors, set milestones, finish setup. Active participation is required.",
  },
  {
    date: "May 24, 2027",
    title: "Coding begins",
    detail: "Standard projects run 12 weeks. Extended projects can run up to 22 weeks.",
  },
  {
    date: "Jul 5 – 9, 2027",
    title: "Midterm evaluations",
    detail: "Eval window opens Jul 5. Deadline is Jul 9 at 18:00 UTC. Passing unlocks stipend part 1.",
  },
  {
    date: "Aug 16 – 23, 2027",
    title: "Final week (standard projects)",
    detail: "Submit final work product and mentor evaluation by Aug 23 at 18:00 UTC.",
  },
  {
    date: "Aug 23 – Nov 1, 2027",
    title: "Extended timeline",
    detail: "Extended projects keep coding. Final deadline for all is Nov 1 at 18:00 UTC.",
  },
];

export const GSOC_PHASES: GsocPhase[] = [
  {
    step: "01",
    window: "Now – Feb 17, 2027",
    title: "Prepare before the org list",
    goal: "Build the base so you can move fast when orgs drop on Feb 18.",
    actions: [
      "Learn Git basics: fork, branch, commit, push, PR, review. Practice on First Contributions.",
      "Pick 2 tracks that interest you — web, Python/AI, mobile, systems, data or design tools.",
      "Make your GitHub profile useful: real name, bio, one pinned project and a short profile README.",
      "Shortlist 6–8 orgs from the GSoC 2026 org list. Build and run 2 of their projects locally.",
      "Make 1–2 practice PRs (docs or a small bug) to learn how maintainers review.",
      "Read the GSoC 2027 rules and FAQ once, end to end.",
    ],
    tip: "The 2026 org list is only for practice. Do not wait for Feb 18 to start contributing.",
  },
  {
    step: "02",
    window: "Feb 18 – Mar 14, 2027",
    title: "Org list is out: pick and contribute",
    goal: "Turn 4–6 orgs into real contributions and a proposal draft.",
    actions: [
      "Browse accepted orgs on the GSoC site. Pick 4–6 that match your tracks.",
      "Read each org's Ideas List and contributing guide. Join their chat: Zulip, Discord or mailing list.",
      "Build 2–3 projects from source. A setup-error docs fix is often a valid first PR.",
      "Use Good First Issue, CodeTriage and GitHub search to find 2–3 open issues per org.",
      "Open small PRs: one bug, one test or one docs fix. Link the issue and explain your change.",
      "Ask a mentor in public chat: \"I read idea X, I plan to do Y. Is this useful?\" Then start your draft.",
    ],
    tip: "Quality beats count. One merged PR plus a clear proposal is stronger than ten typo PRs.",
  },
  {
    step: "03",
    window: "Mar 15 – Mar 30, 2027",
    title: "Application window: write and submit",
    goal: "Submit 1–2 strong proposals well before the deadline.",
    actions: [
      "Use the org's proposal template if they have one. Otherwise follow the outline on this page.",
      "Share the draft with mentors before Mar 25 and apply their feedback quickly.",
      "Check the rules: up to 2 proposals per person, and only 1 can be accepted in GSoC 2027.",
      "Submit on the GSoC site by Mar 28. Deadline is Mar 30 at 18:00 UTC (11:30 PM IST).",
      "Keep contributing after you submit. Do not disappear while orgs rank proposals.",
    ],
    tip: "Submit a day early. The GSoC site gets slow on the last day and late work is not accepted.",
  },
  {
    step: "04",
    window: "Mar 30 – Apr 29, 2027",
    title: "Wait and keep contributing",
    goal: "Stay visible while orgs review and rank proposals.",
    actions: [
      "Keep solving small issues in your target org. Mentors notice people who stay.",
      "Read the repo architecture and docs so you are ready to code on day one.",
      "Prepare a backup plan: another open-source project, an internship or a personal build.",
    ],
    tip: "Rejection is common — many good proposals do not get a slot. Your PRs and skills stay with you.",
  },
  {
    step: "05",
    window: "Apr 29 – May 23, 2027",
    title: "Community bonding (if accepted)",
    goal: "Set up for a smooth 12-week coding period.",
    actions: [
      "Results come out Apr 29 at 18:00 UTC. Accept the contributor agreement if selected.",
      "Agree with your mentor: weekly call time, update format and what 'done' means.",
      "Finish dev setup, run the test suite and ship one small first PR or docs note.",
      "Break the project into 2-week milestones in a public doc.",
      "Complete payment and tax details early. Tax documents are due Jun 30, 2027 for contributors.",
    ],
    tip: "Bonding is required community time. Show up in chat before coding starts on May 24.",
  },
  {
    step: "06",
    window: "May 24 – Aug 16, 2027",
    title: "Coding period (12-week standard)",
    goal: "Ship work every week and pass both evaluations.",
    actions: [
      "Post a weekly update: what you did, what is next, what is blocked.",
      "Commit small and often. Keep every PR easy to review.",
      "Midterm evaluation window is Jul 5–9. Deadline is Jul 9 at 18:00 UTC. Passing unlocks the first stipend.",
      "Final week is Aug 16–23. Submit your final work product and mentor evaluation.",
      "Extended timeline projects continue until Nov 1, 2027 (final deadline 18:00 UTC).",
    ],
    tip: "Tell your mentor early if you fall behind. A clear update beats silence.",
  },
  {
    step: "07",
    window: "After GSoC",
    title: "Finish strong and stay",
    goal: "Turn one summer into long-term open-source work.",
    actions: [
      "Submit the final report and work product on time.",
      "Write a blog or LinkedIn post about what you built. Link the merged PRs.",
      "Stay in the org: review PRs, help new contributors and apply to speak about your work.",
      "Add the project to your resume and portfolio. Ask your mentor for a recommendation.",
    ],
    tip: "GSoC is not an internship or a job. It is paid open-source work with a certificate and public proof.",
  },
];

export const GSOC_PROPOSAL_OUTLINE: GsocProposalSection[] = [
  {
    section: "Title + one-line summary",
    what: "Use the exact idea title from the org's list and link the idea.",
    words: "1 line",
  },
  {
    section: "Abstract / overview",
    what: "What problem, what you will build and who benefits. Keep it plain.",
    words: "150–250 words",
  },
  {
    section: "Problem and motivation",
    what: "Show you read the codebase and issues. Link related issues and discussions.",
    words: "200–300 words",
  },
  {
    section: "Proposed solution and design",
    what: "How it works, which files or modules change, API changes, a small diagram if useful.",
    words: "300–500 words",
  },
  {
    section: "Timeline and deliverables",
    what: "Week-by-week or 2-week blocks. Include coding, tests, docs and buffer time.",
    words: "200–400 words",
  },
  {
    section: "Testing and documentation",
    what: "Which tests you will add and how you will keep docs updated.",
    words: "100–200 words",
  },
  {
    section: "About me and availability",
    what: "Skills, your PRs in this org, hours per week, exams or other commitments.",
    words: "200–300 words",
  },
  {
    section: "Communication plan",
    what: "How often you will update, preferred channel and your time zone.",
    words: "50–100 words",
  },
];

export const GSOC_CHECKLIST: GsocChecklistGroup[] = [
  {
    title: "Before Feb 18",
    window: "Preparation",
    items: [
      "GitHub profile has real name, bio and one pinned project",
      "Fork → branch → commit → PR flow done once with the gh CLI",
      "6–8 orgs shortlisted from the GSoC 2026 org list",
      "2 org projects built and run locally",
      "GSoC 2027 rules and timeline read once",
    ],
  },
  {
    title: "Feb 18 – Mar 30",
    window: "Contribute and apply",
    items: [
      "4–6 accepted orgs chosen and their Ideas Lists read",
      "Joined each org's chat and introduced yourself",
      "1–3 small PRs opened (docs, test or bug fix)",
      "Proposal draft shared with a mentor before Mar 25",
      "Final proposal submitted by Mar 28 (deadline Mar 30, 18:00 UTC)",
    ],
  },
];

export const GSOC_FAQ: GsocFaq[] = [
  {
    question: "Who can apply for GSoC 2027?",
    answer:
      "You must be 18 or older when you register, be a student or a beginner to open source, be eligible to work in the country where you live, not live in a US-embargoed country, and not have been accepted to GSoC two or more times before. Check the official rules page for the full list.",
  },
  {
    question: "Do I need to be a computer science student?",
    answer:
      "No. GSoC is open to students and open-source beginners from any field. Your merged PRs and proposal matter more than your degree.",
  },
  {
    question: "How many proposals can I submit?",
    answer:
      "The GSoC 2027 rules allow up to 2 project proposals per contributor. Only 1 proposal can be accepted. Always confirm on the official rules page before you submit.",
  },
  {
    question: "How much is the GSoC stipend?",
    answer:
      "Stipends depend on your country and project size (small about 90 hours, medium about 175 hours, large about 350 hours). In India the recent amounts were about $750, $1,500 and $3,000. Check the official site for 2027 numbers.",
  },
  {
    question: "Is GSoC a job or an internship?",
    answer:
      "No. GSoC is a paid open-source contribution program run remotely with a mentor. You are not an employee or intern of Google or the org.",
  },
  {
    question: "Do I need to wait for the org list on Feb 18?",
    answer:
      "You can start today. Use the GSoC 2026 org list for practice, learn Git and make small PRs. The final 2027 org list is published on Feb 18, 2027 at 18:00 UTC.",
  },
];
