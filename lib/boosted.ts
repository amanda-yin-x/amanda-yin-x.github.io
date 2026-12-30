export const highlights = [
  {
    title: "End-to-end agent recommendation engine",
    detail:
      "Built a production-grade recommendation service from scratch in about 3 weeks to replace static onboarding with a personalized multi-stage LLM pipeline.",
  },
  {
    title: "Infra abstraction with measurable speedups",
    detail:
      "Designed and rolled out a shared gRPC client library (retries, timeout policy, pooling mode) to replace repeated per-service implementations. Internal measurements after adoption showed up to 10x latency improvement on targeted call paths.",
  },
  {
    title: "Observability and traceability",
    detail:
      "Contributed to request ID propagation patterns across services so debugging, incident analysis, and performance triage could follow a request from edge to backend with less ambiguity.",
  },
  {
    title: "Agent quality guardrails",
    detail:
      "Helped design an end-to-end evaluation flow for a client-facing agent, including scored checks on response quality to catch regressions earlier and support safer model iteration.",
  }
];

export const stack = [
  "Python 3.12",
  "FastAPI",
  "Go",
  "TypeScript",
  "PostgreSQL",
  "asyncpg",
  "Kubernetes",
  "gRPC",
  "PydanticAI",
  "GPT-5.1 / GPT-4.1-mini",
  "tiktoken",
  "pytest",
  "CI/CD",
  "RAG systems",
  "Streamlit"
];

export const recommendationStats = [
  { label: "Delivery window", value: "~3 weeks" },
  { label: "Codebase", value: "~9,000 LOC" },
  { label: "Tests", value: "214 passing" },
  { label: "Pull requests", value: "8 PRs" }
];

export const pipelineStages = [
  {
    stage: "1. Interest Extraction",
    detail:
      "Analyzed up to 30 days of chat history and built structured user interest profiles, with persona fallback for cold start users."
  },
  {
    stage: "2A. Template Ranking",
    detail:
      "Ranked agent templates independently with LLM scoring and richer context pulled from execution plan metadata."
  },
  {
    stage: "2B. Stock Ranking",
    detail:
      "Combined 7 independent stock signals (chat, peers, watchlist, portfolio, GICS, thematic exploration, onboarding) into a weighted ranking."
  },
  {
    stage: "3. Template + Stock Combination",
    detail:
      "Assigned unique primary stocks via a single LLM pass and filled secondary slots with MMR to balance relevance and diversity."
  },
  {
    stage: "4. Production Gating",
    detail:
      "Applied validity checks for template-stock combinations and fallback selection to keep recommendations deployable."
  }
];
