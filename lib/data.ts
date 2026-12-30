import { links } from "./links";

export type ExperienceCategory = "all" | "swe" | "research" | "teaching";

export type Experience = {
  id: string;
  company: string;
  team?: string;
  supervisor?: { name: string; href: string };
  title: string;
  location: string;
  timeframe: string;
  categories: ExperienceCategory[];
  highlights: string[];
  tags: string[];
  order: number;
  status?: string;
  detailHref?: string;
  actionHref?: string;
  actionLabel?: string;
  awardHref?: string;
  actionExternal?: boolean;
};

export const experiences: Experience[] = [
  {
    id: "aisci-2027",
    company: "AI Safety Collective at Irvine",
    title: "Research Mentor · Evaluation Awareness",
    timeframe: "Jan 5–26, 2027 · Upcoming",
    location: "",
    categories: ["teaching"],
    highlights: [
      "I’ll mentor a small team studying when an AI model notices it’s being tested.",
      "We’ll keep the final request the same and vary how much routine work comes first. Then we’ll check how often the model flags the situation as a test."
    ],
    tags: ["AI safety", "Model evaluations", "Mentorship"],
    actionHref: links.aisci,
    actionLabel: "Read the project plan",
    order: 20270105
  },
  {
    id: "arena-9",
    company: "ARENA 9.0",
    title: "Fellow · ML Engineering for AI Safety and Alignment",
    timeframe: "Oct – Nov 2026",
    location: "London, UK",
    categories: ["research", "swe"],
    highlights: [
      "I was one of 30 fellows selected from 700 applicants.",
      "I learned to trace how transformers make decisions, train agents with reinforcement learning, and design evaluations for language models.",
      "For my capstone, I explored homeostasis as an approach to alignment. Could the way living systems keep themselves in balance teach us something about building AI?",
      "I met a lot of people I’d happily spend another month puzzling through these questions with."
    ],
    tags: ["Mechanistic interpretability", "Reinforcement learning", "LLM evaluations", "Alignment science"],
    actionHref: links.arena,
    actionLabel: "Explore the ARENA curriculum",
    order: 20261106
  },
  {
    id: "boosted-2026",
    company: "Boosted.ai",
    team: "Fintech startup · Reliability Team",
    title: "SWE Intern",
    location: "Toronto, ON",
    timeframe: "Jan 2026 – Apr 2026 · W26",
    categories: ["swe"],
    detailHref: "/experience/boosted-ai",
    highlights: [
      "Built an end-to-end LLM-powered recommendation engine as a standalone service, from architecture to production integration design.",
      "Designed a multi-stage ranking pipeline and diversity-aware assignment strategy for agent template + stock recommendations.",
      "Built an abstract gRPC client library for centralized retries, timeout configs, and pooling mode selection.",
      "Improved latency by up to 10x."
    ],
    tags: ["Recommender", "Agent evals", "gRPC", "Infra"],
    order: 202604
  },
  {
    id: "apart-research-2026",
    company: "Apart Research",
    team:
      "Secure Program Synthesis Fellowship · Mentored by Max von Hippel (Anduril Industries, Benchify)",
    title: "Research Fellow · Formal Verification of AI Agent Tool Calls",
    location: "Contract Part-time",
    timeframe: "Jun 2026 – Nov 2026",
    categories: ["research"],
    highlights: [
      "I worked on a system that checks an AI agent’s tool calls against explicit permissions at runtime, without relying on another model to judge them.",
      "I translated policies from a high-level DSL into LTLf formulas for runtime monitoring and worked on checking soundness in Lean 4.",
      "I explored how to combine Claude Code-style prompts for individual tools with AWS IAM-style policies, including rules about where data came from and where it could go.",
      "I worked on evaluations using AgentDojo and AI control benchmarks, with the goal of releasing an open-source implementation and submitting a short paper to ETAPS/TACAS 2027."
    ],
    tags: ["AI security", "Runtime monitoring", "LTLf", "Lean 4", "Program synthesis"],
    order: 202611
  },
  {
    id: "pac-bayes-2026",
    company: "University of Toronto",
    team: "Department of Computer Science · Supervised by Prof. Tim G. J. Rudner",
    title: "Student Researcher · AI Trustworthiness & Safety",
    location: "Toronto, ON · Contract Part-time",
    timeframe: "May 2026 – Dec 2026",
    categories: ["research"],
    highlights: [
      "Studied AI trustworthiness and safety through uncertainty, interpretability, and non-vacuous PAC-Bayes generalization.",
      "Built a Qwen3 + Aegis 2.0 safety-classification pipeline to compare reasoning and non-reasoning inference, prompt sensitivity, and safe-versus-unsafe recall tradeoffs.",
      "Trained compressed LoRA and LoRA-XS adapters to study how adapter size and validation error relate to PAC-Bayes guarantees.",
      "Co-supervised by Tom Lamb and Vasisht Duddu."
    ],
    tags: ["AI safety", "PAC-Bayes", "Qwen3", "LoRA-XS", "Interpretability"],
    order: 202612
  },
  {
    id: "microsoft-s25",
    company: "Microsoft",
    team: "Outlook EAT (Enterprise Adoption Team)",
    title: "SWE Intern",
    location: "Redmond, WA · On-site",
    timeframe: "Jun 2025 – Aug 2025",
    categories: ["swe"],
    highlights: [
      "Designed a native-to-web bridge integrating legacy PST into new Outlook.",
      "Built a pipeline with MAPI + Win32GQL + GraphQL to surface local task data in React/TypeScript.",
      "Shipped across 3 codebases spanning Rust, C++, TypeScript, React, and GraphQL."
    ],
    tags: ["Rust", "C++", "TypeScript", "React", "GraphQL", "Windows", "MAPI"],
    order: 202508
  },
  {
    id: "dsi-2025",
    company: "Data Sciences Institute",
    team: "University of Toronto",
    supervisor: { name: "Prof. Samin Aref", href: links.aref },
    title: "Researcher",
    location: "Contract · Toronto / Remote",
    timeframe: "Apr 2025 – Nov 2025",
    categories: ["research"],
    actionHref: links.paper,
    awardHref: links.award,
    actionLabel: "Read the paper (PDF)",
    actionExternal: true,
    highlights: [
      "I was fortunate to receive a grant of CAD 7,200 from the Data Sciences Institute to support this research.",
      "I co-first authored “Sliced-Wasserstein Distribution Alignment Loss Improves the Ultra-Low-Bit Quantization of Large Language Models” during my summer research fellowship.",
      "Our paper won the Best Paper Award at ICAART 2026.",
      "Explored weight and activation quantization using mathematical optimization for efficient LLM training/inference.",
      "Collaborated on applied research, experimentation, and writing."
    ],
    tags: ["LLM quantization", "Optimization", "PyTorch", "Research", "Paper writing"],
    order: 202511
  },
  {
    id: "marl-2026",
    company: "University of Toronto",
    team: "Department of Computer Science · Supervised by Prof. Peter Marbach",
    title: "Student Researcher · Multi-Agent Reinforcement Learning",
    location: "Toronto, ON · Contract Part-time",
    timeframe: "May 2026 – Dec 2026",
    categories: ["research"],
    actionHref: "https://www.cs.toronto.edu/~marbach/WEB/research.html",
    actionLabel: "View related research",
    actionExternal: true,
    highlights: [
      "Our paper was accepted to AAMAS 2027 Findings.",
      "Worked on the theoretical foundations of multi-agent reinforcement learning using Observer-Actor Systems.",
      "Studied how mathematical coordination models can help multiple agents share information and behave predictably.",
      "Drew on ideas from sociology, opinion dynamics, economics, game theory, and social network analysis."
    ],
    tags: ["MARL", "Observer-Actor Systems", "Game theory", "Social networks", "RL"],
    order: 202612
  },
  {
    id: "taisi-2026",
    company: "Toronto AI Safety Initiative",
    team: "Summer Intensive",
    title: "AI Safety Intensive Participant",
    location: "Toronto, ON",
    timeframe: "Summer 2026",
    status: "Current",
    categories: ["research"],
    actionHref: "https://www.taisi.ca/",
    actionLabel: "Visit TAISI",
    actionExternal: true,
    highlights: [
      "Joining a summer technical intensive on AI safety topics including threat models, mechanistic interpretability, RLHF, and scalable oversight.",
      "Building technical projects and writeups through hands-on afternoon sessions.",
      "Learning alongside AI safety researchers through a weekend format compatible with summer research."
    ],
    tags: ["AI safety", "Mechanistic interpretability", "RLHF", "Scalable oversight"],
    order: 202607
  },
  {
    id: "stackadapt-w25",
    company: "StackAdapt",
    team: "Platform Planning",
    title: "SWE Intern",
    location: "Toronto, ON",
    timeframe: "Jan 2025 – Apr 2025",
    categories: ["swe"],
    highlights: [
      "Led full-stack geo-radius targeting for campaign forecast planning (CSV upload, validation, API translation, live map editing).",
      "Built backend flows for S3 uploads, geocode API triggers, pseudo-zip generation, and forecast model attachment.",
      "Authored specs, split tickets, ran estimations, and facilitated weekly cross-team syncs.",
      "Hosted a Tech Tune-Up on SOLID principles and React best practices."
    ],
    tags: ["React", "TypeScript", "Ruby on Rails", "GraphQL"],
    order: 202504
  },
  {
    id: "microsoft-s24",
    company: "Microsoft",
    team: "Outlook Enterprise Adoption",
    title: "SWE & PM Intern",
    location: "Redmond, WA",
    timeframe: "May 2024 – Aug 2024",
    categories: ["swe"],
    highlights: [
      "Designed MRU sorting and intelligent pinning for Outlook’s MetaOS apps.",
      "Implemented acquisition signal capture, MRU sorting algorithms, and resilient edge-case handling.",
      "Aligned engineering, product, and design stakeholders; authored a reviewed technical spec in month one.",
      "Shipped pin tip frequency tuning informed by user behavior analysis; features landed and awaiting flight."
    ],
    tags: ["TypeScript", "React", "GraphQL", "Product Management"],
    order: 202408
  },
  {
    id: "teaching-w24",
    company: "University of Toronto",
    team: "Contract Part-time",
    title: "Teaching Assistant",
    location: "Toronto, ON · On-site",
    timeframe: "Jan 2024 - Apr 2024",
    status: "4 months",
    categories: ["teaching"],
    highlights: [
      "Winter 2024: MAT A37 - Calculus II for Mathematical Science and CSC A67 - Discrete Mathematics.",
      "Prepared and conducted weekly tutorials and office hours.",
      "Delivered a final review seminar for about 150 students."
    ],
    tags: ["Teaching", "MAT A37", "CSC A67", "Tutorials", "Office hours"],
    order: 20240410
  },
  {
    id: "scotiabank-w24",
    company: "Scotiabank",
    team: "AI/ML Research",
    title: "SWE & ML Research Intern",
    location: "Toronto, ON",
    timeframe: "Jan 2024 – Apr 2024",
    categories: ["swe", "research"],
    highlights: [
      "Built machine learning pipelines for document classification with scalable performance.",
      "Created a full-stack data pipeline linking user event signals into unified MongoDB events.",
      "Generated relevance judgments via SDBN click model and expanded the feature store.",
      "Implemented Learning-to-Rank models with pairwise SVM to strengthen personalized rankings."
    ],
    tags: ["JavaScript", "Feature Engineering", "Signal Boosting", "LTR", "SVM", "Solr", "SQL"],
    order: 20240420
  }
];

export const principles = [
  {
    title: "Human-first engineering",
    copy: "Clarity, usability, reliability — products that feel considered."
  },
  {
    title: "Ship → learn → iterate",
    copy: "Fast feedback loops, measured impact, and steady delivery."
  },
  {
    title: "Venture-minded builder",
    copy: "Turning bold ideas into outcomes with product sense and rigor."
  }
];

export const outsideWork = [
  { title: "Hikes & paddle boarding", emoji: "🏔️" },
  { title: "Tea over coffee chats", emoji: "🍵" },
  { title: "Reading design blogs", emoji: "📚" }
];

export const optimizationFocus = [
  "Performance and reliability",
  "Accessible UX",
  "Collaborative product development"
];

export const contactSuggestions = [
  "Product ideas",
  "Research",
  "Internships",
  "Hikes"
];
