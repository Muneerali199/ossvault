export interface NetworkingPillar {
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

export interface NetworkingPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const NETWORKING_PILLARS: NetworkingPillar[] = [
  {
    number: 1,
    slug: "networking-fundamentals",
    name: "Networking Fundamentals",
    subtitle: "Mental model · packets, switches, routers, OSI/TCP-IP",
    level: "Beginner",
    channel: "Practical Networking",
    playlistTitle: "Networking Fundamentals (Practical Networking)",
    url: "https://www.youtube.com/playlist?list=PLIFyRwBY_4bRLmKfP1KnZA6rZbRHtxmXi",
    angle:
      "Packets, switches, routers aur OSI/TCP-IP — bina boring theory ke, visual mental model ke saath.",
    focus: ["Packets", "Switches", "Routers", "OSI Model", "TCP/IP"],
  },
  {
    number: 2,
    slug: "computer-networks-gate-smashers",
    name: "Exam + Interview Theory",
    subtitle: "Hinglish core protocols, flow control, routing",
    level: "Beginner → Intermediate",
    channel: "Gate Smashers",
    playlistTitle: "Computer Networks (Complete Playlist) (Gate Smashers)",
    url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_",
    angle:
      "Hinglish mein core protocols, flow control aur routing concepts — college exams aur interviews dono ke liye.",
    focus: [
      "Core Protocols",
      "Flow Control",
      "Routing",
      "Hinglish",
      "Exam Prep",
    ],
  },
  {
    number: 3,
    slug: "subnetting-mastery",
    name: "Subnetting Mastery",
    subtitle: "IP math · CIDR, subnet masks, fast calculations",
    level: "Beginner → Intermediate",
    channel: "Practical Networking",
    playlistTitle: "Subnetting Mastery (Practical Networking)",
    url: "https://www.youtube.com/playlist?list=PLIFyRwBY_4bQUE4IB5c4VPRyDoLgOdExE",
    angle:
      "CIDR, subnet masks aur IP calculations ko fast aur painless banata hai — pen-paper se dimaag tak.",
    focus: ["CIDR", "Subnet Masks", "IP Math", "VLSM"],
  },
  {
    number: 4,
    slug: "computer-networks-neso",
    name: "Computer Networks Deep Dive",
    subtitle: "Transport/Application layer protocols · clean fundamentals",
    level: "Intermediate",
    channel: "Neso Academy",
    playlistTitle: "Computer Networks (Neso Academy)",
    url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx",
    angle:
      "Transport aur Application layer protocols, plus clean technical fundamentals — concept clarity ke liye.",
    focus: ["TCP", "UDP", "HTTP", "DNS", "TLS", "Application Layer"],
  },
  {
    number: 5,
    slug: "free-ccna-jeremy",
    name: "CCNA 200-301 Core",
    subtitle: "Industry gold standard · routing, switching, VLANs",
    level: "Intermediate → Advanced",
    channel: "Jeremy's IT Lab",
    playlistTitle:
      "Free CCNA v1.1 200-301 | Complete Course 2026 (Jeremy's IT Lab)",
    url: "https://www.youtube.com/playlist?list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ",
    angle:
      "Routing, switching, VLANs aur real-world network engineering — CCNA 200-301 ka free full course.",
    focus: ["CCNA 200-301", "Routing", "Switching", "VLANs", "Network Engineering"],
  },
  {
    number: 6,
    slug: "free-ccna-david-bombal",
    name: "CCNA Hands-On Labs",
    subtitle: "Practical configuration & troubleshooting reps",
    level: "Intermediate → Advanced",
    channel: "David Bombal Tech",
    playlistTitle:
      "Free CCNA 200-301 Complete Practical Course v1.1 (David Bombal Tech)",
    url: "https://www.youtube.com/playlist?list=PLw6kwOJVj3MbMZ8B72ZgUryj8OSETC0ds",
    angle:
      "Practical configuration aur troubleshooting reps — commands ko keyboard pe actually type karo.",
    focus: ["Hands-On Labs", "Configuration", "Troubleshooting", "CLI"],
  },
  {
    number: 7,
    slug: "wireshark-masterclass",
    name: "Wireshark Masterclass",
    subtitle: "Live packet analysis · TCP handshakes, latency debugging",
    level: "All levels",
    channel: "Chris Greer",
    playlistTitle: "Wireshark Masterclass (Chris Greer)",
    url: "https://www.youtube.com/playlist?list=PLW8bTPfXNGdC5Co0VnBK1yVzAwSSphzpJ",
    angle:
      "Real traffic capture, TCP handshakes aur latency debugging — packets ko aankhon se dekho.",
    focus: ["Wireshark", "Packet Capture", "TCP Handshakes", "Latency Debugging"],
  },
];

export const NETWORKING_PHASES: NetworkingPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "Build the mental model: how data moves",
    summary:
      "Step 1 se shuru karo. Packet, switch, router, OSI aur TCP/IP ka clear picture bane — tabhi baaki sab aasan lagega.",
    pillars: [1],
    tasks: [
      "Ek packet laptop se server tak kaise jaata hai — step by step draw karo.",
      "OSI ki 7 layers aur TCP/IP ki 4 layers ko side-by-side map karo.",
      "Hub vs switch vs router ka difference apne words me likho.",
      "Ping, traceroute aur nslookup chala ke dekho ki output ka meaning kya hai.",
    ],
    deliverable:
      "1-page diagram: packet ka safar + OSI/TCP-IP mapping + ping/traceroute outputs ke notes.",
  },
  {
    step: "02",
    weeks: "Weeks 3–4",
    title: "Core protocols & IP math",
    summary:
      "Step 2 se exam aur interview theory pakdo, aur Step 3 se subnetting ki speed banao. Dono saath chalao.",
    pillars: [2, 3],
    tasks: [
      "TCP vs UDP, flow control (sliding window) aur congestion control samjho.",
      "Routing algorithms, ARP, DHCP, NAT aur ICMP ke basics.",
      "Subnetting ke 20 practice problems timer laga ke solve karo — CIDR, masks, host count.",
      "Har protocol ka 2-line interview answer + ek chhota diagram banao.",
    ],
    deliverable:
      "Protocol cheat-sheet + subnetting worksheet (20 solved problems, 5 min ke andar).",
  },
  {
    step: "03",
    weeks: "Weeks 5–6",
    title: "Transport & application layer deep dive",
    summary:
      "Step 4 me Neso Academy ke saath TCP/UDP ports, HTTP, DNS, TLS aur email protocols ko clean tareeke se cover karo.",
    pillars: [4],
    tasks: [
      "TCP connection setup/teardown (3-way handshake, 4-way close) ke steps likho.",
      "HTTP methods, status codes, headers aur cookies ko real request me dekho.",
      "DNS ka flow trace karo: browser cache → resolver → root → TLD → authoritative.",
      "HTTPS/TLS handshake ke steps summary karo.",
    ],
    deliverable:
      "Transport/Application layer notes + ek URL open hone ka complete flow (DNS + TCP + TLS + HTTP).",
  },
  {
    step: "04",
    weeks: "Weeks 7–9",
    title: "CCNA core: routing, switching & VLANs",
    summary:
      "Step 5 (Jeremy's IT Lab) me real network engineering shuru hoti hai: routing protocols, switching aur VLANs.",
    pillars: [5],
    tasks: [
      "Static routing aur dynamic routing (OSPF) ke basics.",
      "Switching, VLANs, trunking aur inter-VLAN routing configure karo.",
      "ACLs, STP aur wireless fundamentals samjho.",
      "Cisco Packet Tracer (free) me ek small office network banao.",
    ],
    deliverable:
      "Packet Tracer lab: 2 VLANs + inter-VLAN routing + OSPF + ACL, with labelled topology diagram.",
  },
  {
    step: "05",
    weeks: "Weeks 10–11",
    title: "Hands-on labs & troubleshooting",
    summary:
      "Step 6 (David Bombal) me commands ko type karo aur broken networks ko fix karna seekho.",
    pillars: [6],
    tasks: [
      "CLI commands practice karo: show ip interface brief, show ip route, show vlan brief.",
      "Network ke 5 common failures create karo aur khud fix karo.",
      "Lab ke configs GitHub pe push karo.",
      "Mock CCNA-style questions solve karo.",
    ],
    deliverable:
      "5 troubleshooting case files: problem, commands used, root cause, fix, aur lesson.",
  },
  {
    step: "06",
    weeks: "Week 12+",
    title: "Live packet analysis with Wireshark",
    summary:
      "Step 7 (Chris Greer) se real traffic capture karke TCP handshakes aur latency ko packets me dekho.",
    pillars: [7],
    tasks: [
      "Wireshark capture karo: ek TCP handshake, DNS query aur TLS handshake identify karo.",
      "Capture filters aur display filters practice karo.",
      "Ek slow website ke packets me latency ka reason find karo.",
      "Apne best capture ka analysis 1 page me likho.",
    ],
    deliverable:
      "2 Wireshark analysis notes: TCP handshake breakdown + slow-request latency root cause.",
  },
];

export const NETWORKING_RULES = [
  {
    step: "01",
    title: "Capture everything",
    body: "Har concept ke baad Wireshark kholo. Jo padha hai use packets me dekho — tabhi textbook theory dimaag me baithti hai.",
  },
  {
    step: "02",
    title: "Lab is free",
    body: "Cisco Packet Tracer free hai. Har phase ka lab banao, configs GitHub pe push karo aur topology diagram bhi rakho.",
  },
  {
    step: "03",
    title: "Subnet daily",
    body: "Roz 5 minute, 2 subnetting problems. 30 din me CIDR aur masks pen-paper pe 10 second me nikalne lagenge.",
  },
  {
    step: "04",
    title: "Explain out loud",
    body: "Har protocol ka 2-line answer + ek diagram banao. Interview me yahi answer kaam aata hai.",
  },
];
