export interface GitPillar {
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

export interface GitPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export interface GitCertification {
  name: string;
  provider: string;
  url: string;
  cost: string;
  certificate: string;
  level: string;
  note: string;
  skills: string[];
  highlight?: boolean;
}

export interface GitReference {
  title: string;
  by: string;
  url: string;
  level: string;
  tag: string;
}

export interface GitCommand {
  command: string;
  purpose: string;
}

export const GIT_PILLARS: GitPillar[] = [
  {
    number: 1,
    slug: "git-step-by-step-beginners",
    name: "Git Step-by-Step for Beginners",
    subtitle: "Zero se Git internals",
    level: "Beginner",
    channel: "Gaurav Sharma",
    playlistTitle: "Git Step-by-Step: Git Tutorials For Beginners",
    url: "https://www.youtube.com/playlist?list=PL6XT0grm_TfjgDZ_shvnNvxHu0SGeR2ge",
    angle:
      "Zero se Git internals — staging area, branching aur basic workflow ko step-by-step samjho.",
    focus: ["Git Internals", "Staging Area", "Branching"],
  },
  {
    number: 2,
    slug: "master-git-github-deep-concepts",
    name: "Master Git & GitHub",
    subtitle: "Beginner to advanced deep-dive",
    level: "Intermediate",
    channel: "Engineering Digest",
    playlistTitle:
      "Master Git & GitHub: A Complete Beginner to Advanced Playlist",
    url: "https://www.youtube.com/playlist?list=PLA3GkZPtsafYYWC-N6vicOLP0w-4fiQ2S",
    angle:
      "Deep Git concepts — rebasing, cherry-pick, stash, reflog aur merge conflicts ko hands-on samjho.",
    focus: ["Rebase", "Cherry-pick", "Stash", "Reflog"],
  },
  {
    number: 3,
    slug: "git-github-full-course-2026",
    name: "Git & GitHub Full Course 2026",
    subtitle: "Modern workflow + GitHub Actions CI/CD",
    level: "Intermediate",
    channel: "The Techzeen",
    playlistTitle:
      "Git & GitHub Full Course 2026 | Master Git Workflow, Git Commands & GitHub CI/CD",
    url: "https://www.youtube.com/playlist?list=PL5OhSdfH4uDsST8fKglnkTRYMcannwHUi",
    angle:
      "Modern team workflows, GitHub Actions aur CI/CD pipelines — real project flow ke saath.",
    focus: ["GitHub Actions", "CI/CD", "Team Workflow"],
  },
  {
    number: 4,
    slug: "open-source-contributions-guide",
    name: "Open Source Contributions Guide",
    subtitle: "Your first clean Pull Request",
    level: "Beginner",
    channel: "Piyush Garg",
    playlistTitle: "Open Source Contributions Guide",
    url: "https://www.youtube.com/playlist?list=PLinedj3B30sBsmRRL8XyTGadjRGkzRPb7",
    angle:
      "Fork, clone, issue selection, aur apna pehla clean Pull Request kaise raise karein.",
    focus: ["Fork & Clone", "Issue Selection", "Pull Requests"],
  },
  {
    number: 5,
    slug: "open-source-bootcamp",
    name: "Open Source BootCamp",
    subtitle: "Live repo navigation & maintainer mindset",
    level: "Intermediate",
    channel: "Piyush Garg",
    playlistTitle:
      "Open Source BootCamp - Master Open Source Contributions",
    url: "https://www.youtube.com/playlist?list=PLinedj3B30sAT6CotNj0iffhRV89SkNK9",
    angle:
      "Live repo navigation, code reviews aur maintainer mindset ke saath open-source contribution master karo.",
    focus: ["Live Repo", "Code Review", "Maintainer Mindset"],
  },
  {
    number: 6,
    slug: "git-github-open-source-hackathons-gsoc",
    name: "Git & GitHub for Open Source",
    subtitle: "Hackathons & GSoC 2026",
    level: "Beginner",
    channel: "Saumya Singh",
    playlistTitle:
      "Git & GitHub Complete Course for Open Source | Hackathons & GSoC 2026",
    url: "https://www.youtube.com/playlist?list=PLTV_nsuD2lf4Ry8MAsKSGcWXWUYDvBMsT",
    angle:
      "Student-focused track — hackathons, team collaboration aur GSoC 2026 preparation.",
    focus: ["Hackathons", "Collaboration", "GSoC"],
  },
  {
    number: 7,
    slug: "open-source-scaler",
    name: "Open Source",
    subtitle: "Career impact & programs",
    level: "All levels",
    channel: "SCALER",
    playlistTitle: "Open Source",
    url: "https://www.youtube.com/playlist?list=PLLhBy6YSIT0BwMe216geSHp9S4nrVrr7M",
    angle:
      "Big-picture career impact, open-source programs aur roadmap — samjho ki open source aapke career ke liye kyun matters karta hai.",
    focus: ["Career", "Open Source Programs", "Roadmap"],
  },
];

export const GIT_PHASES: GitPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "Git foundations: commits, staging aur branches",
    summary:
      "Pehle Git ka mental model clear karo — working directory, staging area aur commit history ka farak. Phir branching aur merging ko bina darr ke use karna seekho.",
    pillars: [1],
    tasks: [
      "git init, git status, git add, git commit aur git log ko rozana use karo.",
      "Working directory, staging area aur repository — teeno states ka flow diagram banao.",
      "Feature branch banao, change commit karo, phir main me merge karke history dekho.",
      "Learn Git Branching ke beginner levels solve karo — branching visual ho jaayegi.",
    ],
    deliverable:
      "Ek local repo jisme 10+ meaningful commits, kam se kam 2 branches aur ek merged feature ho.",
  },
  {
    step: "02",
    weeks: "Week 3",
    title: "Deep Git: rebase, cherry-pick, stash aur recovery",
    summary:
      "Ab Git ko sirf add/commit machine ki tarah nahi, ek tool ki tarah use karo. History clean karna, commits move karna aur galtiyan recover karna seekho.",
    pillars: [2],
    tasks: [
      "Interactive rebase se commits squash/reword karo aur clean history banao.",
      "Ek branch se doosri branch me cherry-pick karke commit transfer karo.",
      "Stash se unfinished kaam safely park karo aur baad me wapas lao.",
      "Reflog se deleted branch ya galti se reset kiya commit recover karo; merge conflict resolve karke practice karo.",
    ],
    deliverable:
      "Ek practice repo jisme conflict resolution, interactive rebase, cherry-pick aur reflog recovery ke steps README me documented hon.",
  },
  {
    step: "03",
    weeks: "Weeks 4–5",
    title: "GitHub workflow, code review aur CI/CD",
    summary:
      "Local Git se GitHub par collab tak. Team workflow, pull request reviews aur GitHub Actions se automated checks lagana seekho.",
    pillars: [3],
    tasks: [
      "Remote add/push/pull/fetch karo aur upstream tracking branches samjho.",
      "Ek pull request kholo, usme review comments address karo aur history clean rakho.",
      "GitHub Actions workflow add karo jo har PR par install + lint/test chalaye.",
      "Branch protection aur CODEOWNERS jaisi team guardrails explore karo.",
    ],
    deliverable:
      "Ek GitHub repo jisme PR-based workflow aur GitHub Actions ka working CI workflow ho.",
  },
  {
    step: "04",
    weeks: "Weeks 5–7",
    title: "Your first open-source Pull Request",
    summary:
      "Ab real repo me contribute karo. Chhote scope se shuru karo — docs fix, test ya clear bug — aur maintainer review ke saath complete PR ship karo.",
    pillars: [4, 5],
    tasks: [
      "Good first issue: aise 3 repos shortlist karo jinke paas clear issues aur contributing guide ho.",
      "CONTRIBUTING.md padho, repo fork/clone karo, issue claim karo aur branch banao.",
      "Ek focused PR raise karo: clean title, screenshots/logs, aur linked issue.",
      "Review comments ko politely address karo, requested changes karo aur merge tak follow through karo.",
    ],
    deliverable:
      "Ek merged PR (docs, bug fix ya test) jisme review feedback handle kiya ho.",
  },
  {
    step: "05",
    weeks: "Weeks 8–10",
    title: "Hackathons, GSoC aur open-source career",
    summary:
      "Ab contribution ko habit aur portfolio ka hissa banao. Team workflows, open-source programs aur maintainer mindset ke saath aage badho.",
    pillars: [6, 7],
    tasks: [
      "Ek hackathon ya team project me issue/branch/PR workflow follow karo.",
      "GSoC jaise programs ke timeline aur proposal expectations samjho; relevant orgs me pehle se contribute karna shuru karo.",
      "Apne merged PRs aur learnings ko GitHub profile README / portfolio me showcase karo.",
      "Maintainer mindset: constructive reviews do, issues triage karo aur docs/tests improve karo.",
    ],
    deliverable:
      "2–3 merged PRs + ek open-source contribution section jo GitHub profile ya resume/portfolio me link ho.",
  },
];

export const GIT_CERTIFICATIONS: GitCertification[] = [
  {
    name: "Git Training",
    provider: "Simplilearn SkillUp",
    url: "https://www.simplilearn.com/learn-git-basics-skillup",
    cost: "Free",
    certificate: "Free certificate",
    level: "Beginner",
    note: "Free Git course with a certificate on completion. Git basics, staging, branching aur workflow revise karne ke liye solid quick win.",
    skills: ["Git Basics", "Version Control", "Branching"],
    highlight: true,
  },
  {
    name: "GitHub Tutorial for Beginners",
    provider: "Great Learning Academy",
    url: "https://www.mygreatlearning.com/academy/learn-for-free/courses/github-tutorial-for-beginners",
    cost: "Free",
    certificate: "Free certificate",
    level: "Beginner",
    note: "Beginner GitHub course ke saath free certificate. Repositories, branches aur GitHub collaboration ke basics clear hote hain.",
    skills: ["GitHub", "Repositories", "Collaboration"],
    highlight: true,
  },
  {
    name: "GitHub Foundations (Part 1 & 2)",
    provider: "Microsoft Learn + GitHub",
    url: "https://learn.microsoft.com/en-us/training/paths/github-foundations/",
    cost: "Free learning path",
    certificate: "Exam optional (may be paid)",
    level: "Beginner–Intermediate",
    note:
      "Official GitHub Foundations learning path — GitHub collaboration, Actions, security aur administration cover karta hai. Training free hai; certification exam alag hota hai aur paid ho sakta hai, isliye isse structured revision ke liye use karo.",
    skills: ["GitHub", "Actions", "Security", "Administration"],
  },
];

export const GIT_REFERENCES: GitReference[] = [
  {
    title: "Learn Git Branching",
    by: "Peter Cottle",
    url: "https://learngitbranching.js.org/",
    level: "Beginner",
    tag: "Interactive lab",
  },
  {
    title: "Pro Git Book",
    by: "Scott Chacon & Ben Straub",
    url: "https://git-scm.com/book/en/v2",
    level: "All levels",
    tag: "Free book",
  },
  {
    title: "Git Immersion",
    by: "Jim Weirich",
    url: "https://gitimmersion.com/",
    level: "Beginner",
    tag: "Guided tour",
  },
  {
    title: "Atlassian Git Tutorials",
    by: "Atlassian",
    url: "https://www.atlassian.com/git/tutorials",
    level: "All levels",
    tag: "Reference docs",
  },
  {
    title: "Oh My Git!",
    by: "blinry",
    url: "https://ohmygit.org/",
    level: "Beginner",
    tag: "Game",
  },
  {
    title: "First Contributions",
    by: "Open Source Community",
    url: "https://github.com/firstcontributions/first-contributions",
    level: "Beginner",
    tag: "First PR walkthrough",
  },
  {
    title: "Open Source Guides",
    by: "GitHub",
    url: "https://opensource.guide/",
    level: "Beginner",
    tag: "Community guide",
  },
  {
    title: "Hello GitHub Actions",
    by: "GitHub Skills",
    url: "https://github.com/skills/hello-github-actions",
    level: "Intermediate",
    tag: "Hands-on lab",
  },
  {
    title: "Git & GitHub for Beginners — Crash Course",
    by: "freeCodeCamp",
    url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
    level: "Beginner",
    tag: "Video course",
  },
];

export const GIT_RULES = [
  {
    step: "01",
    title: "Commit small, commit often",
    body: "Ek commit me ek logical change rakho aur clear message likho (feat:, fix:, docs:). Chhote commits review aur rollback dono easy banate hain.",
  },
  {
    step: "02",
    title: "CLI pehle, GUI baad me",
    body: "Pehle git status, add, commit, branch, switch, merge, rebase aur log CLI se practice karo. Commands samajh aa jaayein to GUI sirf shortcut hai.",
  },
  {
    step: "03",
    title: "Public repo = portfolio",
    body: "Aapka GitHub profile aapka proof hai. Profile README, pinned projects aur merged PR history ko dhang se maintain karo.",
  },
  {
    step: "04",
    title: "Open source is a habit",
    body: "Har mahine kam se kam ek chhota PR ya issue triage karo — docs fix ya test bhi count karta hai. Consistency se hi maintainer trust banta hai.",
  },
];

export const GIT_COMMANDS: GitCommand[] = [
  {
    command: "git status",
    purpose: "Working tree aur staging area ka current state dekho.",
  },
  {
    command: "git add -p",
    purpose: "Changes ko hunk-by-hunk stage karo — clean, focused commits banao.",
  },
  {
    command: 'git commit -m "feat: ..."',
    purpose: "Ek logical change commit karo with a clear conventional message.",
  },
  {
    command: "git switch -c feature/name",
    purpose: "Nayi feature branch banao aur turant us par switch karo.",
  },
  {
    command: "git pull --rebase",
    purpose: "Remote changes ko rebase ke saath lao aur linear history rakho.",
  },
  {
    command: "git rebase -i HEAD~3",
    purpose: "Last 3 commits squash, reword ya reorder karke history clean karo.",
  },
  {
    command: "git cherry-pick <sha>",
    purpose: "Ek specific commit ko doosri branch me copy karo.",
  },
  {
    command: "git stash -u",
    purpose: "Untracked files samet unfinished work safely park karo.",
  },
  {
    command: "git reflog",
    purpose: "Lost commits ya deleted branches recover karne ka time machine.",
  },
  {
    command: "git log --oneline --graph --all",
    purpose: "Saari branches ki history ko ek visual graph me dekho.",
  },
  {
    command: "git remote -v",
    purpose: "Origin aur upstream remote URLs verify karo.",
  },
  {
    command: "gh pr create --fill",
    purpose: "GitHub CLI se PR banao — title aur body commits se auto-fill hote hain.",
  },
];
