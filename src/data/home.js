// Home page content. Every section component reads from this file.
// Company names, people and figures are fictional placeholders.

export const hero = {
  badge: { tag: 'New', text: 'Agent Studio 2.0 — multi-step tool use', href: '#agents' },
  titleBefore: 'Ship AI agents your',
  titleAccent: 'customers',
  titleAfter: 'can trust.',
  subtitle:
    'NexaAI is the platform for building, deploying and observing production AI — one API across every major model, with evaluations, guardrails and tracing built in.',
  primary: { label: 'Start for free', href: '#pricing' },
  secondary: { label: 'Talk to sales', href: '#contact' },
  note: 'Free up to 1M tokens / month · No card required',
};

export const logos = ['Northwind', 'Lumen&Co', 'Parallax', 'Fieldwork', 'Halcyon', 'Quanta', 'Meridian', 'Oakline', 'Vector Labs', 'Sable'];

export const showcase = {
  eyebrow: 'The platform',
  title: 'One place for the',
  titleAccent: 'whole',
  titleAfter: 'AI lifecycle.',
  intro: 'From the first prompt to the millionth request — route, evaluate and monitor every model call without stitching tools together.',
  tabs: [
    {
      id: 'gateway',
      label: 'Model gateway',
      title: 'Every model, one endpoint',
      text: 'Route between frontier and open-weight models with automatic fallbacks, caching and per-team budgets.',
      points: ['40+ models behind one API', 'Latency- and cost-aware routing', 'Semantic cache, up to 60% savings'],
    },
    {
      id: 'evals',
      label: 'Evaluations',
      title: 'Know before you ship',
      text: 'Run regression suites on every prompt or model change, with LLM-as-judge and human review side by side.',
      points: ['Dataset versioning', 'Custom & built-in graders', 'CI checks on pull requests'],
    },
    {
      id: 'observe',
      label: 'Observability',
      title: 'Trace every token',
      text: 'Follow a request through retrieval, tools and model calls. Spot drift, cost spikes and failures in minutes.',
      points: ['End-to-end traces', 'Cost & latency dashboards', 'Alerts to Slack and PagerDuty'],
    },
    {
      id: 'guard',
      label: 'Guardrails',
      title: 'Policies that hold',
      text: 'Redact PII, block prompt injection and enforce output schemas before anything reaches your users.',
      points: ['PII detection & redaction', 'Injection & jailbreak filters', 'Schema-validated outputs'],
    },
  ],
};

export const agents = {
  eyebrow: 'Agents & automation',
  title: 'Agents that do the work,',
  titleAccent: 'not just the talking.',
  intro: 'Compose agents from tools, memory and approvals. Run them on a schedule, from an API call, or when something changes in your stack.',
  capabilities: [
    { icon: 'Workflow', title: 'Visual orchestration', text: 'Branch, loop and hand off between agents with a canvas your whole team can read.' },
    { icon: 'Wrench', title: '200+ tool connectors', text: 'CRMs, warehouses, ticketing, email — or bring any OpenAPI spec.' },
    { icon: 'ShieldCheck', title: 'Human-in-the-loop', text: 'Pause for approval on refunds, deploys or anything that should not run unattended.' },
    { icon: 'Brain', title: 'Long-term memory', text: 'Scoped, auditable memory per user, team or workspace — with retention controls.' },
  ],
  flow: [
    { id: 'trigger', label: 'New support ticket', kind: 'Trigger', icon: 'Inbox' },
    { id: 'classify', label: 'Classify & route', kind: 'Model', icon: 'Sparkles' },
    { id: 'kb', label: 'Search knowledge base', kind: 'Tool', icon: 'Search' },
    { id: 'approve', label: 'Refund > $200?', kind: 'Approval', icon: 'UserCheck' },
    { id: 'reply', label: 'Draft & send reply', kind: 'Action', icon: 'Send' },
  ],
};

export const features = {
  eyebrow: 'Why NexaAI',
  title: 'Built for production,',
  titleAccent: 'from day one.',
  items: [
    { icon: 'Gauge', title: 'p95 under 300ms', text: 'Edge routing in 18 regions keeps time-to-first-token low wherever your users are.', size: 'lg', visual: 'latency' },
    { icon: 'Lock', title: 'SOC 2 Type II & HIPAA', text: 'Zero data retention, SSO, SCIM and audit logs on every plan above Starter.' },
    { icon: 'Coins', title: 'Spend you can predict', text: 'Hard budgets per key, team and project. No surprise invoices.' },
    { icon: 'GitBranch', title: 'Prompts as code', text: 'Version, diff and roll back prompts like any other part of your app.' },
    { icon: 'ShieldCheck', title: 'Audit-ready by default', text: 'Every model call, tool action and approval is logged and exportable.' },
    { icon: 'Database', title: 'Bring your own data', text: 'Managed vector search with hybrid retrieval and re-ranking.', size: 'lg', visual: 'retrieval' },
    { icon: 'Globe', title: 'Data residency', text: 'Keep inference and storage in the EU, US or APAC.' },
  ],
};

export const useCases = {
  eyebrow: 'Use cases',
  title: 'Where teams put',
  titleAccent: 'NexaAI',
  titleAfter: 'to work.',
  items: [
    { id: 'support', label: 'Customer support', metric: '68%', metricLabel: 'tickets resolved without a human', text: 'Agents answer from your docs, take actions in your helpdesk and hand off with full context when they should.', tags: ['Zendesk', 'Intercom', 'Slack'] },
    { id: 'sales', label: 'Revenue ops', metric: '4.2×', metricLabel: 'more qualified pipeline per rep', text: 'Research accounts, enrich leads and draft outreach that sounds like your best rep — reviewed before it sends.', tags: ['Salesforce', 'HubSpot', 'Gmail'] },
    { id: 'eng', label: 'Engineering', metric: '31%', metricLabel: 'faster incident resolution', text: 'Triage alerts, summarise incidents and open pull requests for routine fixes, gated by your review rules.', tags: ['GitHub', 'Datadog', 'PagerDuty'] },
    { id: 'docs', label: 'Document intelligence', metric: '12k', metricLabel: 'pages processed per minute', text: 'Extract structured data from contracts, invoices and claims with schema-validated output and confidence scores.', tags: ['S3', 'SharePoint', 'Snowflake'] },
  ],
};

export const stats = [
  { value: '4.8B', label: 'tokens routed daily' },
  { value: '99.99%', label: 'gateway uptime, trailing 12 mo' },
  { value: '2,400+', label: 'teams in production' },
  { value: '18', label: 'edge regions' },
];

export const developers = {
  eyebrow: 'For developers',
  title: 'Five lines to',
  titleAccent: 'production.',
  intro: 'Typed SDKs, an OpenAI-compatible endpoint and a CLI that fits your existing workflow. Swap models without rewriting code.',
  points: ['OpenAI-compatible API', 'Python, TypeScript & Go SDKs', 'Streaming, tools and JSON mode', 'Self-host the gateway on Kubernetes'],
  snippets: [
    {
      id: 'ts',
      label: 'TypeScript',
      code: `import { Nexa } from "@nexa/sdk";

const nexa = new Nexa();

const run = await nexa.agents.run("support-triage", {
  input: ticket.body,
  tools: ["kb.search", "helpdesk.reply"],
  guardrails: ["pii", "injection"],
});

console.log(run.output, run.trace.url);`,
    },
    {
      id: 'py',
      label: 'Python',
      code: `from nexa import Nexa

nexa = Nexa()

run = nexa.agents.run(
    "support-triage",
    input=ticket.body,
    tools=["kb.search", "helpdesk.reply"],
    guardrails=["pii", "injection"],
)

print(run.output, run.trace.url)`,
    },
    {
      id: 'curl',
      label: 'cURL',
      code: `curl https://api.nexa.ai/v1/agents/support-triage/runs \\
  -H "Authorization: Bearer $NEXA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "input": "My order arrived damaged",
    "tools": ["kb.search", "helpdesk.reply"],
    "guardrails": ["pii", "injection"]
  }'`,
    },
  ],
  stack: [
    { name: 'OpenAI', group: 'Models' },
    { name: 'Anthropic', group: 'Models' },
    { name: 'Google', group: 'Models' },
    { name: 'Mistral', group: 'Models' },
    { name: 'Llama', group: 'Models' },
    { name: 'Postgres', group: 'Data' },
    { name: 'Snowflake', group: 'Data' },
    { name: 'Pinecone', group: 'Data' },
    { name: 'Vercel', group: 'Deploy' },
    { name: 'AWS', group: 'Deploy' },
    { name: 'Kubernetes', group: 'Deploy' },
    { name: 'Slack', group: 'Apps' },
  ],
};

export const pricing = {
  eyebrow: 'Pricing',
  title: 'Simple pricing that',
  titleAccent: 'scales with you.',
  intro: 'Start free. Pay for what you use. Talk to us when you need dedicated capacity.',
  annualDiscountLabel: 'Save 20%',
  plans: [
    {
      name: 'Starter',
      description: 'For prototypes and side projects.',
      monthly: 0,
      annual: 0,
      unit: 'free forever',
      cta: 'Start for free',
      features: ['1M tokens / month', '3 agents', 'Community support', '7-day trace retention'],
    },
    {
      name: 'Growth',
      description: 'For teams shipping AI features to customers.',
      monthly: 99,
      annual: 79,
      unit: 'per seat / month',
      cta: 'Start 14-day trial',
      featured: true,
      features: ['25M tokens / month included', 'Unlimited agents & evals', 'SSO & role-based access', '30-day trace retention', 'Email & Slack support'],
    },
    {
      name: 'Enterprise',
      description: 'For regulated and high-volume workloads.',
      monthly: null,
      annual: null,
      unit: 'custom',
      cta: 'Contact sales',
      features: ['Dedicated capacity & SLAs', 'VPC / on-prem deployment', 'HIPAA BAA & data residency', 'Unlimited retention', 'Named solutions engineer'],
    },
  ],
};

export const testimonials = {
  eyebrow: 'Customers',
  title: 'Trusted by teams who',
  titleAccent: 'measure results.',
  items: [
    { quote: 'We replaced four internal tools with NexaAI and cut our model spend by a third in the first month. The traces alone paid for it.', name: 'Maya Lindqvist', role: 'VP Engineering, Parallax' },
    { quote: 'Evals in CI changed how we ship. Nobody merges a prompt change without seeing the score move.', name: 'Daniel Okafor', role: 'Staff ML Engineer, Fieldwork' },
    { quote: 'Our support agent resolves two-thirds of tickets end to end — and our CSAT went up, not down.', name: 'Priya Raman', role: 'Head of CX, Halcyon' },
    { quote: 'Security signed off in a week. Zero retention and the audit log were exactly what they needed.', name: 'Tomás Ibarra', role: 'CISO, Meridian Health' },
    { quote: 'The gateway let us move from one provider to three without touching application code.', name: 'Hannah Cho', role: 'CTO, Quanta' },
    { quote: 'Approvals inside the agent flow were the unlock. Finance trusts it because they stay in control.', name: 'Leo Martins', role: 'Ops Lead, Oakline' },
  ],
};

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions,',
  titleAccent: 'answered.',
  items: [
    { q: 'Which models does NexaAI support?', a: 'More than 40 hosted models from the major providers plus open-weight models you can run in your own cloud. New models are usually available within a day of release.' },
    { q: 'Do you train on our data?', a: 'No. Prompts and completions are never used for training. Paid plans include zero data retention, and Enterprise customers can keep all inference inside their own VPC.' },
    { q: 'Can we bring our own API keys?', a: 'Yes. Use NexaAI-managed keys for simplicity, or connect your own provider keys and keep your existing contracts and rate limits.' },
    { q: 'How does usage-based billing work?', a: 'Each plan includes a monthly token allowance. Beyond that you pay provider list price with no markup on Growth and Enterprise — only a platform fee per seat.' },
    { q: 'Is there a self-hosted option?', a: 'The model gateway and tracing collector can be self-hosted on Kubernetes. The full platform is available for on-prem deployment on Enterprise.' },
    { q: 'What happens if a provider goes down?', a: 'Routes fail over automatically to the next model in your fallback chain, so requests keep succeeding while the incident is handled upstream.' },
  ],
};

export const resources = {
  eyebrow: 'Resources',
  title: 'Notes from the',
  titleAccent: 'frontier.',
  items: [
    { category: 'Engineering', title: 'How we keep p95 latency under 300ms across 18 regions', excerpt: 'Edge routing, warm pools and the caching layer that made it possible.', date: 'Nov 18, 2026', read: '9 min', tone: 'blue' },
    { category: 'Guide', title: 'A practical playbook for evaluating LLM agents', excerpt: 'Datasets, graders and the CI setup we recommend to every team.', date: 'Nov 04, 2026', read: '14 min', tone: 'accent' },
    { category: 'Customer story', title: 'How Halcyon automated 68% of support with one agent', excerpt: 'From pilot to production in six weeks, without hurting CSAT.', date: 'Oct 22, 2026', read: '6 min', tone: 'amber' },
  ],
};

export const finalCta = {
  title: 'Put your first agent',
  titleAccent: 'in production',
  titleAfter: 'this week.',
  text: 'Start free, or get a guided pilot with our solutions team.',
  primary: { label: 'Start building', href: '#pricing' },
  secondary: { label: 'Book a demo', href: '#contact' },
};
