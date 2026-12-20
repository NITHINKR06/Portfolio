import { portfolioData, type Project } from '../../data';

export type ArchiveAreaKey = 'sec' | 'dist' | 'ai';

export interface ArchiveProject {
  n: string;
  projectId: string;
  name: string;
  area: ArchiveAreaKey;
  desc: string;
  stack: string[];
  more: number;
  repo: string | null;
  liveUrl: string | null;
  cover: string;
  image: string | null;
  project: Project;
}

export const AREAS: Record<ArchiveAreaKey, string> = {
  sec: 'Cybersecurity',
  dist: 'Distributed and cloud',
  ai: 'AI and ML',
};

const ARCHIVE_META: Record<
  string,
  { name: string; area: ArchiveAreaKey; cover: string; desc: string }
> = {
  employment: {
    name: 'ProMarket',
    area: 'dist',
    cover: '#1f3a5f',
    desc: 'Local services marketplace with horizontally scaled FastAPI replicas behind NGINX, atomic PostgreSQL time-slot locking and a 3-node Patroni cluster.',
  },
  trafficsense: {
    name: 'TrafficSense',
    area: 'ai',
    cover: '#c8402e',
    desc: 'Privacy-first civic traffic intelligence and mobility platform with 50 m geospatial clustering, a 6-level corroboration ladder and Gemini Vision for hazards.',
  },
  droplink: {
    name: 'DropLink',
    area: 'dist',
    cover: '#2f6f5e',
    desc: 'Instant two-way file, text and chat transfer between PC and phone, over LAN or the internet, powered by FastAPI WebSockets and chunked async transfers.',
  },
  walrus: {
    name: 'Walrus',
    area: 'sec',
    cover: '#3b2f6b',
    desc: 'Cybersecurity learning and scam protection with an AI scam analyser (BART-large-MNLI and OCR), gamified learning modules and a Time Machine.',
  },
  codesentinel: {
    name: 'CodeSentinel',
    area: 'sec',
    cover: '#141311',
    desc: 'Scans GitHub repos and live URLs with AST pattern scanning across 12+ vulnerability types, chains the findings, proves them with exploits and patches them.',
  },
  gitpulse: {
    name: 'GitPulse',
    area: 'dist',
    cover: '#9a5418',
    desc: 'Spring Boot REST API that aggregates GitHub developer metrics, language analytics, stars and top repositories, using @Async and Redis.',
  },
  driftguard: {
    name: 'DriftGuard',
    area: 'ai',
    cover: '#1f5a73',
    desc: 'Network intrusion detection that combines Isolation Forest, a dense autoencoder and a bidirectional LSTM with weighted fusion.',
  },
  'chc-secure': {
    name: 'CHC Secure File Management System',
    area: 'sec',
    cover: '#5b2333',
    desc: 'Blockchain-integrated encrypted file vault built on a custom Contextual Hash Chain algorithm, with HMAC-SHA256 forward security and per-user access.',
  },
};

export const ARCHIVE_PROJECTS: ArchiveProject[] = portfolioData.projects.map((project, idx) => {
  const meta = ARCHIVE_META[project.id];
  const stack = project.technologies.slice(0, 3);
  const more = Math.max(0, project.technologies.length - stack.length);

  return {
    n: String(idx + 1).padStart(2, '0'),
    projectId: project.id,
    name: meta?.name ?? project.title.split(' - ')[0].trim(),
    area: meta?.area ?? 'dist',
    desc: meta?.desc ?? project.description,
    stack,
    more,
    repo: project.githubUrl ?? null,
    liveUrl: project.liveUrl ?? null,
    cover: meta?.cover ?? '#141311',
    image: project.thumbnail ?? project.screenshots?.[0] ?? null,
    project,
  };
});
