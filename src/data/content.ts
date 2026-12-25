// Booking link, process, training, case studies and FAQs. Products live in ./products.ts.

import { profile } from "./profile";

// ── Booking ────────────────────────────────────────────────────────────────
// Paste your Google Calendar appointment-schedule link here (or set the
// NEXT_PUBLIC_BOOKING_URL env var in Vercel). Google Calendar → Create →
// Appointment schedule → Share → "Booking page" link.
// When set, /contact embeds the booking page and every "Book a call" button
// opens it. When empty, buttons fall back to a pre-filled Google Calendar
// invite addressed to you (works for anyone with a Google account).
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

export function calendarInviteUrl(topic = "Product demo") {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${topic} — Kush Batra`,
    details:
      "Agenda: the product you're interested in, how your team works today, and what you'd like to see.\n\nPlease propose a time that works for you; I'll confirm or suggest an alternative.\n\nhttps://www.kushbatra.com",
    add: profile.email,
    ctz: "Asia/Kolkata",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const bookingHref = BOOKING_URL || calendarInviteUrl();

export const processSteps = [
  {
    step: "01",
    title: "See it",
    text: "Open a live demo, or book a 30-minute walkthrough of the product you're interested in.",
  },
  {
    step: "02",
    title: "Scope it",
    text: "Get a short written scope within 48 hours, with outcomes, timeline and a fixed or capped price.",
  },
  {
    step: "03",
    title: "Pilot it",
    text: "Start with one team, repository or workflow, and agree how you'll judge the result.",
  },
  {
    step: "04",
    title: "Own it",
    text: "Roll it out with runbooks, dashboards and trained owners on your side.",
  },
];

// ── Training ───────────────────────────────────────────────────────────────
export type TrainingProgram = {
  slug: string;
  title: string;
  audience: string;
  format: string;
  summary: string;
  outcomes: string[];
  modules: string[];
};

export const trainingPrograms: TrainingProgram[] = [
  {
    slug: "ai-coding-agents-in-practice",
    title: "AI Coding Agents in Practice",
    audience: "Software engineers, tech leads, QA and DevOps",
    format: "1–2 days · hands-on · up to 30 per cohort",
    summary:
      "Go beyond autocomplete. Engineers learn to delegate real work to Claude Code, Codex or Cursor — safely, reviewably and on your own codebase.",
    outcomes: [
      "Ship a real ticket end-to-end with an agent, in your repo",
      "Write effective CLAUDE.md / AGENTS.md project context",
      "Use skills, hooks, subagents and MCP tools responsibly",
      "Know what not to send to a model, and why",
    ],
    modules: [
      "How coding agents actually work: context, tools, loops",
      "Context engineering and project memory files",
      "Test generation, refactoring and legacy-code workflows",
      "Agentic code review and PR hygiene",
      "Skills, hooks, subagents and MCP servers",
      "Security, sensitive data and supply-chain hygiene",
      "Measuring impact without vanity metrics",
    ],
  },
  {
    slug: "production-rag-and-agents",
    title: "Building Production RAG & Agents",
    audience: "ML, platform and backend engineers",
    format: "3-day bootcamp · capstone project · up to 20 per cohort",
    summary:
      "The engineering behind assistants that answer correctly — and know when not to. Built from lessons shipping DeX across 70+ platforms.",
    outcomes: [
      "Design an ingestion and retrieval pipeline that stays fresh",
      "Build an agentic flow with answerability and critique steps",
      "Stand up an eval harness that gates every release",
      "Operate it: observability, guardrails, cost",
    ],
    modules: [
      "Ingestion, chunking and metadata strategy",
      "Embeddings, hybrid search and reranking",
      "Agentic retrieval: rewrite, answerability, critique, summarise",
      "Evals: golden sets, LLM-as-judge, online feedback",
      "Guardrails and sensitive-data handling",
      "Observability with OpenTelemetry",
      "Model routing, caching and cost control",
      "Capstone: ship an assistant on your own docs",
    ],
  },
  {
    slug: "genai-for-engineering-leaders",
    title: "GenAI for Engineering Leaders",
    audience: "CTOs, VPs, Directors and engineering managers",
    format: "Half-day workshop · in person or virtual",
    summary:
      "What actually changes in your org when AI writes and reviews code — and how to lead it with numbers, not hype.",
    outcomes: [
      "A 90-day adoption plan for your organisation",
      "A metrics framework your CFO will accept",
      "Clarity on build vs. buy and vendor lock-in",
      "A working model with Risk, Cyber and Legal",
    ],
    modules: [
      "The 2026 landscape: agents, coding tools, platforms",
      "Where ROI shows up — and where it doesn't",
      "Adoption playbooks and change management",
      "Governance and risk partnership models",
      "Team design and skills for the agentic era",
    ],
  },
  {
    slug: "secure-governed-genai",
    title: "Secure & Governed GenAI",
    audience: "Security, GRC, platform and risk teams",
    format: "1 day · workshop + tabletop exercise",
    summary:
      "Threat-model LLM apps and agents, instrument them for audit, and rehearse your first AI incident before it happens.",
    outcomes: [
      "A threat model for your AI estate",
      "Logging and detection patterns for AI usage",
      "An AI incident-response runbook",
      "A mapping to ISO 42001, NIST AI RMF and DPDP",
    ],
    modules: [
      "Prompt injection, data leakage and tool abuse",
      "MCP and agent supply-chain risk",
      "Identity, RBAC and non-human access",
      "Cyber logging, attribution and SOC detections",
      "Regulatory landscape: EU AI Act, DPDP, sector rules",
      "Tabletop: an agent goes wrong",
    ],
  },
];

export const trainingFormats = [
  "On-site in Bengaluru, or travel across India and abroad",
  "Live virtual cohorts across time zones",
  "Customised to your stack, tools and codebase",
  "Post-training office hours and follow-up clinics",
];

// ── Case studies ───────────────────────────────────────────────────────────
export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  approach: string[];
  outcome: string[];
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-coding-agents-at-a-bank",
    client: "Capital One",
    title: "AI coding agents for 30,000+ users, inside a regulated bank",
    metric: "30,000+",
    metricLabel: "users on Claude Code, Codex, Cowork & Windsurf",
    challenge:
      "Engineers wanted the latest AI coding agents; Risk and Cyber needed proof that source code and sensitive data would stay protected, that usage was auditable, and that costs wouldn't run away.",
    approach: [
      "Routed every tool through an enterprise gateway on AWS Bedrock with OAuth, RBAC and per-user, per-minute token limits.",
      "Shipped centrally managed settings, project memory standards, hooks and MCP configuration so guardrails travelled with the tool.",
      "Instrumented usage with OpenTelemetry for cyber logging and developer-productivity metrics.",
      "Built a fast, tested release cadence so new models reached engineers in days, not quarters.",
    ],
    outcome: [
      "30,000+ users across Claude Code and Cowork, with Codex and Windsurf alongside",
      "Cost held down with prompt caching, model routing and effort-level tuning",
      "A pattern Risk, Cyber and the Model Risk Office could approve and reuse",
    ],
    tags: ["AI coding agents", "Governance", "AWS Bedrock"],
  },
  {
    slug: "ai-code-review-platform",
    client: "Capital One",
    title: "An agentic code reviewer across 50,000+ repositories",
    metric: "< $4",
    metricLabel: "median cost per reviewed PR at 350K+ PRs / month",
    challenge:
      "Generic AI review bots are noisy and expensive. Engineers ignore them after a week. The bank needed findings aligned to its own standards, at monorepo scale, in every language.",
    approach: [
      "Built on the Claude SDK with internally curated standards so every finding maps to a rule.",
      "Used deterministic checks around the model to suppress hallucinated findings.",
      "Made harness, model, rules and agents swappable, with a self-service rules-testing pipeline.",
      "Gated changes on offline evals: accuracy, false-positive rate and dissatisfaction rate.",
    ],
    outcome: [
      "50,000+ repositories and 350K+ PRs per month",
      "~10-minute SLA to first review on serverless infrastructure",
      "Headless agents extended to tests, docs and gap analysis",
    ],
    tags: ["Agentic AI", "Evals", "Developer platforms"],
  },
  {
    slug: "dex-agentic-rag",
    client: "Capital One",
    title: "DeX: an agentic RAG assistant that knows when not to answer",
    metric: "80%",
    metricLabel: "of repeated support queries resolved",
    challenge:
      "Platform teams were drowning in repeat questions across Slack. Answers existed — scattered across docs and years of threads — but a naive chatbot would confidently invent the rest.",
    approach: [
      "Ingested product docs and historical Slack conversations with bge-m3 embeddings and a reranker.",
      "Added answerability, query-rewrite, critique and summary steps so the agent declines when the source can't support an answer.",
      "Rolled out in shadow mode first, then promoted confident answers to the main channel.",
      "Tracked coverage, accuracy, freshness, MTTA and MTTR on OpenTelemetry dashboards.",
    ],
    outcome: [
      "Scaled to 70+ platforms as a multi-tenant, self-serve service",
      "Automated documentation generated from resolved Slack threads",
      "A human hand-off path whenever confidence was low",
    ],
    tags: ["RAG", "Agents", "Knowledge platforms"],
  },
  {
    slug: "paytm-cloud-savings",
    client: "Paytm",
    title: "$1.8M a month out of a 55PB data platform",
    metric: "$1.8M+",
    metricLabel: "monthly cloud savings",
    challenge:
      "A fast-growing fintech data estate — 15PB warehouse, ~10,000 analysts — was running always-on clusters and paying for cross-region traffic it didn't need.",
    approach: [
      "Migrated EMR fleets to AWS Graviton at roughly a third of the price.",
      "Replaced always-on Hive/Hadoop with autoscaling Starburst on Kubernetes.",
      "Moved to transient, event-driven EMR so not even master nodes ran 24/7.",
      "Removed inter-region data transfer by replicating clusters per region.",
    ],
    outcome: [
      "$1.8M+ saved every month",
      "Provisioning cut from days to ~1 hour; access from days to ~10 minutes",
      "The same playbook now applies to LLM token economics",
    ],
    tags: ["FinOps", "Platform engineering", "Data"],
  },
];

// ── FAQ ────────────────────────────────────────────────────────────────────
export const faqs = [
  {
    q: "Which products can I try today?",
    a: "Recruova and Brain are live, and you can open both without booking a call. For the others, ask for a demo and I'll walk you through how it would work in your environment.",
  },
  {
    q: "Where does it run?",
    a: "Deployable solutions and custom builds can run in your own cloud, with your accounts and tooling. Recruova and Brain are hosted.",
  },
  {
    q: "Are you tied to a particular AI vendor?",
    a: "No. I've deployed Anthropic, OpenAI, Google and open-weight models side by side. The choice follows your constraints, not a reseller margin.",
  },
  {
    q: "How does pricing work?",
    a: "Deployable solutions and custom builds have a fixed or capped price, set out in a written scope within 48 hours of our first call. For Recruova, see recruova.com.",
  },
  {
    q: "Can you work under NDA and our security requirements?",
    a: "Yes. I'm used to bank-grade controls and can work inside your environment.",
  },
  {
    q: "Do you work with companies outside India?",
    a: "Yes. I'm based in Bengaluru and work with teams in Europe, the Middle East, APAC and the US.",
  },
  {
    q: "Do you train teams too?",
    a: "Yes. Hands-on training is available alongside a launch or on its own.",
  },
];
