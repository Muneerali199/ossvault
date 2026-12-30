export type OopsFormat = "Playlist";

export interface OopsResource {
  number: number;
  slug: string;
  name: string;
  subtitle: string;
  level: string;
  channel: string;
  playlistTitle: string;
  url: string;
  format: OopsFormat;
  videos: number;
  angle: string;
  focus: string[];
}

export interface OopsPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  resources: number[];
  tasks: string[];
  deliverable: string;
}

export interface OopsPillar {
  number: number;
  name: string;
  hindi: string;
  definition: string;
  realWorld: string;
  tip: string;
}

export interface OopsConcept {
  number: number;
  title: string;
  category: string;
  summary: string;
  interviewQuestion: string;
}

export interface OopsSolid {
  letter: string;
  name: string;
  rule: string;
  bad: string;
  good: string;
}

export interface OopsPatternGroup {
  group: string;
  use: string;
  patterns: Array<{ name: string; oneLiner: string }>;
}

export interface OopsArtifact {
  step: string;
  title: string;
  body: string;
}

export interface OopsRule {
  step: string;
  title: string;
  body: string;
}

export interface OopsFaq {
  question: string;
  answer: string;
}

export const OOPS_RESOURCES: OopsResource[] = [
  {
    number: 1,
    slug: "oops-kunal-kushwaha-java",
    name: "OOP Foundations in Java",
    subtitle: "Object Oriented Programming (OOP) in Java Course · classes, objects & 4 pillars",
    level: "Beginner",
    channel: "Kunal Kushwaha",
    playlistTitle: "Object Oriented Programming (OOP) in Java Course",
    url: "https://www.youtube.com/playlist?list=PL9gnSGHSqcno1G3XjUbwzXHL8_EttOuKk",
    format: "Playlist",
    videos: 7,
    angle:
      "Java me OOP ka clean foundation — classes, objects, constructors, packages, static, singleton, inheritance, polymorphism, encapsulation, abstraction, access control, abstract classes aur interfaces, interview-ready examples ke saath.",
    focus: ["Classes & Objects", "4 Pillars", "Interfaces", "Access Control", "Java"],
  },
  {
    number: 2,
    slug: "oops-safdar-dogar-cpp",
    name: "C++ OOP Full Course",
    subtitle: "Object Oriented Programming (OOP) Using C++ [Full Course] · Urdu/Hindi",
    level: "Beginner → Intermediate",
    channel: "Safdar Dogar",
    playlistTitle: "Object Oriented Programming (OOP) Using C++ [Full Course]",
    url: "https://www.youtube.com/playlist?list=PLduM7bkxBdOekXfkEqIBAivzG99V2LrAS",
    format: "Playlist",
    videos: 91,
    angle:
      "C++ me OOP ki practical depth — classes, objects, member functions, getters/setters, constructors, inheritance aur polymorphism ko Urdu/Hindi me step-by-step code karke samjho.",
    focus: ["C++", "Constructors", "Member Functions", "Inheritance", "Urdu/Hindi"],
  },
  {
    number: 3,
    slug: "oops-iit-roorkee-fundamentals",
    name: "Academic Fundamentals",
    subtitle: "Fundamentals of Object Oriented Programming · IIT Roorkee lecture series",
    level: "Beginner → Intermediate",
    channel: "IIT Roorkee July 2018",
    playlistTitle: "Fundamentals of Object Oriented Programming",
    url: "https://www.youtube.com/playlist?list=PLLy_2iUCG87Ah844iZW3w3nzWSTA8KSZA",
    format: "Playlist",
    videos: 65,
    angle:
      "Prof. Balasubramanian Raman ke structured lectures — classes and objects se shuru karke C++ me encapsulation, inheritance, polymorphism aur abstraction ki rigorous academic foundation.",
    focus: ["Academic Depth", "C++", "Classes & Objects", "Inheritance", "Polymorphism"],
  },
  {
    number: 4,
    slug: "oops-itsruntym-placement-java",
    name: "Placement-Focused Java OOP",
    subtitle: "Master OOP in Java (With Placement Focus) · concepts, SOLID, design patterns & project",
    level: "Intermediate",
    channel: "Itsruntym",
    playlistTitle:
      "Master OOP in Java (With Placement Focus)– Full Course Concepts, SOLID, Design Patterns & Project",
    url: "https://www.youtube.com/playlist?list=PLh_njhZ_MgIlTDIOXi-Wc4p8Kslw5R1ET",
    format: "Playlist",
    videos: 28,
    angle:
      "Placement-focused Java OOP — constructors, static, inheritance ke advantages/disadvantages, coupling, SOLID, design patterns aur ek end-to-end project, interview questions ke saath.",
    focus: ["Placement Prep", "SOLID", "Coupling & Cohesion", "Design Patterns", "Project"],
  },
  {
    number: 5,
    slug: "oops-curious-coder-design-patterns",
    name: "Design Patterns in Java",
    subtitle: "Creational, Structural, Behavioral patterns & SOLID principles",
    level: "Intermediate → Advanced",
    channel: "The Curious Coder",
    playlistTitle:
      "Design Patterns in Java | Creational, Structural, Behavioral | SOLID principles",
    url: "https://www.youtube.com/playlist?list=PLwsTfOnizFBwXqnxORopxQrGsdPCr2Rbq",
    format: "Playlist",
    videos: 14,
    angle:
      "SOLID principles ka full course aur real-world design patterns — Factory, Abstract Factory, Builder, Strategy, Observer aur baaki patterns ko Java examples aur interview questions ke saath samjho.",
    focus: ["Design Patterns", "SOLID", "Factory", "Builder", "Strategy"],
  },
  {
    number: 6,
    slug: "oops-thinkx-academy-ood",
    name: "Object Oriented Design (LLD)",
    subtitle: "Object Oriented Design · LLD roadmap, SOLID in design",
    level: "Intermediate",
    channel: "ThinkX Academy",
    playlistTitle: "Object Oriented Design",
    url: "https://www.youtube.com/playlist?list=PL5-M_tYf311b7Pk0OsvUjV-9yd7vSA5mM",
    format: "Playlist",
    videos: 10,
    angle:
      "Object-oriented design ki soch — LLD roadmap, SOLID principles ko design problems par apply karna, class responsibilities aur relationships clear karna.",
    focus: ["OOD", "LLD Roadmap", "SOLID", "Class Design", "Responsibilities"],
  },
  {
    number: 7,
    slug: "oops-codewitharyan-lld-multithreading",
    name: "LLD + Multithreading Capstone",
    subtitle: "Low Level Design + MultiThreading Course · interview-style LLD",
    level: "Intermediate → Advanced",
    channel: "codeWithAryan",
    playlistTitle: "Low Level Design + MultiThreading Course",
    url: "https://www.youtube.com/playlist?list=PLpxM6m39X_t-Rk9lZVVD4U6JycAAIIEDW",
    format: "Playlist",
    videos: 44,
    angle:
      "Complete LLD course — OOP interview questions, SOLID/DRY/KISS/YAGNI, creational aur baaki design patterns, multithreading aur real interview-style LLD problems, structured approach ke saath.",
    focus: ["LLD", "Multithreading", "Design Patterns", "Interview Problems", "Java"],
  },
];

export const OOPS_PHASES: OopsPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "OOP foundations: classes, objects & 4 pillars",
    summary:
      "Kunal Kushwaha ki playlist se shuru karo. Classes, objects, constructors, packages, static, access control aur 4 pillars ka mental model banao — pehle Java me clean code likho, phir terminology pakdo.",
    resources: [1],
    tasks: [
      "Class, object, instance variable, method aur constructor ka difference apne words me likho.",
      "Encapsulation, abstraction, inheritance aur polymorphism — har pillar ka ek real-world example aur 5-line Java snippet banao.",
      "Abstract class vs interface, overloading vs overriding aur access modifiers ke notes banao.",
      "Ek Bank Account console app banao — private balance, deposit/withdraw validation, savings/current account inheritance aur overridden interest method.",
    ],
    deliverable:
      "Java OOP notes + Bank Account console app with encapsulation, inheritance and polymorphism.",
  },
  {
    step: "02",
    weeks: "Weeks 3–5",
    title: "C++ OOP & object lifecycle depth",
    summary:
      "Safdar Dogar ki C++ full course se wahi concepts doosri language me implement karo. Focus classes, member functions, getters/setters, constructors, inheritance aur polymorphism par rakho — object lifecycle ka strong feel banao.",
    resources: [2],
    tasks: [
      "Classes, objects, member functions aur getters/setters ke examples khud type karke run karo.",
      "Constructors, destructors aur object creation ke different tarike note karo.",
      "Inheritance aur polymorphism ko C++ me implement karo — virtual functions ka role samjho.",
      "Phase 1 ke Bank Account app ko C++ me port karo aur dono implementations compare karo.",
    ],
    deliverable:
      "C++ OOP cheatsheet + C++ Bank Account app + Java vs C++ comparison notes.",
  },
  {
    step: "03",
    weeks: "Weeks 6–8",
    title: "Academic rigor: design vocabulary & relationships",
    summary:
      "IIT Roorkee ki lecture series se fundamentals ko academic depth do — classes and objects, encapsulation, inheritance, polymorphism aur abstraction ko formal definitions ke saath revise karo.",
    resources: [3],
    tasks: [
      "Playlist ke core lectures dekho aur har concept ki formal definition + apna example likho.",
      "Library Management System ka UML class diagram banao — Book, Member, Loan, Librarian aur unke relationships.",
      "Association, aggregation aur composition ko diagram me alag-alag identify karo.",
      "Ek concept ko Java aur C++ dono me implement karke language differences note karo.",
    ],
    deliverable:
      "UML class diagram + OOP vocabulary notes + Java/C++ implementation comparison.",
  },
  {
    step: "04",
    weeks: "Weeks 9–11",
    title: "Placement-focused OOP, SOLID & clean code",
    summary:
      "Itsruntym ki placement-focused Java playlist se interview angle pakdo — coupling, cohesion, SOLID principles, design patterns ka intro aur ek guided project ke through production-style thinking banao.",
    resources: [4],
    tasks: [
      "Tight coupling vs loose coupling ka example likho aur ek tightly coupled class design ko refactor karo.",
      "SOLID ke 5 principles ka ek-ek before/after code example banao.",
      "Playlist ke project ko follow karke apna mini project banao aur classes ki responsibilities document karo.",
      "10 common OOP interview questions ke structured answers likho — definition, example, trade-off.",
    ],
    deliverable:
      "SOLID before/after refactor + guided mini project + 10 OOP interview answers.",
  },
  {
    step: "05",
    weeks: "Weeks 12–14",
    title: "Design patterns in Java",
    summary:
      "The Curious Coder ki playlist se SOLID revise karo aur creational, structural aur behavioral patterns ko real-world examples ke saath samjho. Pattern ratne se pehle problem identify karna seekho.",
    resources: [5],
    tasks: [
      "Creational, structural aur behavioral patterns ka map banao — kaunsa pattern kis problem ko solve karta hai.",
      "Singleton, Factory Method, Builder, Strategy, Observer aur Decorator ko Java me implement karo.",
      "Har pattern ke liye ek 'kab use nahi karna' note bhi likho — over-engineering se bacho.",
      "Ek existing class design me 2 patterns apply karke before/after explain karo.",
    ],
    deliverable:
      "Design patterns repo with 6 patterns + pattern map + trade-off notes.",
  },
  {
    step: "06",
    weeks: "Weeks 15–16",
    title: "Object-oriented design (LLD) thinking",
    summary:
      "ThinkX Academy ki playlist se LLD ka process seekho — requirements ko classes me todna, responsibilities assign karna, relationships aur SOLID ko design me apply karna.",
    resources: [6],
    tasks: [
      "LLD interview approach likho — requirements → use cases → classes → relationships → interfaces → edge cases.",
      "Parking Lot ya Library Management ka low-level design banao — class diagram, interfaces aur key methods.",
      "Har class ki single responsibility clearly likho aur coupling/cohesion check karo.",
      "Apne design me ek naya requirement add karo aur dekho kitna code change karna padta hai — Open/Closed principle test karo.",
    ],
    deliverable:
      "LLD solution with UML class diagram, interfaces and design rationale.",
  },
  {
    step: "07",
    weeks: "Weeks 17–20",
    title: "LLD + multithreading capstone & interviews",
    summary:
      "codeWithAryan ki LLD + Multithreading course se complete interview-style practice karo. Multithreading ke basics, thread-safe design aur ek full LLD capstone project ke saath guide complete karo.",
    resources: [7],
    tasks: [
      "OOP rapid revision, SOLID/DRY/KISS/YAGNI aur design patterns ke interview questions cover karo.",
      "Multithreading ke core concepts seekho — thread lifecycle, race conditions, locks/synchronized aur thread-safe Singleton.",
      "Capstone banao: Splitwise, BookMyShow ya Parking Lot — UML diagram, Java code, README aur edge cases ke saath.",
      "2 mock LLD interviews do — 45 minute, think-aloud — aur feedback ke basis par design improve karo.",
    ],
    deliverable:
      "Published LLD capstone repo (UML + code + README) + multithreading notes + mock interview log.",
  },
];

export const OOPS_PILLARS: OopsPillar[] = [
  {
    number: 1,
    name: "Encapsulation",
    hindi: "Data aur behaviour ko ek capsule me band karna",
    definition:
      "Fields (data) aur methods (behaviour) ko ek class me bundle karna, aur internal state ko private rakhkar sirf safe public methods se access dena.",
    realWorld:
      "ATM machine — cash aur PIN internal rehte hain, aap sirf validated deposit/withdraw operations use karte ho.",
    tip: "Interview me sirf 'getters/setters' mat bolo — bolo encapsulation invariants protect karta hai aur invalid state ko class ke andar hi block karta hai.",
  },
  {
    number: 2,
    name: "Abstraction",
    hindi: "Complexity hide karo, sirf zaroori interface dikhao",
    definition:
      "Implementation details ko hide karke user ko sirf essential interface dena — 'kya hota hai' dikhta hai, 'kaise hota hai' nahi.",
    realWorld:
      "Car ka accelerator — aap pedal dabate ho, engine ke andar ka combustion process nahi dekhte.",
    tip: "Abstraction design-level hiding hai (interface/abstract class), encapsulation implementation-level hiding hai (private fields).",
  },
  {
    number: 3,
    name: "Inheritance",
    hindi: "Parent class ke properties/methods ko reuse ya extend karna",
    definition:
      "Ek child class parent class se properties aur methods inherit karti hai — ye 'is-a' relationship represent karta hai.",
    realWorld:
      "Vehicle → Car/Bike; Employee → Developer/Manager. Child class parent ka behaviour reuse karti hai aur apna add karti hai.",
    tip: "Har jagah inheritance mat use karo. Agar relationship 'has-a' hai to composition better hai — 'favor composition over inheritance'.",
  },
  {
    number: 4,
    name: "Polymorphism",
    hindi: "Ek interface, alag-alag forms",
    definition:
      "Ek hi method/interface different objects ke liye different behaviour dikhata hai — compile-time (overloading) aur runtime (overriding) polymorphism.",
    realWorld:
      "Payment interface — UPI, Card aur NetBanking sab same pay() call par alag tarike se payment process karte hain.",
    tip: "Runtime polymorphism = method overriding + parent reference. Interview me 'dynamic dispatch' aur 'extensibility' words use karo.",
  },
];

export const OOPS_CONCEPTS: OopsConcept[] = [
  {
    number: 1,
    title: "Class & Object",
    category: "Building block",
    summary:
      "Class ek blueprint hai (fields + methods), object us blueprint ka real instance hai. Class memory nahi leti; object leta hai.",
    interviewQuestion: "Class aur object me kya difference hai? Real example do.",
  },
  {
    number: 2,
    title: "Constructor & Destructor",
    category: "Object lifecycle",
    summary:
      "Constructor object creation par state initialize karta hai. C++ me destructor cleanup karta hai; Java me garbage collector memory manage karta hai.",
    interviewQuestion: "Constructor aur destructor ka role kya hai? C++ vs Java me difference?",
  },
  {
    number: 3,
    title: "Access Modifiers",
    category: "Building block",
    summary:
      "private, protected, public (aur Java me default/package-private) decide karte hain kaun member ko access kar sakta hai. Fields ko private rakhna encapsulation ka core hai.",
    interviewQuestion: "Fields ko private kyun rakhte hain? protected aur default me difference?",
  },
  {
    number: 4,
    title: "Static & Final / const",
    category: "Building block",
    summary:
      "static members class-level hote hain (object se nahi). final/const constants aur immutability ke liye use hote hain. Java me static nested class bhi hoti hai.",
    interviewQuestion: "Static variable aur instance variable me difference? final/const ka use?",
  },
  {
    number: 5,
    title: "Overloading vs Overriding",
    category: "Polymorphism",
    summary:
      "Overloading: same method name, different parameters, compile-time polymorphism. Overriding: child class parent ke method ko same signature se redefine karti hai, runtime polymorphism.",
    interviewQuestion: "Overloading aur overriding me difference, example ke saath samjhao.",
  },
  {
    number: 6,
    title: "Abstract Class vs Interface",
    category: "Abstraction",
    summary:
      "Abstract class partial implementation aur shared state de sakti hai. Interface contract define karta hai. Java me ek class multiple interfaces implement kar sakti hai, ek class sirf ek class extend karti hai.",
    interviewQuestion: "Abstract class kab use karein aur interface kab? Java 8 default methods ka role?",
  },
  {
    number: 7,
    title: "Association, Aggregation, Composition",
    category: "Relationships",
    summary:
      "Association = uses-a; Aggregation = has-a (weak ownership, part independently exist kar sakta hai); Composition = owns-a (strong ownership, parent destroy hua to part bhi).",
    interviewQuestion: "Aggregation aur composition me difference, real example ke saath.",
  },
  {
    number: 8,
    title: "Inheritance vs Composition",
    category: "Relationships",
    summary:
      "Inheritance 'is-a' hai, composition 'has-a'. Composition flexible hota hai, runtime par behaviour swap kar sakte ho aur fragile base class problem avoid hoti hai.",
    interviewQuestion: "Composition over inheritance kyun recommend karte hain?",
  },
  {
    number: 9,
    title: "Coupling & Cohesion",
    category: "Design principle",
    summary:
      "Coupling = classes ke beech dependency (kam honi chahiye). Cohesion = ek class ka focus (zyada honi chahiye). Goal: low coupling, high cohesion.",
    interviewQuestion: "Tight coupling aur loose coupling ka code example do.",
  },
  {
    number: 10,
    title: "SOLID Principles",
    category: "Design principle",
    summary:
      "SRP, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — maintainable aur extensible object-oriented design ke 5 pillars.",
    interviewQuestion: "SOLID ke 5 principles real code example ke saath explain karo.",
  },
  {
    number: 11,
    title: "UML Class Diagrams",
    category: "Design tool",
    summary:
      "Classes, fields, methods, visibility aur relationships (association, inheritance, composition, dependency) ko visualize karne ka standard tarika — LLD interview ka first step.",
    interviewQuestion: "Parking Lot ka class diagram banao aur relationships explain karo.",
  },
  {
    number: 12,
    title: "Design Patterns",
    category: "Design tool",
    summary:
      "Common design problems ke reusable solutions — Creational (object creation), Structural (object composition) aur Behavioral (interaction/responsibility).",
    interviewQuestion: "Factory aur Strategy pattern me difference? Kab kaunsa use karoge?",
  },
  {
    number: 13,
    title: "Object Lifecycle & Memory",
    category: "Object lifecycle",
    summary:
      "Stack vs heap, references, shallow vs deep copy, destructors aur garbage collection. C++ me copy/move semantics aur RAII important hain; Java me GC memory free karta hai.",
    interviewQuestion: "Shallow copy aur deep copy me difference? C++ destructor kab call hota hai?",
  },
  {
    number: 14,
    title: "Multithreading & Thread Safety",
    category: "Advanced",
    summary:
      "Shared mutable state, race conditions, locks/synchronized, immutable objects aur thread-safe design. LLD interviews me thread-safe Singleton aur producer-consumer common hain.",
    interviewQuestion: "Thread-safe Singleton kaise banaoge? Race condition kya hai?",
  },
];

export const OOPS_SOLID: OopsSolid[] = [
  {
    letter: "S",
    name: "Single Responsibility",
    rule: "Ek class ka ek hi reason to change ho — ek clear responsibility.",
    bad: "OrderService tax calculate karta hai, database save karta hai aur email bhi bhejta hai.",
    good: "OrderService, TaxCalculator, OrderRepository aur EmailNotifier — alag-alag responsibilities.",
  },
  {
    letter: "O",
    name: "Open/Closed",
    rule: "Code extension ke liye open ho, modification ke liye closed.",
    bad: "if/else switch me har naye payment method par purana code modify karna padta hai.",
    good: "PaymentMethod interface banao; naya UPI/Card/Wallet class add karo — purana code same rehta hai.",
  },
  {
    letter: "L",
    name: "Liskov Substitution",
    rule: "Child class parent ki jagah bina behaviour tode use ho sakti ho.",
    bad: "Square extends Rectangle — setWidth() se height bhi badal jaata hai aur expectations break hoti hain.",
    good: "Shape jaise common abstraction banao ya immutable design use karo; subtype ko parent ka contract follow karna chahiye.",
  },
  {
    letter: "I",
    name: "Interface Segregation",
    rule: "Bade interface ki jagah chhote, focused interfaces banao.",
    bad: "Worker interface me work(), eat(), sleep() — Robot ko eat/sleep implement karne padte hain.",
    good: "Workable, Eatable, Sleepable alag interfaces; Robot sirf Workable implement kare.",
  },
  {
    letter: "D",
    name: "Dependency Inversion",
    rule: "High-level modules concrete classes par nahi, abstractions par depend karein.",
    bad: "OrderService ke andar directly new MySQLDatabase() — testing aur swap mushkil.",
    good: "Database interface inject karo; MySQL/Postgres implementation runtime par pass karo.",
  },
];

export const OOPS_PATTERN_GROUPS: OopsPatternGroup[] = [
  {
    group: "Creational",
    use: "Object creation ko flexible aur controlled banao.",
    patterns: [
      { name: "Singleton", oneLiner: "Ek class ka sirf ek instance — config, logger." },
      { name: "Factory Method", oneLiner: "Object creation subclass decide karti hai." },
      { name: "Abstract Factory", oneLiner: "Related object families create karo." },
      { name: "Builder", oneLiner: "Complex object step-by-step banao." },
      { name: "Prototype", oneLiner: "Existing object ko clone karke naya banao." },
    ],
  },
  {
    group: "Structural",
    use: "Classes aur objects ko compose karke bade structures banao.",
    patterns: [
      { name: "Adapter", oneLiner: "Incompatible interfaces ko connect karo." },
      { name: "Decorator", oneLiner: "Runtime par behaviour add karo, inheritance ke bina." },
      { name: "Facade", oneLiner: "Complex subsystem ke liye simple interface." },
      { name: "Proxy", oneLiner: "Access control, caching ya lazy loading." },
      { name: "Composite", oneLiner: "Tree structure me part-whole hierarchy." },
    ],
  },
  {
    group: "Behavioral",
    use: "Objects ke beech interaction aur responsibility distribution handle karo.",
    patterns: [
      { name: "Strategy", oneLiner: "Algorithms ko runtime par swap karo." },
      { name: "Observer", oneLiner: "State change par subscribers ko notify karo." },
      { name: "Command", oneLiner: "Request ko object me encapsulate karo." },
      { name: "State", oneLiner: "State ke hisaab se behaviour change karo." },
      { name: "Template Method", oneLiner: "Algorithm skeleton, steps override karo." },
      { name: "Iterator", oneLiner: "Collection traverse karo bina internals expose kiye." },
    ],
  },
];

export const OOPS_RULES = [
  {
    step: "01",
    title: "Code along, sirf dekho mat",
    body: "Har video ke baad 10–15 minute khud code likho. OOP muscle memory se aati hai — syntax copy-paste se nahi.",
  },
  {
    step: "02",
    title: "Ek language pakdo, phir transfer karo",
    body: "Pehle Java ya C++ me ek language comfortably likho, phir doosri language me wahi concepts implement karo. Dono parallel me mix mat karo.",
  },
  {
    step: "03",
    title: "Design pehle, code baad me",
    body: "LLD problem par pehle classes, responsibilities aur relationships likho. UML banane ke baad code karo — interview me yahi approach dikhani hai.",
  },
  {
    step: "04",
    title: "Har design ka trade-off explain karo",
    body: "Pattern ya abstraction use karke ye bhi batao ki kitni complexity add hui aur kya alternative tha. Senior signal knowledge nahi, judgment hai.",
  },
];

export const OOPS_ARTIFACTS: OopsArtifact[] = [
  {
    step: "01",
    title: "OOP notes & cheatsheet",
    body: "4 pillars, class/object, constructor, overloading vs overriding, abstract class vs interface aur access modifiers — apne words me 2-page cheatsheet.",
  },
  {
    step: "02",
    title: "Java console app",
    body: "Bank Account ya Library Management — encapsulation, inheritance, polymorphism aur interfaces ke saath clean Java project.",
  },
  {
    step: "03",
    title: "C++ port + lifecycle notes",
    body: "Wahi app C++ me implement karo aur constructors/destructors, references aur object lifecycle ke differences note karo.",
  },
  {
    step: "04",
    title: "SOLID refactor",
    body: "Ek tightly coupled class design ka before/after refactor — har SOLID principle ka ek concrete example.",
  },
  {
    step: "05",
    title: "Design patterns repo",
    body: "6 patterns (Singleton, Factory, Builder, Strategy, Observer, Decorator) ka Java code, use-case aur trade-off README ke saath.",
  },
  {
    step: "06",
    title: "LLD capstone + mock log",
    body: "Splitwise/BookMyShow/Parking Lot ka UML + code + thread-safety notes, plus 2 mock LLD interviews ka feedback.",
  },
];

export const OOPS_FAQ: OopsFaq[] = [
  {
    question: "OOP kya hai aur kyun important hai?",
    answer:
      "Object-Oriented Programming ek programming paradigm hai jisme data aur behaviour ko objects me organize karte hain. Isse code modular, reusable, maintainable aur scalable banta hai — isliye Java, C++, Python, C# jaise languages aur LLD interviews me OOP core hai.",
  },
  {
    question: "OOP ke 4 pillars kya hain?",
    answer:
      "Encapsulation (data aur methods ko class me bundle karna aur state protect karna), Abstraction (complexity hide karke zaroori interface dena), Inheritance (parent se properties/methods reuse karna) aur Polymorphism (ek interface ke multiple behaviours — overloading aur overriding).",
  },
  {
    question: "Abstract class aur interface me kya difference hai?",
    answer:
      "Abstract class partial implementation aur shared state de sakti hai aur ek class sirf ek abstract class extend kar sakti hai. Interface ek contract define karta hai; Java me ek class multiple interfaces implement kar sakti hai. Shared code/state chahiye to abstract class, capability contract chahiye to interface.",
  },
  {
    question: "Method overloading aur overriding me difference?",
    answer:
      "Overloading me same method name hota hai lekin parameters different — ye compile-time polymorphism hai. Overriding me child class parent ke same-signature method ko redefine karti hai — ye runtime polymorphism hai.",
  },
  {
    question: "Composition vs inheritance — kab kya use karein?",
    answer:
      "Relationship 'is-a' ho aur parent ka contract naturally fit ho to inheritance use karo. 'Has-a' relationship ho, behaviour runtime par change karna ho ya fragile base class problem se bachna ho to composition use karo — design principle hai 'favor composition over inheritance'.",
  },
  {
    question: "SOLID principles kya hain?",
    answer:
      "Single Responsibility (ek class ka ek reason to change), Open/Closed (extension ke liye open, modification ke liye closed), Liskov Substitution (subtype parent ki jagah le sakta ho), Interface Segregation (chhote focused interfaces) aur Dependency Inversion (abstractions par depend karo, concrete implementations par nahi).",
  },
  {
    question: "Design patterns ki 3 categories kya hain?",
    answer:
      "Creational patterns object creation ko control karte hain (Singleton, Factory, Builder). Structural patterns objects/classes ko compose karte hain (Adapter, Decorator, Facade). Behavioral patterns interaction aur responsibility distribution handle karte hain (Strategy, Observer, Command).",
  },
  {
    question: "OOP aur LLD interview ki taiyari kaise karein?",
    answer:
      "Pehle ek language me OOP implement karo, phir SOLID ke before/after examples banao, 6–8 design patterns code karo aur 3–4 LLD problems (Parking Lot, Splitwise, BookMyShow) UML + code ke saath solve karo. Har design me trade-offs bolne ki practice karo.",
  },
  {
    question: "OOP ke liye Java ya C++ choose karein?",
    answer:
      "Dono seekho, par order decide karo: Java placement aur LLD interviews ke liye beginner-friendly hai; C++ object lifecycle, destructors aur memory semantics ki deeper understanding deta hai. Is guide me pehle Java foundations, phir C++ depth, phir Java LLD aur multithreading capstone rakha gaya hai.",
  },
  {
    question: "Ye playlists free hain aur kis language me hain?",
    answer:
      "Haan, saari 7 YouTube playlists free hain. Kuch playlists English me hain aur kuch Urdu/Hindi me (jaise Safdar Dogar ka C++ course); sabme code examples hain. Subtitles on karke apni comfortable speed par dekho.",
  },
];
