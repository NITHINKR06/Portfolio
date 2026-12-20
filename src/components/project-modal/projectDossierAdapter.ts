import type { Project } from '../../data';

export const DOSSIER_RUST = '#a4473a';
export const DOSSIER_SLATE = '#2f5d86';

export interface DossierColumn {
  title: string;
  tone: string;
  items: string[];
}

export interface DossierStage {
  n: string;
  title: string;
  what: string;
  tech: string;
}

export interface DossierStackGroup {
  key: string;
  vals: string;
}

export interface DossierFact {
  k: string;
  v: string;
}

export interface ProjectDossierData {
  name: string;
  statusLabel: string;
  statusTone: string;
  tagline: string;
  summary: string;
  columns: DossierColumn[];
  archNote: string;
  stages: DossierStage[];
  stack: DossierStackGroup[];
  commands: string[];
  facts: DossierFact[];
  topics: string[];
  repoUrl?: string;
  liveUrl?: string;
  screenshots: string[];
}

type CuratedOverride = Omit<
  ProjectDossierData,
  'name' | 'statusLabel' | 'statusTone' | 'summary' | 'repoUrl' | 'liveUrl' | 'screenshots'
> & {
  name?: string;
  statusLabel?: string;
  summary?: string;
};

const CURATED_DOSSIERS: Record<string, CuratedOverride> = {
  codesentinel: {
    name: 'CodeSentinel',
    tagline: 'Find vulnerabilities. Prove them real. Fix them automatically.',
    summary:
      'A full-stack security analysis platform. It scans a GitHub repo or live URL, finds vulnerability chains, generates working proof-of-concept exploits to prove they are real, then writes LLM-powered patches and can open a pull request with every fix applied.',
    columns: [
      {
        title: 'Attack side',
        tone: DOSSIER_RUST,
        items: [
          'AST pattern scanning across 12+ vulnerability types',
          'Multi-step vulnerability chain detection',
          'Working proof-of-concept exploit generation',
          'Secret excavation from Git history',
          'Threat actor profile matching',
        ],
      },
      {
        title: 'Defence side',
        tone: DOSSIER_SLATE,
        items: [
          'Context-aware patches written by an LLM',
          'A red agent re-attacks every patch',
          'Security headers configured automatically',
          'Runtime sandbox simulation',
          'One-click GitHub pull request',
        ],
      },
    ],
    archNote:
      'A scan moves through an attack engine, then a defence engine, and ends as a scored report and a pull request.',
    stages: [
      { n: '01', title: 'Input', what: 'A GitHub URL, a ZIP upload or a live URL.', tech: 'GitHub API' },
      { n: '02', title: 'Ingestion', what: 'Queued and processed in the background.', tech: 'FastAPI, Celery, Redis' },
      {
        n: '03',
        title: 'Attack engine',
        what: 'AST scan, chain builder, PoC generator, an exploit agent with a sandbox and oracle, and a threat actor profiler.',
        tech: 'Tree-sitter, NetworkX, Docker',
      },
      {
        n: '04',
        title: 'Defence engine',
        what: 'Patch generator and validator, header fixer and runtime simulation.',
        tech: 'LangChain, Groq, Llama 3.1',
      },
      {
        n: '05',
        title: 'Score, report and pull request',
        what: 'A security score, report and badge, plus a pull request with every verified patch.',
        tech: 'GitHub API, GitHub Actions',
      },
      {
        n: '06',
        title: 'Dashboard',
        what: 'Findings, chains, patches and a live attack graph.',
        tech: 'Next.js 14, D3.js, Tailwind',
      },
    ],
    stack: [
      {
        key: 'Backend',
        vals: 'FastAPI, Python 3.11, Tree-sitter, NetworkX, LangChain, Groq, Celery, Redis, SQLite',
      },
      { key: 'Frontend', vals: 'Next.js 14, TypeScript, D3.js, TailwindCSS, Recharts' },
      { key: 'Infrastructure', vals: 'Docker Compose, GitHub API, GitHub Actions' },
    ],
    commands: [
      'git clone https://github.com/NITHINKR06/codesentinel',
      'cd codesentinel && cp .env.example .env',
      'docker compose up --build',
    ],
    facts: [
      { k: 'Commits', v: '78' },
      { k: 'Vulnerability types', v: '12+' },
      { k: 'License', v: 'MIT' },
      { k: 'Contributors', v: '2' },
    ],
    topics: ['defensive-security', 'exploits', 'offensive-security', 'security-analysis'],
  },
  walrus: {
    name: 'WALRUS (CyberAwareness)',
    tagline: 'Learn, report and understand security, in your own language.',
    summary:
      'An AI-powered, gamified, multilingual cybersecurity education and threat-detection platform built for India. People learn through modules and scenarios, check suspicious messages, links and screenshots, and report scams.',
    columns: [
      {
        title: 'Learning',
        tone: DOSSIER_SLATE,
        items: [
          '5 learning modules',
          'Points, levels, streaks and achievements',
          'Leaderboards',
          'A Time Machine with 2015, 2025 and 2035 scenarios',
          'English, Hindi and Kannada',
        ],
      },
      {
        title: 'Protection',
        tone: DOSSIER_RUST,
        items: [
          'AI classification of texts and URLs',
          'Screenshot analysis with OCR',
          'Scam reports with PDF export',
          'Admin moderation and analytics',
          'Helmet, rate limiting, CSRF and sanitisation on every request',
        ],
      },
    ],
    archNote: 'Every request passes the same guards before it reaches the analyser or the database.',
    stages: [
      {
        n: '01',
        title: 'Web app',
        what: 'The learning experience, in three languages.',
        tech: 'React 18, TypeScript, Vite, Tailwind, i18next',
      },
      { n: '02', title: 'Sign-in', what: 'A token sent with every request.', tech: 'Firebase Auth' },
      {
        n: '03',
        title: 'Guards',
        what: 'Security middleware on all 70+ endpoints.',
        tech: 'Helmet, express-rate-limit, CSRF, NoSQL sanitising',
      },
      {
        n: '04',
        title: 'AI analyser',
        what: 'Classifies and summarises texts, links and screenshots.',
        tech: 'BART (mnli, cnn), Tesseract.js, Puppeteer',
      },
      {
        n: '05',
        title: 'Threat intel',
        what: 'Optional outside checks on links.',
        tech: 'Google Safe Browsing, Gemini, Cloudflare URL Scanner',
      },
      { n: '06', title: 'Data and reports', what: 'Users, progress and scam reports.', tech: 'MongoDB, Mongoose, jsPDF' },
    ],
    stack: [
      { key: 'Frontend', vals: 'React 18.3, TypeScript 5.5, Vite 5.4, Tailwind CSS 3.4, GSAP, Rive' },
      { key: 'Backend', vals: 'Node.js 18, Express 5, Multer, Mongoose 8' },
      { key: 'AI', vals: 'bart-large-mnli, bart-large-cnn, Tesseract.js, Puppeteer' },
      { key: 'Auth', vals: 'Firebase Auth, Firebase Admin' },
      { key: 'Languages', vals: 'react-i18next, Localazy' },
    ],
    commands: ['git clone https://github.com/NITHINKR06/cyberawareness', 'cd cyberawareness && npm install'],
    facts: [
      { k: 'API endpoints', v: '70+' },
      { k: 'Languages', v: '3' },
      { k: 'Learning modules', v: '5' },
      { k: 'NLP Engine', v: 'BART' },
    ],
    topics: ['cybersecurity', 'nlp', 'scam-detection', 'multilingual'],
  },
  'chc-secure': {
    name: 'chc-secure-file-system',
    tagline: 'Files encrypted with a key chained to their own history.',
    summary:
      'A secure file management system using Contextual Hash Chain encryption. Every upload gets a block on a tamper-evident hash chain, the file is encrypted from that block, and access is granted per user.',
    columns: [
      {
        title: 'Encryption',
        tone: DOSSIER_RUST,
        items: [
          'Contextual Hash Chain encryption',
          'HMAC-SHA256 keystream over 32-byte chained blocks',
          'A seed from the owner secret, block hash, time and file id',
          'Seeds wrapped per user with Fernet',
        ],
      },
      {
        title: 'Access and audit',
        tone: DOSSIER_SLATE,
        items: [
          'PBKDF2-derived user keys',
          'Owner and authorised-user checks',
          'Every access written to the hash chain',
          'Firestore storage with a local fallback',
        ],
      },
    ],
    archNote:
      'An upload goes through six steps; a download checks the chain and the user before anything is decrypted.',
    stages: [
      { n: '01', title: 'Upload', what: 'The file arrives with the user’s session.', tech: 'React, Axios, Flask 2.3' },
      { n: '02', title: 'Ledger block', what: 'A new block on the SHA-256 hash chain.', tech: 'SHA-256' },
      {
        n: '03',
        title: 'Seed',
        what: 'Derived from the owner secret, block hash, time and file id.',
        tech: 'HMAC',
      },
      {
        n: '04',
        title: 'Encryption',
        what: 'A keystream that changes with every encrypted block.',
        tech: 'HMAC-SHA256',
      },
      { n: '05', title: 'Store', what: 'Ciphertext and metadata saved.', tech: 'Firebase Firestore, local JSON' },
      { n: '06', title: 'Per-user keys', what: 'The seed is wrapped for each authorised user.', tech: 'Fernet, PBKDF2' },
    ],
    stack: [
      { key: 'Backend', vals: 'Flask 2.3.3, Gunicorn, Python 3.8+' },
      { key: 'Frontend', vals: 'React, TypeScript, Vite, Tailwind CSS, Axios' },
      { key: 'Cryptography', vals: 'HMAC-SHA256, Fernet, PBKDF2-SHA256, SHA-256 chain' },
      { key: 'Storage', vals: 'Firebase Firestore, local JSON' },
    ],
    commands: ['git clone https://github.com/NITHINKR06/chc-secure-file-system'],
    facts: [
      { k: 'Cipher', v: 'CHC' },
      { k: 'Key derivation', v: 'PBKDF2' },
      { k: 'Backend', v: 'Flask' },
      { k: 'Audit', v: 'SHA-256' },
    ],
    topics: ['cryptography', 'forward-security', 'blockchain-audit', 'hmac-sha256'],
  },
  gitpulse: {
    name: 'GitPulse',
    tagline: 'Six GitHub analytics endpoints. Zero rate-limit bottlenecks.',
    columns: [
      {
        title: 'Concurrency',
        tone: DOSSIER_RUST,
        items: [
          'Spring @Async task execution across external API calls',
          'Non-blocking CompletableFuture aggregation fan-out',
          'Six dedicated profile and repository analytics endpoints',
          'Language distribution, stars, forks and top repos rolled up',
        ],
      },
      {
        title: 'Caching & Delivery',
        tone: DOSSIER_SLATE,
        items: [
          'Redis response cache with 10-minute TTL window',
          'Protects GitHub REST API rate-limit quotas under bursts',
          'Containerized runtime via Docker',
          'Responsive dark Thymeleaf developer profile cards',
        ],
      },
    ],
    archNote: 'Incoming profile queries hit Redis first and fan out concurrently only on cache misses.',
    stages: [
      { n: '01', title: 'Request', what: 'Developer handle arrives at the REST controller.', tech: 'Spring Boot' },
      { n: '02', title: 'Cache Check', what: '10-minute TTL lookup avoids redundant GitHub calls.', tech: 'Redis, Spring Cache' },
      { n: '03', title: 'Async Fan-Out', what: 'Repos, languages and stars fetched concurrently.', tech: '@Async, CompletableFuture' },
      { n: '04', title: 'Render', what: 'Structured JSON API or Thymeleaf profile card returned.', tech: 'Thymeleaf, Tailwind CSS' },
    ],
    stack: [
      { key: 'Backend', vals: 'Java, Spring Boot, @Async, CompletableFuture, Spring Cache' },
      { key: 'Caching & Ops', vals: 'Redis (10-min TTL), Docker' },
      { key: 'Frontend', vals: 'Thymeleaf, Tailwind CSS' },
    ],
    commands: ['git clone https://github.com/NITHINKR06/gitpulse', 'cd gitpulse && docker compose up --build'],
    facts: [
      { k: 'Endpoints', v: '6' },
      { k: 'Cache TTL', v: '10m' },
      { k: 'Runtime', v: 'Java' },
      { k: 'Mode', v: 'Async' },
    ],
    topics: ['spring-boot', 'redis-cache', 'async-java', 'github-api'],
  },
  driftguard: {
    name: 'DriftGuard',
    tagline: 'Zero-day network traffic shifts shape. The detector adapts in real time.',
    columns: [
      {
        title: 'Ensemble Models',
        tone: DOSSIER_RUST,
        items: [
          'Isolation Forest unsupervised anomaly detector (0.3 weight)',
          'Symmetric 77 → 50 → 25 → 50 → 77 Dense Autoencoder (0.4 weight)',
          'Bidirectional LSTM temporal flow autoencoder (0.3 weight)',
          'SHAP feature attributions explaining every flagged flow',
        ],
      },
      {
        title: 'Cross-Network Validation',
        tone: DOSSIER_SLATE,
        items: [
          'Trained on CICIDS2017 academic flow traces',
          'Cross-validated against UNSW-NB15 unseen attack topologies',
          'Real-world ISP traffic evaluation on UGR16v2noIRC',
          'Low-latency throughput around ~2,380 flows per second',
        ],
      },
    ],
    archNote: 'Network flow windows flow through three diverse models before weighted fusion and SHAP attribution.',
    stages: [
      { n: '01', title: 'Flow Ingestion', what: 'Normalized 77-feature network flow records.', tech: 'Python, scikit-learn' },
      { n: '02', title: 'Tree Anomaly', what: 'Fast unsupervised outlier scoring.', tech: 'Isolation Forest' },
      { n: '03', title: 'Reconstruction', what: 'Dense & Bi-LSTM autoencoders detect benign deviations.', tech: 'TensorFlow, Bi-LSTM' },
      { n: '04', title: 'Weighted Fusion & SHAP', what: 'Fuses scores and explains flagged traffic features.', tech: 'SHAP' },
    ],
    stack: [
      { key: 'Deep Learning', vals: 'TensorFlow, Dense Autoencoder, Bidirectional LSTM' },
      { key: 'ML & Explainability', vals: 'scikit-learn, Isolation Forest, SHAP' },
      { key: 'Datasets', vals: 'CICIDS2017, UNSW-NB15, UGR16v2noIRC' },
    ],
    commands: ['git clone https://github.com/NITHINKR06/DriftGuard'],
    facts: [
      { k: 'Throughput', v: '2,380/s' },
      { k: 'Models', v: '3' },
      { k: 'Datasets', v: '3' },
      { k: 'XAI', v: 'SHAP' },
    ],
    topics: ['intrusion-detection', 'anomaly-detection', 'ensemble-ml', 'shap'],
  },
  haqms: {
    name: 'HAQMS',
    tagline: 'In emergency triage, latency is not a metric. It is time.',
    columns: [
      {
        title: 'Queue Orchestration',
        tone: DOSSIER_RUST,
        items: [
          'Bidirectional WebSocket + Redis Pub/Sub live state sync',
          'Under 50ms broadcast latency to doctor consoles & kiosks',
          'Dynamic wait-time forecasting per department consultation rate',
          'Emergency triage override lane with instant token reprioritization',
        ],
      },
      {
        title: 'Clinical Access & Ops',
        tone: DOSSIER_SLATE,
        items: [
          'Strict RBAC across Superadmin, Specialists, Triage Nurses & Kiosks',
          'Mobile QR check-in and automated queue updates',
          'PostgreSQL + Prisma transactional token persistence',
          'Containerized multi-service Docker Compose stack',
        ],
      },
    ],
    archNote: 'Patient check-ins trigger transactional PostgreSQL state transitions pushed over Redis Pub/Sub.',
    stages: [
      { n: '01', title: 'Check-In & QR Token', what: 'Patient joins department queue or triage lane.', tech: 'Next.js, Tailwind CSS' },
      { n: '02', title: 'Persistence', what: 'ACID token state and wait-time forecast stored.', tech: 'PostgreSQL, Prisma ORM' },
      { n: '03', title: 'Pub/Sub Sync', what: 'Queue updates fan out across clinical nodes.', tech: 'Node.js, Redis, Socket.IO' },
      { n: '04', title: 'Consoles & Kiosks', what: 'Doctor stations & lobby displays stay synchronized live.', tech: 'Socket.IO Client, RBAC' },
    ],
    stack: [
      { key: 'Frontend', vals: 'Next.js, React, Tailwind CSS, Lucide Icons, Socket.IO Client' },
      { key: 'Backend', vals: 'Node.js, Express, TypeScript, Socket.IO, Redis' },
      { key: 'Database & Ops', vals: 'PostgreSQL, Prisma ORM, Docker Compose' },
    ],
    commands: ['git clone https://github.com/NITHINKR06/HAQMS', 'cd HAQMS && docker compose up --build'],
    facts: [
      { k: 'Sync Latency', v: '<50ms' },
      { k: 'Roles', v: '4' },
      { k: 'Database', v: 'Postgres' },
      { k: 'Transport', v: 'WS+Redis' },
    ],
    topics: ['realtime-systems', 'websockets', 'healthcare', 'redis-pubsub'],
  },
};

function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

function parseDetailsSections(details?: string) {
  const sections: { heading: string; paragraphs: string[]; bullets: string[] }[] = [];
  if (!details) return sections;

  let current: { heading: string; paragraphs: string[]; bullets: string[] } = {
    heading: 'Overview',
    paragraphs: [],
    bullets: [],
  };

  for (const rawLine of details.split('\n')) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^#{1,3}\s+/.test(line)) {
      if (current.paragraphs.length > 0 || current.bullets.length > 0) {
        sections.push(current);
      }
      current = {
        heading: line.replace(/^#{1,3}\s+/, '').trim(),
        paragraphs: [],
        bullets: [],
      };
    } else if (/^[-*•]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      current.bullets.push(stripMarkdown(line.replace(/^([-*•]|\d+\.)\s+/, '')));
    } else {
      current.paragraphs.push(stripMarkdown(line));
    }
  }
  if (current.paragraphs.length > 0 || current.bullets.length > 0) {
    sections.push(current);
  }
  return sections;
}

function buildAutoDossier(project: Project): CuratedOverride {
  const sections = parseDetailsSections(project.details);
  const bulletSections = sections.filter((s) => s.bullets.length > 0);
  const overviewSec = sections.find((s) => /overview/i.test(s.heading)) ?? sections[0];

  let columns: DossierColumn[] = [];
  if (bulletSections.length >= 2) {
    columns = [
      { title: bulletSections[0].heading, tone: DOSSIER_RUST, items: bulletSections[0].bullets.slice(0, 5) },
      { title: bulletSections[1].heading, tone: DOSSIER_SLATE, items: bulletSections[1].bullets.slice(0, 5) },
    ];
  } else {
    const allBullets = bulletSections.flatMap((s) => s.bullets);
    const mid = Math.ceil(allBullets.length / 2);
    if (allBullets.length >= 2) {
      columns = [
        { title: 'Capabilities', tone: DOSSIER_RUST, items: allBullets.slice(0, mid).slice(0, 5) },
        { title: 'Engineering & Setup', tone: DOSSIER_SLATE, items: allBullets.slice(mid).slice(0, 5) },
      ];
    } else {
      columns = [
        {
          title: 'Core Focus',
          tone: DOSSIER_RUST,
          items: sections.slice(0, 3).map((s) => `${s.heading}: ${s.paragraphs[0] ?? project.description}`).slice(0, 3),
        },
        {
          title: 'Tech Highlights',
          tone: DOSSIER_SLATE,
          items: project.technologies.slice(0, 5),
        },
      ];
    }
  }

  const stageSources = sections.filter((s) => !/overview/i.test(s.heading)).slice(0, 6);
  const stages: DossierStage[] =
    stageSources.length > 0
      ? stageSources.map((s, idx) => ({
          n: String(idx + 1).padStart(2, '0'),
          title: s.heading,
          what: s.paragraphs[0] ?? s.bullets[0] ?? project.description,
          tech:
            s.bullets.length > 1
              ? s.bullets.slice(0, 3).join(' · ')
              : project.technologies.slice(0, 4).join(', '),
        }))
      : [
          {
            n: '01',
            title: 'Architecture & Implementation',
            what: project.description,
            tech: project.technologies.join(', '),
          },
        ];

  const frontendTech = project.technologies.filter((t) =>
    /react|next|vite|tailwind|html|css|typescript|javascript|svelte|framer|gsap|three/i.test(t),
  );
  const backendTech = project.technologies.filter((t) =>
    /node|express|python|flask|fastapi|java|spring|firebase|mongo|postgres|sql|redis|prisma/i.test(t),
  );
  const otherTech = project.technologies.filter(
    (t) => !frontendTech.includes(t) && !backendTech.includes(t),
  );

  const stack: DossierStackGroup[] = [
    ...(frontendTech.length > 0 ? [{ key: 'Frontend', vals: frontendTech.join(', ') }] : []),
    ...(backendTech.length > 0 ? [{ key: 'Backend & Data', vals: backendTech.join(', ') }] : []),
    ...(otherTech.length > 0
      ? [{ key: frontendTech.length === 0 && backendTech.length === 0 ? 'Core Stack' : 'Tools & Infra', vals: otherTech.join(', ') }]
      : []),
  ];

  const firstSentence = (overviewSec?.paragraphs[0] || project.description).split(/\.\s+/)[0];
  const tagline = firstSentence.endsWith('.') ? firstSentence : `${firstSentence}.`;

  const commands = project.githubUrl
    ? [`git clone ${project.githubUrl}`]
    : ['Repository metadata bundled in portfolio archive'];

  const facts: DossierFact[] = [
    {
      k: 'Status',
      v: project.status === 'completed' ? 'Shipped' : project.status === 'in-progress' ? 'Active' : 'Planned',
    },
    { k: 'Stack Items', v: String(project.technologies.length) },
    { k: 'Priority', v: (project.priority ?? 'standard').toUpperCase() },
    { k: 'Access', v: project.liveUrl ? 'Live + Repo' : project.githubUrl ? 'Open Source' : 'Private' },
  ];

  return {
    tagline,
    summary: overviewSec?.paragraphs[0] || project.description,
    columns,
    archNote: 'Key engineering modules and runtime responsibilities across the build.',
    stages,
    stack,
    commands,
    facts,
    topics: project.technologies
      .slice(0, 6)
      .map((t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')),
  };
}

export function buildProjectDossier(project: Project): ProjectDossierData {
  const statusMap = {
    completed: { label: 'Completed', tone: '#3d6b47' },
    'in-progress': { label: 'In Progress', tone: '#b5621e' },
    planned: { label: 'Planned', tone: '#7a746a' },
  } as const;
  const st = statusMap[project.status] ?? statusMap.completed;

  const curated = CURATED_DOSSIERS[project.id];
  const base = curated ?? buildAutoDossier(project);

  const screenshots = Array.from(
    new Set([
      ...(project.screenshots ?? []),
      ...(project.image ? [project.image] : []),
    ]),
  );

  return {
    name: curated?.name ?? project.title,
    statusLabel: curated?.statusLabel ?? st.label,
    statusTone: st.tone,
    tagline: base.tagline,
    summary: curated?.summary ?? project.description,
    columns: base.columns,
    archNote: base.archNote,
    stages: base.stages,
    stack: base.stack,
    commands: base.commands,
    facts: base.facts,
    topics: base.topics,
    repoUrl: project.githubUrl,
    liveUrl: project.liveUrl,
    screenshots,
  };
}
