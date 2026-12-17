export const fallbackProjects = [
  {
    name: "SyncSpace",
    repo: "SyncSpace",
    language: "JavaScript",
    href: "https://github.com/Mayank-0399/SyncSpace",
    liveUrl: "https://syncspace-qupl.onrender.com/",
    description:
      "A unified realtime chat and demo wallet platform with JWT auth, Socket.IO presence, PostgreSQL persistence, private rooms with admin controls, transaction-safe transfers, and bill splitting."
  },
  {
    name: "Mini Redis Clone",
    repo: "MiniRedisClone",
    language: "C++",
    href: "https://github.com/Mayank-0399/MiniRedisClone",
    liveUrl: "",
    description:
      "A multi-threaded TCP key-value store in C++ with POSIX sockets, Redis-style commands (SET, GET, DEL, INCR, KEYS, TTL), key expiration, background cleanup, auto-save snapshots, and RESP-like protocol."
  },
  {
    name: "MonteCarlo Simulation",
    repo: "MonteCarlo-Simulation",
    language: "Python",
    href: "https://github.com/Mayank-0399/MonteCarlo-Simulation",
    liveUrl: "",
    description:
      "A compact Monte Carlo Asian option pricer using historical stock data from yfinance, confidence intervals, convergence CSV exports, plotting, and CLI comparison modes."
  },
  {
    name: "LLM Gateway",
    repo: "LLM-Gateway",
    language: "Python",
    href: "https://github.com/Mayank-0399/LLM-Gateway",
    liveUrl: "",
    description:
      "An OpenAI-compatible FastAPI gateway with streaming, multi-provider routing, retries, circuit breakers, authentication, rate limits, and semantic caching. Includes SQLite usage tracking, Prometheus/Grafana, OpenTelemetry, Docker, load tests, and routing evaluations."
  },
  {
    name: "Expert Booking",
    repo: "Expert-booking",
    language: "JavaScript",
    href: "https://github.com/Mayank-0399/Expert-booking",
    liveUrl: "https://expert-booking-2.onrender.com",
    description:
      "ExpertDock is a real-time expert session booking platform with React, Node.js, Express, MongoDB, Socket.IO, seeded experts, bookings, and live updates."
  },
  {
    name: "Creator RAG Chatbot",
    repo: "RagchatBotApp",
    language: "JavaScript",
    href: "https://github.com/Mayank-0399/RagchatBotApp",
    liveUrl: "https://github.com/Mayank-0399/RagchatBotApp",
    description:
      "A MERN RAG chatbot that compares YouTube videos and Instagram Reels using metadata, transcripts, engagement metrics, streaming answers, and cited sources."
  }
];

const PROJECT_META_BY_REPO = {
  SyncSpace: {
    archetype: "network",
    accent: "#10b981",
    secondary: "#38bdf8",
    category: "Full-Stack",
    stack: ["React", "Socket.IO", "PostgreSQL", "JWT"],
    metric: "Realtime Chat & Wallet"
  },
  MiniRedisClone: {
    archetype: "voxel",
    accent: "#f97316",
    secondary: "#facc15",
    category: "Systems",
    stack: ["C++", "POSIX Sockets", "RESP", "TTL"],
    metric: "Multi-threaded TCP"
  },
  "MonteCarlo-Simulation": {
    archetype: "wave",
    accent: "#3b82f6",
    secondary: "#2dd4bf",
    category: "AI & Quant",
    stack: ["Python", "yfinance", "Stochastic", "CLI"],
    metric: "Option Pricing Engine"
  },
  "LLM-Gateway": {
    archetype: "neural",
    accent: "#38bdf8",
    secondary: "#a78bfa",
    category: "AI & Quant",
    stack: ["FastAPI", "Python", "Provider Routing", "Prometheus"],
    metric: "Resilient LLM Routing"
  },
  "Expert-booking": {
    archetype: "orbit",
    accent: "#06b6d4",
    secondary: "#60a5fa",
    category: "Full-Stack",
    stack: ["React", "Node.js", "MongoDB", "Socket.IO"],
    metric: "Live Session Sync"
  },
  RagchatBotApp: {
    archetype: "neural",
    accent: "#ec4899",
    secondary: "#8b5cf6",
    category: "AI & Quant",
    stack: ["MERN", "RAG", "Streaming", "Citations"],
    metric: "Multimodal Vector RAG"
  }
};

const ARCHETYPE_ROTATION = [
  { archetype: "network", accent: "#10b981", secondary: "#38bdf8", category: "Full-Stack", stack: ["Full-Stack", "API"], metric: "Interactive System" },
  { archetype: "voxel", accent: "#f97316", secondary: "#facc15", category: "Systems", stack: ["Systems", "Engine"], metric: "Core Architecture" },
  { archetype: "wave", accent: "#3b82f6", secondary: "#2dd4bf", category: "AI & Quant", stack: ["Simulation", "Data"], metric: "Quantitative Model" },
  { archetype: "vault", accent: "#8b5cf6", secondary: "#38bdf8", category: "Full-Stack", stack: ["Backend", "Auth"], metric: "Transactional Flow" },
  { archetype: "orbit", accent: "#06b6d4", secondary: "#60a5fa", category: "Full-Stack", stack: ["Realtime", "WebSockets"], metric: "Live Platform" },
  { archetype: "neural", accent: "#ec4899", secondary: "#8b5cf6", category: "AI & Quant", stack: ["AI / RAG", "LLM"], metric: "Retrieval Pipeline" }
];

export function getProjectMeta(project, index = 0) {
  const byRepo = project?.repo ? PROJECT_META_BY_REPO[project.repo] : null;
  if (byRepo) return byRepo;
  return ARCHETYPE_ROTATION[index % ARCHETYPE_ROTATION.length];
}

const PROJECT_VIDEOS = {
  SyncSpace: "/syncspace-demo.mp4",
  MiniRedisClone: "/miniredis-demo.mp4",
  "MonteCarlo-Simulation": "/asian-option-pricer-demo.mp4",
  "LLM-Gateway": "/llm-gateway-demo.mp4"
};

export function getProjectVideo(project) {
  return project?.repo ? PROJECT_VIDEOS[project.repo] || null : null;
}
