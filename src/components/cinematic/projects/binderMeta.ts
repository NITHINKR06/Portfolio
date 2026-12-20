export interface BinderProjectMeta {
  id: string;
  tabLabel: string;
  watermark: string;
  shortTitle: string;
  category: string;
  figureCaption: string;
  quote: string;
  kpi: string;
  kpiLabel: string;
}

export const BINDER_FLAGSHIP_META: BinderProjectMeta[] = [
  {
    id: 'employment',
    tabLabel: 'ProMarket',
    watermark: 'PROMARKET.',
    shortTitle: 'PROMARKET: SERVICES MARKETPLACE',
    category: 'FastAPI Replicas, Patroni HA PostgreSQL, Terraform',
    figureCaption: 'Fig. 01 — Horizontally scaled FastAPI marketplace with atomic slot locking & Patroni HA.',
    quote: 'ZERO DOUBLE-BOOKINGS UNDER LOAD. ZERO LOST WRITES ON FAILOVER.',
    kpi: '184/s',
    kpiLabel: 'Req/s Across 3 FastAPI Replicas Behind NGINX (40ms P99)',
  },
  {
    id: 'trafficsense',
    tabLabel: 'TrafficSense',
    watermark: 'TRAFFICSENSE.',
    shortTitle: 'TRAFFICSENSE: CIVIC MOBILITY',
    category: 'Next.js 16, PostGIS, Gemini Vision, OSRM Routing',
    figureCaption: 'Fig. 02 — 6-level incident corroboration ladder, OSRM detours & Ed25519 delay receipts.',
    quote: 'VERIFIED ROAD INTELLIGENCE WITHOUT CONTINUOUS GPS TRACKING.',
    kpi: 'L1–L6',
    kpiLabel: 'Deterministic Corroboration Ladder + Multimodal Vision Proof',
  },
  {
    id: 'droplink',
    tabLabel: 'DropLink',
    watermark: 'DROPLINK.',
    shortTitle: 'DROPLINK: INSTANT FILE TRANSFER',
    category: 'FastAPI, WebSockets, Chunked Async Uploads',
    figureCaption: 'Fig. 03 — Zero-login bidirectional file & clipboard transfer over LAN and internet.',
    quote: 'DRAG, DROP, DONE. PC TO MOBILE IN ONE LIVE SESSION LINK.',
    kpi: 'WS',
    kpiLabel: 'Real-Time Chunked Async Transfers + Grouped ZIP Streams',
  },
  {
    id: 'walrus',
    tabLabel: 'WALRUS',
    watermark: 'WALRUS.',
    shortTitle: 'WALRUS: CYBER SAFETY PLATFORM',
    category: 'NLP Threat Detection, OCR, Multilingual (EN · HI · KN)',
    figureCaption: 'Fig. 04 — Multilingual AI scam analyzer, OCR check & gamified cyber modules.',
    quote: 'PHISHING SPEAKS EVERY LANGUAGE. DEFENSE SHOULD TOO.',
    kpi: '70+',
    kpiLabel: 'Express API Endpoints Protecting 3-Language Learning & Scam Triage',
  },
  {
    id: 'codesentinel',
    tabLabel: 'CodeSentinel',
    watermark: 'CODESENTINEL.',
    shortTitle: 'CODESENTINEL: AST & EXPLOIT ENGINE',
    category: 'Security Platform, AST Analysis, LLM Patching',
    figureCaption: 'Fig. 05 — Automated AST scanning, attack-graph modeling & PoC synthesis.',
    quote: 'FIND THE FLAW BEFORE IT SHIPS. PATCH IT BEFORE IT BREAKS.',
    kpi: '12+',
    kpiLabel: 'AST Vulnerability Classes & Chained PoC Exploit Paths',
  },
  {
    id: 'gitpulse',
    tabLabel: 'GitPulse',
    watermark: 'GITPULSE.',
    shortTitle: 'GITPULSE: DEVELOPER PROFILE API',
    category: 'Spring Boot, Redis Cache, Async Java',
    figureCaption: 'Fig. 06 — Non-blocking CompletableFuture aggregation with 10-min Redis TTL.',
    quote: 'SIX ENDPOINTS. ZERO RATE-LIMIT BOTTLENECKS.',
    kpi: '10m',
    kpiLabel: 'Redis Cache TTL Protecting Concurrent GitHub Aggregations',
  },
  {
    id: 'driftguard',
    tabLabel: 'DriftGuard',
    watermark: 'DRIFTGUARD.',
    shortTitle: 'DRIFTGUARD: ML INTRUSION DETECTOR',
    category: 'Ensemble ML, Network Security, TensorFlow, SHAP',
    figureCaption: 'Fig. 07 — Isolation Forest + Dense Autoencoder + Bi-LSTM weighted fusion.',
    quote: 'ZERO-DAY TRAFFIC CHANGES SHAPE. THE DETECTOR ADAPTS IN REAL TIME.',
    kpi: '2,380',
    kpiLabel: 'Network Flows/Sec Ensemble Inference Throughput',
  },
  {
    id: 'chc-secure',
    tabLabel: 'CHC Secure',
    watermark: 'CHC SECURE.',
    shortTitle: 'CHC SECURE: FORWARD-KEY VAULT',
    category: 'Cryptography, HMAC-SHA256, Forward Security',
    figureCaption: 'Fig. 08 — Contextual hash-chain architecture isolating key compromise.',
    quote: 'ONE COMPROMISED KEY NEVER EXPOSES WHAT CAME BEFORE.',
    kpi: 'SHA256',
    kpiLabel: 'Contextual HMAC Hash-Chain with Tamper-Proof Audit Trail',
  },
];

export function getBinderMeta(projectId: string, index: number): BinderProjectMeta {
  const found = BINDER_FLAGSHIP_META.find((m) => m.id === projectId);
  if (found) return found;
  return {
    id: projectId,
    tabLabel: `Case ${String(index + 1).padStart(2, '0')}`,
    watermark: `CASE ${String(index + 1).padStart(2, '0')}.`,
    shortTitle: projectId.toUpperCase(),
    category: 'Full-Stack Engineering',
    figureCaption: `Fig. ${String(index + 1).padStart(2, '0')} — Production Case Study`,
    quote: 'ENGINEERED FOR PRODUCTION RELIABILITY.',
    kpi: String(index + 1).padStart(2, '0'),
    kpiLabel: 'Flagship Engineering Build',
  };
}
