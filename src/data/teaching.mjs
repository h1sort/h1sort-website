// Titles are in English; `original` keeps the Spanish name the course or class is published under.
// Teaching content shown on /teaching/ and fed to the site assistant (scripts/build-chat-context.mjs).
// Código Facilito · paid program (decks are public copies, speaker notes stripped)
export const program = {
  eyebrow: 'Program · Live · Código Facilito',
  title: 'Agentic AI for Data',
  original: 'Experto en IA Agéntica para Datos',
  desc: 'A 12-session live program on building AI systems over data and measuring them: models, prompts as code, retrieval, copilots and agents, each judged on accuracy, variance, cost and latency. Every Saturday session runs three hours, and students fork the course repo to run each lab.',
  syllabus: '/ai4data/',
  stats: [
    { n: '12', l: 'sessions' },
    { n: '3h', l: 'per session' },
    { n: 'ES', l: 'taught in Spanish' },
  ],
  sessions: [
    { n: '01', title: 'The LLM as a measuring instrument', href: '/ai4data/01/' },
    { n: '02', title: 'Choosing a model for data', href: '/ai4data/02/' },
    { n: '03', title: 'The prompt is code', href: '/ai4data/03/' },
    { n: '04', title: 'Bring the right definition', href: '/ai4data/04/' },
  ],
};

// Código Facilito · free introduction
export const intro = {
  eyebrow: 'Free · 3 live classes · Sep 2026 · in Spanish',
  title: 'AI for Data',
  original: 'Curso IA para Datos',
  page: 'https://codigofacilito.com/ia-datos',
  // Recordings of the live classes on Código Facilito's YouTube channel (in Spanish).
  sessions: [
    { n: '01', title: 'How the data role changed in the AI era', href: 'https://www.youtube.com/live/JYEOL63z2uI' },
    { n: '02', title: 'From OLTP to a data warehouse with agents', href: 'https://www.youtube.com/watch?v=Hme1ezxmvUY' },
    { n: '03', title: 'Agentic data workflows', href: 'https://www.youtube.com/watch?v=VtTTsowFovk' },
  ],
  desc: 'Three free live classes on Código Facilito (22, 25 and 26 September 2026) on using LLMs for everyday data work. They opened the door to the full program above. All three recordings are free on YouTube.',
};

export const workshops = [
  {
    meta: 'Class · 2 sessions · Dec 2026 · in Spanish',
    title: 'AI Agents 101: from user to operator',
    original: 'AI Agents 101: de usuario a operador',
    desc: 'For professionals who use AI at work: where to use it and where not, prompt, copilot, RAG or agent, building an assistant and a skill without code, validating answers, and what it costs.',
    links: [{ label: 'Class 1', href: '/ai-agents-101/' }, { label: 'Class 2', href: '/ai-agents-101/02/' }],
  },
  {
    meta: 'Workshop · Claude for AI Engineers, Ibero · Oct 2026 · in Spanish',
    title: 'Tool use without abstractions',
    original: 'Tool use sin abstracciones',
    desc: 'AI engineers write the agent loop on the Claude API without a framework, break it four ways and fix each one in code.',
    links: [{ label: 'Slides', href: '/claude4aieng/' }],
  },
  {
    meta: 'Workshop · Fintech diploma program, CIDE · Nov 2026 · in Spanish',
    title: 'What We Talk About When We Talk About Agentic Banking',
    desc: 'Six concepts for discussing AI agents in financial services, worked through one flagged SPEI transfer.',
    links: [{ label: 'Slides', href: '/cide/' }],
  },
];

export const tools = [
  {
    meta: 'Interactive · In the browser',
    title: 'Tokenizer playground',
    desc: 'Type text, UTF-8 bytes or token IDs and watch the other two follow, then step through byte pair encoding merge by merge.',
    href: '/tokenizer/',
  },
  {
    meta: 'Interactive story · Sound on',
    title: 'Break the gate',
    desc: 'Four nights as the human who approves an AI agent\'s payments. Watch each one go wrong without a broken rule, then fix the gate until every possible night holds.',
    href: '/break-the-gate/',
  },
];

// Earlier course
export const rtdp = {
  pipeline: ['OLTP', 'CDC', 'Kafka', 'Stream processing', 'Real-time OLAP', 'API'],
  stack: [
    'PostgreSQL', 'CockroachDB', 'DuckDB', 'Apache Kafka', 'PySpark',
    'Apache Flink', 'ClickHouse', 'FastAPI', 'Schema Registry', 'Grafana',
  ],
  stats: [
    { n: '12', l: 'lessons' },
    { n: '3h', l: 'per lesson' },
    { n: '1 : 2', l: 'theory : hands-on' },
  ],
  repo: 'https://github.com/h1sort/real-time-data-processing-class',
};
