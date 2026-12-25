// The product catalogue. Home, /products, the menus, the contact form and the sitemap all read from here.
//
// `demoUrl` puts a public "Live demo" button on the site, so set it only while that URL works.
// Without it, pages offer "Request a demo" instead.

export type ProductKind = "Live product" | "Deployable solution" | "Custom build";

export type ProductIconName = "factory" | "code" | "container" | "activity" | "message" | "plug" | "users" | "store";

export type Product = {
  slug: string;
  name: string;
  icon: ProductIconName;
  kind: ProductKind;
  tagline: string;
  summary: string;
  problem: string;
  highlights: string[];
  steps: { title: string; text: string }[];
  delivery: string; // how a customer gets it
  url?: string;
  demoUrl?: string;
  proof?: { text: string; href: string; label: string };
  secondary?: boolean; // listed after the main line-up
};

export const kindNotes: Record<ProductKind, string> = {
  "Live product": "Running today. Open it and try it.",
  "Deployable solution": "Set up in your environment and fitted to your stack.",
  "Custom build": "Designed and built around your systems.",
};

export const products: Product[] = [
  {
    slug: "factory",
    name: "AI Software Factory",
    icon: "factory",
    kind: "Deployable solution",
    tagline: "From ticket to reviewed pull request, with a human in charge.",
    summary:
      "Work arrives as a ticket. Agents plan it, build it and run the checks in CI. An engineer approves the pull request, and every step leaves an audit trail.",
    problem:
      "Coding agents speed up individuals, but the work around the code stays manual: picking up tickets, running checks, collecting evidence and getting approval. The factory puts agents inside that delivery process, under the controls you already use.",
    highlights: [
      "Ticket-to-PR workflows with human approval gates",
      "Test automation and security checks in the pipeline",
      "Scoped identities for every agent run",
      "Release evidence captured for audit",
    ],
    steps: [
      { title: "Pick a ticket", text: "Choose a work item and set the scope the agent may operate in." },
      { title: "Agents plan and build", text: "Follow the plan, the edits and the test results as they happen." },
      { title: "Checks run", text: "Tests and security checks run in your CI, as they would for any change." },
      { title: "A human approves", text: "Review the diff and the evidence, then approve it or send it back." },
    ],
    delivery:
      "Start with a guided demo, then a pilot on one repository. The factory connects to your ticketing, source control and CI/CD.",
    proof: {
      text: "At Capital One I led an AI code-review platform running across 50,000+ repositories.",
      href: "/case-studies#ai-code-review-platform",
      label: "Read the case study",
    },
  },
  {
    slug: "ai-coding-tools",
    name: "AI Coding Tools Launch",
    icon: "code",
    kind: "Deployable solution",
    tagline: "Choose, secure and launch coding agents across your engineering team.",
    summary:
      "Everything needed to launch Claude Code, Codex, Cursor or Windsurf: a side-by-side comparison on your own stories, then the access, budget, guardrail and telemetry setup to run them at scale.",
    problem:
      "Installing a coding agent on one laptop takes minutes. Giving it to a whole engineering organisation raises harder questions: who can use it, what it can reach, what it costs and what it did yesterday.",
    highlights: [
      "Compare tools and models on the same real stories",
      "Gateway access with SSO, RBAC and token budgets",
      "Managed settings, hooks and MCP allow-lists",
      "OpenTelemetry dashboards for adoption, cost and audit",
    ],
    steps: [
      { title: "Compare", text: "Run your own stories through each tool and model, and review the diffs." },
      { title: "Secure", text: "Set up the gateway, identity, data guardrails and managed configuration." },
      { title: "Pilot", text: "Launch to a first group, with telemetry on from day one." },
      { title: "Scale", text: "Roll out widely, with a tested release path for new models." },
    ],
    delivery:
      "Start with a comparison on your own work, then move to a pilot and an organisation-wide launch. Hands-on training for your engineers is available.",
    proof: {
      text: "I led this launch at Capital One, reaching 30,000+ users inside a regulated bank.",
      href: "/case-studies#ai-coding-agents-at-a-bank",
      label: "Read the case study",
    },
  },
  {
    slug: "distroless-images",
    name: "Distroless Image Building",
    icon: "container",
    kind: "Deployable solution",
    tagline: "Container images with your app, its runtime and nothing else.",
    summary:
      "A build capability that gives every team minimal container images: no shell, no package manager and no unused operating-system packages. Images are scanned, signed and rebuilt through your pipeline.",
    problem:
      "General-purpose base images carry packages your application never uses. Each one can add scanner findings, patch work and attack surface, and every team ends up solving the same problem separately.",
    highlights: [
      "Minimal base images for the languages your teams use",
      "SBOM, vulnerability scan and signature with each build",
      "Scheduled rebuilds to pick up upstream fixes",
      "Policy checks that keep unapproved images out of the cluster",
    ],
    steps: [
      { title: "Baseline", text: "Inventory your current images, their packages and open findings." },
      { title: "Build", text: "Create the distroless base images and the pipeline that produces them." },
      { title: "Migrate", text: "Move the first services over, including a way to debug without a shell." },
      { title: "Enforce", text: "Add signing and admission policy, then hand the pipeline to your platform team." },
    ],
    delivery:
      "Start with a few representative services and a before-and-after comparison of size and findings. The pipeline runs in your own CI and registry.",
    proof: {
      text: "The AI code reviewer I led at Capital One ran on serverless infrastructure with distroless images.",
      href: "/blog/ai-code-review-under-4-dollars-a-pr",
      label: "Read how it was built",
    },
  },
  {
    slug: "sre",
    name: "SRE Capability",
    icon: "activity",
    kind: "Deployable solution",
    tagline: "Reliability your teams can measure, automate and own.",
    summary:
      "A working SRE practice for your platform: service-level objectives, observability, incident response and automation that removes repetitive operations work.",
    problem:
      "Teams often have plenty of dashboards and alerts but no shared view of what reliable means. Incidents repeat, on-call wears people down and routine requests take days.",
    highlights: [
      "SLOs and error budgets for the services that matter",
      "Metrics, logs and traces on OpenTelemetry",
      "Incident response, runbooks and post-incident reviews",
      "Automated provisioning, access and patching",
    ],
    steps: [
      { title: "Assess", text: "Review architecture, incidents, alerts and on-call load." },
      { title: "Instrument", text: "Define SLOs and close the observability gaps." },
      { title: "Automate", text: "Remove the manual work that costs your team the most time." },
      { title: "Hand over", text: "Leave runbooks, dashboards and trained owners in place." },
    ],
    delivery:
      "Start with a reliability assessment of one platform or product. Setup happens with your engineers, using your cloud and tools.",
    proof: {
      text: "At Paytm I led SRE for a 55PB data estate, cutting provisioning from days to about an hour.",
      href: "/case-studies#paytm-cloud-savings",
      label: "Read the case study",
    },
  },
  {
    slug: "ai-chatbot",
    name: "AI-Powered Chatbot",
    icon: "message",
    kind: "Deployable solution",
    tagline: "Answers from your own content, and a human when it isn't sure.",
    summary:
      "A chatbot for customers or employees, grounded in your documents and past conversations. It checks whether your sources support an answer, and hands over to a person when they don't.",
    problem:
      "Your answers already exist, spread across documents, tickets and chat threads. A basic chatbot fills the gaps by guessing, and people stop trusting it.",
    highlights: [
      "Answers grounded in your approved content",
      "Declines and hands over when confidence is low",
      "Web, Slack or in-product channels",
      "Accuracy, coverage and cost tracked from launch",
    ],
    steps: [
      { title: "Connect", text: "Bring in your documents, help content and past conversations." },
      { title: "Test", text: "Measure answers against real questions before anyone relies on them." },
      { title: "Shadow", text: "Run quietly beside your team and compare its answers with theirs." },
      { title: "Launch", text: "Go live on your channels, with human hand-over built in." },
    ],
    delivery:
      "Start with one use case and one set of content. The chatbot runs in your cloud or a hosted setup, with the model that suits your constraints.",
    proof: {
      text: "I led DeX at Capital One, an assistant that resolved 80% of repeated support queries.",
      href: "/case-studies#dex-agentic-rag",
      label: "Read the case study",
    },
  },
  {
    slug: "genai-integrations",
    name: "GenAI Integrations",
    icon: "plug",
    kind: "Custom build",
    tagline: "Add GenAI to the products and systems you already run.",
    summary:
      "Custom integrations that put language models to work inside your software: document processing, search, summaries, voice and agents that act through your APIs.",
    problem:
      "A model on its own can't see your data or act in your systems. The value comes from the integration: the right context, safe access to tools, and results you can check.",
    highlights: [
      "Anthropic, OpenAI, Google and open-weight models",
      "Connections to your APIs, databases and SaaS through MCP or direct integration",
      "Evaluations, guardrails and access control built in",
      "Caching and model routing to control cost",
    ],
    steps: [
      { title: "Choose", text: "Pick one workflow where a model would clearly help." },
      { title: "Prototype", text: "Build a working version against real examples of your data." },
      { title: "Harden", text: "Add evaluations, guardrails, monitoring and cost limits." },
      { title: "Ship", text: "Release it inside your product and hand over the code." },
    ],
    delivery:
      "Start with a scoped prototype for one workflow. You get a written scope with a fixed or capped price before work begins.",
  },
  {
    slug: "recruova",
    name: "Recruova",
    icon: "users",
    kind: "Live product",
    tagline: "AI-assisted, human-decided job search and recruitment.",
    summary:
      "Candidates find live jobs scored against their CV. Recruiters and agencies search the CVs they already hold and share a shortlist clients can act on.",
    problem:
      "Candidates apply without knowing whether a role fits, and recruiters lose good people in CVs they already have. Recruova matches both sides on experience and shows how each match was made.",
    highlights: [
      "Live jobs from employers' own career sites",
      "CV matching that shows what fits and what's missing",
      "CV search and shareable shortlists for agencies",
      "Interview preparation and practice for candidates",
    ],
    steps: [
      { title: "Try the demo", text: "Walk through a candidate or recruiter workflow without an account." },
      { title: "Add CVs", text: "Candidates add their own. Recruiters bring the ones they've collected." },
      { title: "See the match", text: "Check how each score is built before you act on it." },
      { title: "Decide", text: "Apply or share a shortlist. People make every decision." },
    ],
    delivery: "Recruova is live at recruova.com. Try the interactive demo, or ask for a walkthrough for your agency or hiring team.",
    url: "https://recruova.com",
    demoUrl: "https://recruova.com/demo",
  },
  {
    slug: "brain",
    name: "Brain",
    icon: "store",
    kind: "Live product",
    secondary: true,
    tagline: "The operating system for restaurants.",
    summary:
      "Launch a website, bookings, QR ordering, an AI voice agent and growth tools from one place. Works in any country, currency and language.",
    problem:
      "Restaurants juggle separate tools for their website, bookings, ordering and calls. Changing the opening hours means changing them everywhere. Brain runs it all from one source.",
    highlights: [
      "Website, bookings and QR ordering in one place",
      "AI voice agent for calls and reservations",
      "Growth tools built in",
      "Any country, currency and language",
    ],
    steps: [
      { title: "Describe", text: "Enter your name, country, cuisine and style." },
      { title: "Review", text: "Adjust the generated copy, menu, hours and prices." },
      { title: "Go live", text: "Share your link, print table QR codes and forward your phone line." },
      { title: "Grow", text: "Use the growth tools to bring guests back." },
    ],
    delivery: "Brain is live. Open it and start a restaurant, or ask for a walkthrough.",
    url: "https://business-automation.kushbatra.com",
    demoUrl: "https://business-automation.kushbatra.com",
  },
];

export const mainProducts = products.filter((p) => !p.secondary);
export const secondaryProducts = products.filter((p) => p.secondary);
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
