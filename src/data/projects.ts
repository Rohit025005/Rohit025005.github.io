export type ProjectCategory = "AI & Agents" | "Systems & Infra" | "Backend & APIs";

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  language: string;
  badge: string;
  description: string;
  highlights: string[];
  tags: string[];
  url: string;
}

export const PROJECTS: Project[] = [
  {
    id: "cti-rag",
    name: "CTI-rag",
    category: "AI & Agents",
    language: "Python",
    badge: "Final Year Project",
    description:
      "Multi-agent Cyber Threat Intelligence RAG pipeline that extracts attacker behaviours from threat reports, maps them to MITRE ATT&CK techniques, and generates validated Sigma and YARA detection rules.",
    highlights: [
      "4-agent orchestrator with automated pySigma & YARA syntax retry loop",
      "ChromaDB vector retrieval over MITRE ATT&CK v20 techniques",
      "Evaluated against plain-LLM baselines on precision, recall, and rule validity",
    ],
    tags: ["Python", "Multi-Agent", "RAG", "MITRE ATT&CK", "Sigma / YARA"],
    url: "https://github.com/Rohit025005/CTI-rag",
  },
  {
    id: "dfs-java",
    name: "Distributed-file-storage-system",
    category: "Systems & Infra",
    language: "Java",
    badge: "Systems Core",
    description:
      "Fault-tolerant distributed file storage engine written in Java, implementing 64KB block chunking, round-robin replication across storage nodes, and automatic failover recovery.",
    highlights: [
      "64KB deterministic file chunking and block metadata indexing",
      "Round-robin replication strategy for balanced node utilization",
      "Automatic failover detection to preserve read availability",
    ],
    tags: ["Java", "Distributed Systems", "Replication", "Failover"],
    url: "https://github.com/Rohit025005/Distributed-file-storage-system",
  },
  {
    id: "flux-cli",
    name: "Flux-CLI",
    category: "AI & Agents",
    language: "JavaScript",
    badge: "Pinned",
    description:
      "AI-powered command-line tool featuring conversational chat, tool-augmented execution (Google Search, code execution, URL analysis), autonomous app generation, and saved conversation history.",
    highlights: [
      "Three operational modes: chat, tool-augmented reasoning, and app generation",
      "Persistent conversation history backed by PostgreSQL & BetterAuth",
      "Built with Node.js, Express, Next.js, and Commander.js",
    ],
    tags: ["Node.js", "Commander.js", "PostgreSQL", "Next.js", "BetterAuth"],
    url: "https://github.com/Rohit025005/Flux-CLI",
  },
  {
    id: "whatsapp-router",
    name: "Message-Notification-Router",
    category: "AI & Agents",
    language: "Python",
    badge: "Top 20% (#395/1,983)",
    description:
      "AI-Powered WhatsApp Message Notification Router built during HackerRank’s 24-hour AI Orchestrate hackathon, ranking #395 out of 1,983 competing teams.",
    highlights: [
      "Classifies and prioritizes incoming messages using LLM orchestration",
      "Routes urgent notifications autonomously based on context rules",
      "Engineered and shipped end-to-end in 24 hours",
    ],
    tags: ["Python", "AI Orchestration", "Hackathon Top 20%", "Routing"],
    url: "https://github.com/Rohit025005/Message-Notification-Router",
  },
  {
    id: "caching-proxy",
    name: "caching-reverse-proxy",
    category: "Systems & Infra",
    language: "Python",
    badge: "Pinned",
    description:
      "CLI-based HTTP reverse proxy server featuring in-memory request caching, canonical cache keys, and configurable header filtering.",
    highlights: [
      "In-memory cache layer with canonical key normalization",
      "Clean header filtering and upstream forwarding in Python",
      "CLI flags for port binding, origin URL, and cache invalidation",
    ],
    tags: ["Python", "HTTP", "Reverse Proxy", "Caching"],
    url: "https://github.com/Rohit025005/caching-reverse-proxy",
  },
  {
    id: "evidence-review",
    name: "Multi-Modal-Evidence-Review",
    category: "AI & Agents",
    language: "Python",
    badge: "Pinned",
    description:
      "Multi-modal claim verification system that evaluates damage claims across car, laptop, and package categories using images, claim conversation, user history, and evidence rules.",
    highlights: [
      "Cross-references visual evidence with conversational claim context",
      "Enforces minimum evidence thresholds per asset category",
      "Tracks user claim history for consistency checks",
    ],
    tags: ["Python", "Multi-Modal AI", "Verification", "HackerRank"],
    url: "https://github.com/Rohit025005/Multi-Modal-Evidence-Review-hackerrank",
  },
  {
    id: "echotag",
    name: "EchoTag Audio Fingerprinting",
    category: "Systems & Infra",
    language: "Python",
    badge: "In Progress",
    description:
      "11-phase Shazam-style audio recognition engine implementing WAV decoding, FFT spectrograms, constellation peak extraction, anchor-target hashing, SQLite indexing, FastAPI, and live mic capture.",
    highlights: [
      "Core DSP pipeline (Phases 1–9) built using Python 3.11+ standard library",
      "FastAPI + Uvicorn REST API (Phase 10) and live mic capture via sounddevice",
      "Inspired by Avery Wang’s 2003 audio fingerprinting architecture",
    ],
    tags: ["Python", "FFT / DSP", "SQLite", "FastAPI", "NumPy"],
    url: "https://github.com/Rohit025005",
  },
  {
    id: "proxylogiq",
    name: "ProxyLogIQ",
    category: "Systems & Infra",
    language: "Java",
    badge: "Pinned",
    description:
      "Java-based proxy log intelligence and parsing utility built for structured inspection of proxy traffic logs.",
    highlights: [
      "Modular Java architecture for parsing and analyzing proxy logs",
      "Pinned showcase repository on GitHub",
    ],
    tags: ["Java", "Log Analysis", "Systems"],
    url: "https://github.com/Rohit025005/ProxyLogIQ",
  },
  {
    id: "log-anomaly",
    name: "Log-Anomaly-Detector-",
    category: "AI & Agents",
    language: "Python",
    badge: "Pinned",
    description:
      "Python pipeline for automated anomaly detection across system and application logs.",
    highlights: [
      "Identifies abnormal patterns and outliers in structured/unstructured logs",
      "Pinned showcase repository on GitHub",
    ],
    tags: ["Python", "Anomaly Detection", "Observability"],
    url: "https://github.com/Rohit025005/Log-Anomaly-Detector-",
  },
  {
    id: "sub-tracking",
    name: "subscription-tracking-api",
    category: "Backend & APIs",
    language: "JavaScript",
    badge: "Pinned",
    description:
      "Backend API for automated subscription renewal email alerts using Upstash QStash, Resend, and Nodemailer.",
    highlights: [
      "Scheduled workflow triggers powered by QStash",
      "Transactional email delivery via Resend and Nodemailer",
    ],
    tags: ["JavaScript", "QStash", "Resend", "Nodemailer", "REST API"],
    url: "https://github.com/Rohit025005/subscription-tracking-api",
  },
  {
    id: "auth-api",
    name: "Auth-api",
    category: "Backend & APIs",
    language: "JavaScript",
    badge: "Security",
    description:
      "Production-oriented authentication service implementing JWT tokens, two-factor authentication (2FA), and role-based access control (RBAC).",
    highlights: [
      "Stateless JWT authentication with refresh & role guards",
      "Two-factor authentication (2FA) verification flow",
    ],
    tags: ["JavaScript", "JWT", "2FA", "RBAC", "Node.js"],
    url: "https://github.com/Rohit025005/Auth-api",
  },
  {
    id: "postly",
    name: "Postly",
    category: "Backend & APIs",
    language: "Python",
    badge: "Full Stack",
    description:
      "Full-stack social media platform with real-time feed, media uploads, and user authentication built with FastAPI, SQLAlchemy, Cloudinary, JWT, and React.",
    highlights: [
      "FastAPI + SQLAlchemy backend with JWT user authentication",
      "Cloudinary media pipeline for image and video posts",
    ],
    tags: ["FastAPI", "SQLAlchemy", "Cloudinary", "JWT", "React"],
    url: "https://github.com/Rohit025005/Postly",
  },
];

export const FILTERS = ["All", "AI & Agents", "Systems & Infra", "Backend & APIs"] as const;
export type Filter = (typeof FILTERS)[number];
