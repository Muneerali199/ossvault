export type GamePrice = "Free" | "Free + paid" | "Paid";

export type GameCategory =
  | "Python"
  | "JavaScript"
  | "Web & CSS"
  | "Logic & CS"
  | "Terminal & Git"
  | "SQL & Data"
  | "For beginners";

export interface CodingGame {
  slug: string;
  name: string;
  url: string;
  altUrl?: { label: string; url: string };
  tagline: string;
  what: string;
  category: GameCategory;
  languages: string[];
  price: GamePrice;
  priceNote: string;
  level:
    | "Beginner"
    | "Beginner to advanced"
    | "Intermediate"
    | "Beginner to intermediate"
    | "Intermediate to advanced"
    | "All levels";
  tip: string;
  featured?: boolean;
}

export const GAME_CATEGORIES: GameCategory[] = [
  "Python",
  "JavaScript",
  "Web & CSS",
  "Logic & CS",
  "Terminal & Git",
  "SQL & Data",
  "For beginners",
];

export const CODING_GAMES: CodingGame[] = [
  {
    slug: "codecombat",
    name: "CodeCombat",
    url: "https://coco.code.ninja/students",
    altUrl: {
      label: "codecombat.com",
      url: "https://codecombat.com/",
    },
    tagline: "RPG game. You write real Python, JavaScript or C++ to move your hero.",
    what:
      "Turn-based fantasy RPG where each level asks for real code. You write actual Python, JavaScript or C++ — not blocks. Good first game if you get bored of plain exercises.",
    category: "Python",
    languages: ["Python", "JavaScript", "C++"],
    price: "Free + paid",
    priceNote: "Core levels are free. Premium subscription unlocks extra levels.",
    level: "Beginner to advanced",
    tip: "Start with Python. After each level, rewrite the winning code in a local file and run it.",
    featured: true,
  },
  {
    slug: "checkio",
    name: "CheckiO",
    url: "https://checkio.org/",
    tagline: "Python and JavaScript/TypeScript puzzle islands. Clear each island to unlock the next.",
    what:
      "Puzzle game with ranked challenges on islands. Each solution is checked by real tests, and you can read other players' answers after you solve it.",
    category: "Python",
    languages: ["Python", "JavaScript", "TypeScript"],
    price: "Free",
    priceNote: "Free puzzles. Some extras and certificates are optional.",
    level: "Beginner to advanced",
    tip: "Solve one puzzle, then open the community solutions and compare. That is where the learning happens.",
    featured: true,
  },
  {
    slug: "human-resource-machine",
    name: "Human Resource Machine",
    url: "https://tomorrowcorporation.com/humanresourcemachine",
    altUrl: {
      label: "Buy on Steam",
      url: "https://store.steampowered.com/app/375820/Human_Resource_Machine/",
    },
    tagline: "Paid puzzle game that teaches logic and algorithms with a tiny office robot.",
    what:
      "From the makers of World of Goo. You drag simple instructions (inbox, copy, add, jump) to sort numbers and draw patterns. No code syntax, only logic — it trains the exact thinking coding needs.",
    category: "Logic & CS",
    languages: ["Logic", "Algorithms", "Assembly basics"],
    price: "Paid",
    priceNote: "One-time purchase. Available on Steam, iOS and Android.",
    level: "All levels",
    tip: "Do the first 10 levels without looking up answers. Then optimise each solution for size and speed.",
    featured: true,
  },
  {
    slug: "flexbox-froggy",
    name: "Flexbox Froggy",
    url: "https://flexboxfroggy.com/",
    tagline: "24 tiny levels. Write one CSS flexbox property per level to move each frog to its lily pad.",
    what:
      "The fastest way to learn CSS flexbox. One property per level, instant visual feedback, and a clear cheat sheet at the bottom. Works in the browser with no signup.",
    category: "Web & CSS",
    languages: ["CSS", "Flexbox"],
    price: "Free",
    priceNote: "Free. No account needed.",
    level: "Beginner",
    tip: "Finish all 24 levels, then open a blank HTML file and rebuild a navbar + card row with flexbox.",
    featured: true,
  },
  {
    slug: "grid-garden",
    name: "Grid Garden",
    url: "https://cssgridgarden.com/",
    tagline: "Water the carrot patch with 28 levels of CSS grid properties.",
    what:
      "Same idea as Flexbox Froggy, but for CSS Grid. You write grid-column, grid-row and grid-area to place and water plants.",
    category: "Web & CSS",
    languages: ["CSS", "Grid"],
    price: "Free",
    priceNote: "Free. No account needed.",
    level: "Beginner",
    tip: "Play this right after Flexbox Froggy. Then build one full page layout with grid, like a dashboard.",
  },
  {
    slug: "css-diner",
    name: "CSS Diner",
    url: "https://flukeout.github.io/",
    tagline: "32 levels that teach CSS selectors by serving plates of food.",
    what:
      "Learn selectors: nth-child, :not, attribute selectors and more. Each level shows a table and you write the CSS selector that picks the right items.",
    category: "Web & CSS",
    languages: ["CSS", "Selectors"],
    price: "Free",
    priceNote: "Free. No account needed.",
    level: "Beginner",
    tip: "Keep the selector list open on the side. Selectors matter more than people think when a page grows.",
  },
  {
    slug: "flexbox-defense",
    name: "Flexbox Defense",
    url: "http://www.flexboxdefense.com/",
    tagline: "A tower defense game where towers are placed with justify-content and align-items.",
    what:
      "A different take on flexbox. Defend your base by writing flexbox rules to position towers on a path. Good second pass after Flexbox Froggy.",
    category: "Web & CSS",
    languages: ["CSS", "Flexbox"],
    price: "Free",
    priceNote: "Free. No account needed.",
    level: "Beginner",
    tip: "If a level feels hard, go back to Flexbox Froggy for two minutes and return.",
  },
  {
    slug: "untrusted",
    name: "Untrusted",
    url: "https://alexnisnevich.github.io/untrusted/",
    tagline: "A JavaScript puzzle game you play by editing the game's own code.",
    what:
      "Each level is a small JS file. You edit its code to make your character escape the room. It teaches control flow, loops, objects and string handling in a creative way.",
    category: "JavaScript",
    languages: ["JavaScript"],
    price: "Free",
    priceNote: "Free. Runs in the browser.",
    level: "Intermediate",
    tip: "Read the level file top to bottom before you edit. Write down what each function does.",
  },
  {
    slug: "elevator-saga",
    name: "Elevator Saga",
    url: "https://play.elevatorsaga.com/",
    tagline: "Write JavaScript to drive elevators and move people before the timer runs out.",
    what:
      "Programming game for JavaScript. You write code for elevators: where to move, when to open doors, how to pick up and drop people. Each challenge adds more floors and lifts.",
    category: "JavaScript",
    languages: ["JavaScript"],
    price: "Free",
    priceNote: "Free. Runs in the browser.",
    level: "Beginner to advanced",
    tip: "Get a simple working lift first, then read the API docs and optimise. Do not start with perfect code.",
  },
  {
    slug: "bitburner",
    name: "Bitburner",
    url: "https://bitburner-official.github.io/",
    tagline: "A free idle game where you automate a hacking empire with real JavaScript.",
    what:
      "Open-source game that runs in the browser and on Steam. You write JS scripts to hack servers, buy upgrades and grow money. It feels like a real coding job with game rewards.",
    category: "JavaScript",
    languages: ["JavaScript"],
    price: "Free",
    priceNote: "Free and open source (Steam version is also free).",
    level: "Intermediate",
    tip: "Use the built-in script editor. Read the in-game tutorial first — it explains the API.",
  },
  {
    slug: "screeps",
    name: "Screeps",
    url: "https://screeps.com/",
    tagline: "A persistent MMO where your JavaScript code runs your colony while you sleep.",
    what:
      "Real JavaScript in a shared online world. You write scripts for miners, builders and defenders. Code runs on real servers, so game logic and debugging are part of the fun.",
    category: "JavaScript",
    languages: ["JavaScript"],
    price: "Free + paid",
    priceNote: "Free on public servers with code limits. Paid subscription for private servers and more CPU.",
    level: "Intermediate to advanced",
    tip: "Start on a public server. Keep your first script small: one creep that harvests and stores energy.",
  },
  {
    slug: "codingame",
    name: "CodinGame",
    url: "https://www.codingame.com/",
    tagline: "Puzzles and bot battles in 25+ languages, from easy to hard.",
    what:
      "Practice puzzles and live multiplayer bot fights. You pick a language (Python, JS, Java, C++, Rust and more) and code your bot. Great for algorithm practice with a scoreboard.",
    category: "Logic & CS",
    languages: ["Python", "JavaScript", "Java", "C++", "Rust", "Go", "and more"],
    price: "Free + paid",
    priceNote: "Practice and Clash of Code are free. Optional premium plan for extra features.",
    level: "Beginner to advanced",
    tip: "Use Puzzle mode first. Do not jump into multiplayer until you finish 10 easy puzzles.",
  },
  {
    slug: "codewars",
    name: "Codewars",
    url: "https://www.codewars.com/",
    tagline: "Kata challenges ranked from 8 kyu (easy) to 1 kyu (hard).",
    what:
      "Short challenges called kata. You solve them in your language, then read other solutions and vote for the cleanest one. Not a visual game, but the rank system keeps it addictive.",
    category: "Logic & CS",
    languages: ["Python", "JavaScript", "TypeScript", "Java", "C++", "and more"],
    price: "Free",
    priceNote: "Free. Optional paid plan for extra practice.",
    level: "Beginner to advanced",
    tip: "Start at 8 kyu. After you solve a kata, spend 2 minutes reading the top solution.",
  },
  {
    slug: "shenzhen-io",
    name: "Shenzhen I/O",
    url: "https://store.steampowered.com/app/504210/Shenzhen_IO/",
    tagline: "Paid puzzle game about electronics and assembly-like code. Deep and hard.",
    what:
      "Build circuits and write simple code for fake chips. It teaches hardware thinking, memory and efficiency. Zachtronics classic, real programming logic in disguise.",
    category: "Logic & CS",
    languages: ["Assembly-like", "Electronics"],
    price: "Paid",
    priceNote: "One-time purchase on Steam.",
    level: "Intermediate to advanced",
    tip: "Play Human Resource Machine first if this feels too heavy.",
  },
  {
    slug: "while-true-learn",
    name: "while True: learn()",
    url: "https://store.steampowered.com/app/619150/while_True_learn/",
    tagline: "Paid puzzle game where you build visual data pipelines and train an AI.",
    what:
      "You connect blocks to build machine-learning pipelines and solve client problems. It explains data flow, classification and neural networks without heavy math.",
    category: "Logic & CS",
    languages: ["Visual", "ML concepts"],
    price: "Paid",
    priceNote: "One-time purchase on Steam. Free demo available.",
    level: "All levels",
    tip: "Great warm-up before an actual ML course. Do not treat it as a full ML class.",
  },
  {
    slug: "learn-git-branching",
    name: "Learn Git Branching",
    url: "https://learngitbranching.js.org/",
    tagline: "Interactive Git tree game. Commit, branch, merge, rebase and cherry-pick.",
    what:
      "The best visual way to learn Git. You type real Git commands and watch the commit tree change. Covers the basics and advanced rebase/cherry-pick puzzles.",
    category: "Terminal & Git",
    languages: ["Git"],
    price: "Free",
    priceNote: "Free and open source. No account needed.",
    level: "Beginner to advanced",
    tip: "Finish the main sequence, then do the remote section (push, pull, fetch) before using Git for real.",
  },
  {
    slug: "over-the-wire-bandit",
    name: "OverTheWire: Bandit",
    url: "https://overthewire.org/wargames/bandit/",
    tagline: "Linux terminal wargame. SSH into the next level by finding its password.",
    what:
      "Level 0 to 34. Each level teaches a real Linux command: ls, cat, find, grep, grep pipes, file permissions and more. You learn the terminal by solving small puzzles.",
    category: "Terminal & Git",
    languages: ["Linux", "Bash"],
    price: "Free",
    priceNote: "Free. Needs an SSH client (Terminal on Mac, or WSL on Windows).",
    level: "Beginner to advanced",
    tip: "Do not just read walkthroughs. Try for 10 minutes, then read the command hint, then try again.",
  },
  {
    slug: "vim-adventures",
    name: "Vim Adventures",
    url: "https://vim-adventures.com/",
    tagline: "Learn Vim motions by walking a character through a top-down adventure game.",
    what:
      "A browser game that drills Vim keys (hjkl, w, b, f, t, ciw and more). The first levels are free. Good for people who want to use Vim in VS Code, Neovim or the terminal.",
    category: "Terminal & Git",
    languages: ["Vim", "Terminal"],
    price: "Free + paid",
    priceNote: "First levels are free. Full game needs a one-time purchase.",
    level: "All levels",
    tip: "The free part is enough to learn the core motions. Play 10 minutes, then use Vim for 10 minutes.",
  },
  {
    slug: "sql-murder-mystery",
    name: "SQL Murder Mystery",
    url: "https://mystery.knightlab.com/",
    tagline: "Solve a detective case with SQL. Query a real database to find the killer.",
    what:
      "A fun SQL playground. You get a police database and a small clue, then use SELECT, JOIN and WHERE to find the suspect. Built for people who already know basic SQL.",
    category: "SQL & Data",
    languages: ["SQL"],
    price: "Free",
    priceNote: "Free. Runs in the browser.",
    level: "Beginner to intermediate",
    tip: "Sketch your tables on paper first. Then write one query at a time instead of one huge query.",
  },
  {
    slug: "blockly-games",
    name: "Blockly Games",
    url: "https://blockly.games/",
    tagline: "Block programming lessons from mazes to JavaScript puzzles. Free and offline-friendly.",
    what:
      "Nine small games built by Google. You start with blocks, then move to JavaScript in the last games. Simple, calm and no signup. Good for absolute beginners or kids.",
    category: "For beginners",
    languages: ["Blocks", "JavaScript"],
    price: "Free",
    priceNote: "Free and open source.",
    level: "Beginner",
    tip: "Finish Maze and Bird. Then jump to Flexbox Froggy or Untrusted for real code.",
  },
  {
    slug: "scratch",
    name: "Scratch",
    url: "https://scratch.mit.edu/",
    tagline: "MIT's block coding platform. Make games and animations with no setup.",
    what:
      "Drag blocks to build stories, games and animations. It teaches variables, loops, conditionals and events in a visual way. The community shares projects you can remix.",
    category: "For beginners",
    languages: ["Blocks"],
    price: "Free",
    priceNote: "Free forever from MIT. No ads.",
    level: "Beginner",
    tip: "Remix one simple game, then change its speed and scoring. Building beats watching.",
  },
  {
    slug: "the-farmer-was-replaced",
    name: "The Farmer Was Replaced",
    url: "https://store.steampowered.com/app/2060160/The_Farmer_Was_Replaced/",
    tagline: "Paid automation game. You program a drone farm with real Python.",
    what:
      "You write real Python to farm, irrigate and expand a grid. The game starts with simple loops and grows into functions, lists and pathfinding. Popular with people who like Automation / Factorio but want code.",
    category: "Python",
    languages: ["Python"],
    price: "Paid",
    priceNote: "One-time purchase on Steam. Low price, often on sale.",
    level: "Beginner to advanced",
    tip: "Comment your code in-game. When your farm grows, you will forget why a function exists.",
  },
];

export const FEATURED_GAMES = CODING_GAMES.filter((game) => game.featured);

export const GAME_GUIDE = [
  {
    step: "01",
    title: "Pick one game. Not five.",
    body:
      "Open the one that matches what you want to learn. Python? Start with CodeCombat or CheckiO. CSS? Flexbox Froggy. Logic? Human Resource Machine. One game for two weeks.",
  },
  {
    step: "02",
    title: "Play 20 minutes a day.",
    body:
      "Small daily sessions beat one long Sunday. Keep the game tab open and play before or after your main study block. Consistency is the whole trick.",
  },
  {
    step: "03",
    title: "Type the code. Never copy-paste.",
    body:
      "Games make copy-paste useless — you must understand the level to solve it. Type every line by hand, even when you know the answer.",
  },
  {
    step: "04",
    title: "Read the error message twice.",
    body:
      "A red error is the game teaching you. Read the line number and the message, fix one thing, run again. Do not refresh the level before you read it.",
  },
  {
    step: "05",
    title: "Turn one level into a mini project.",
    body:
      "After a game ends, rebuild its idea outside the game: a CSS navbar, a Python todo script, a tiny JS bot. That is when the skill becomes yours.",
  },
] as const;
