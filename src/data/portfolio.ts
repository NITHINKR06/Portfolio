/**
 * @module portfolio-data
 * @author  Nithin K R — https://github.com/NITHINKR06
 * @license Attribution required — see LICENSE in project root
 *
 * Personal portfolio data for Nithin K R.
 * This file contains personal content specific to Nithin K R.
 * Use of this file's structure is permitted for learning;
 * redistribution with original content is not permitted.
 */

import type { Education, Certifications } from './types';

export const portfolioData = {
  personal: {
    name: 'Nithin K R',
    title: 'Full Stack Developer | Cyber Security Researcher',
    email: 'nithinpoojari717@gmail.com',
    github: 'https://github.com/NITHINKR06',
    linkedin: 'https://linkedin.com/in/nithinkr06',
    location: 'Karnataka, IN',
    bio: 'Passionate Full Stack Developer with expertise in modern web technologies and a focus on creating scalable, user-centric applications.',
  },

  skills: [
    {
      category: 'Frontend',
      items: [
        {
          name: 'HTML5',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
          link: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
          color: '#E34F26',
        },
        {
          name: 'CSS3',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
          link: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
          color: '#1572B6',
        },
        {
          name: 'JavaScript',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
          link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
          color: '#F7DF1E',
        },
        {
          name: 'TypeScript',
          logo: '/logos/typescript-original.svg',
          link: 'https://www.typescriptlang.org/',
          color: '#3178C6',
        },
        {
          name: 'React',
          logo: '/logos/react-original.svg',
          link: 'https://react.dev/',
          color: '#61DAFB',
        },
        {
          name: 'Next.js',
          logo: '/logos/nextjs-original.svg',
          link: 'https://nextjs.org/',
          color: '#141414',
        },
        {
          name: 'React Native',
          logo: '/logos/react-original.svg',
          link: 'https://reactnative.dev/',
          color: '#61DAFB',
        },
        {
          name: 'Tailwind CSS',
          logo: '/logos/tailwindcss-original.svg',
          link: 'https://tailwindcss.com/',
          color: '#38BDF8',
        },
        {
          name: 'Framer Motion',
          logo: 'https://cdn.simpleicons.org/framer',
          link: 'https://www.framer.com/motion/',
          color: '#FF008C',
        },
      ],
    },
    {
      category: 'Backend',
      items: [
        {
          name: 'Node.js',
          logo: '/logos/nodejs-original.svg',
          link: 'https://nodejs.org/',
          color: '#5FA04E',
        },
        {
          name: 'Express.js',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
          link: 'https://expressjs.com/',
          color: '#FFFFFF',
        },
        {
          name: 'Python',
          logo: '/logos/python-original.svg',
          link: 'https://www.python.org/',
          color: '#3776AB',
        },
        {
          name: 'FastAPI',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
          link: 'https://fastapi.tiangolo.com/',
          color: '#009688',
        },
        {
          name: 'Java',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
          link: 'https://www.java.com/',
          color: '#ED8B00',
        },
        {
          name: 'Go',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
          link: 'https://go.dev/',
          color: '#00ADD8',
        },
        {
          name: 'Spring Boot',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
          link: 'https://spring.io/projects/spring-boot',
          color: '#6DB33F',
        },
        {
          name: 'SQL',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg',
          link: 'https://en.wikipedia.org/wiki/SQL',
          color: '#0078D4',
        },
        {
          name: 'PostgreSQL',
          logo: '/logos/postgresql-original.svg',
          link: 'https://www.postgresql.org/',
          color: '#336791',
        },
        {
          name: 'MongoDB',
          logo: '/logos/mongodb-original.svg',
          link: 'https://www.mongodb.com/',
          color: '#47A248',
        },
        {
          name: 'Redis',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg',
          link: 'https://redis.io/',
          color: '#DC382D',
        },
        {
          name: 'SQLAlchemy',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlalchemy/sqlalchemy-original.svg',
          link: 'https://www.sqlalchemy.org/',
          color: '#D71F00',
        },
        {
          name: 'Prisma',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
          link: 'https://www.prisma.io/',
          color: '#2D3748',
        },
        {
          name: 'Supabase',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
          link: 'https://supabase.com/',
          color: '#3ECF8E',
        },
        {
          name: 'Firebase',
          logo: '/logos/firebase-original.svg',
          link: 'https://firebase.google.com/',
          color: '#FFCA28',
        },
      ],
    },
    {
      category: 'DevOps',
      items: [
        {
          name: 'Docker',
          logo: '/logos/docker-original.svg',
          link: 'https://www.docker.com/',
          color: '#2496ED',
        },
        {
          name: 'AWS',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg',
          link: 'https://aws.amazon.com/',
          color: '#FF9900',
        },
        {
          name: 'Terraform',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg',
          link: 'https://www.terraform.io/',
          color: '#7B42BC',
        },
        {
          name: 'NGINX',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg',
          link: 'https://nginx.org/',
          color: '#009639',
        },
        {
          name: 'Prometheus',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg',
          link: 'https://prometheus.io/',
          color: '#E6522C',
        },
        {
          name: 'Grafana',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg',
          link: 'https://grafana.com/',
          color: '#F46800',
        },
        {
          name: 'Linux',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
          link: 'https://www.kernel.org/',
          color: '#FCC624',
        },
        {
          name: 'Vercel',
          logo: '/logos/vercel-original.svg',
          link: 'https://vercel.com/',
          color: '#FFFFFF',
        },
        {
          name: 'GitHub Actions',
          logo: '/logos/githubactions-original.svg',
          link: 'https://github.com/features/actions',
          color: '#2088FF',
        },
      ],
    },
    {
      category: 'Tools',
      items: [
        {
          name: 'Git',
          logo: '/logos/git-original.svg',
          link: 'https://git-scm.com/',
          color: '#F05032',
        },
        {
          name: 'GitHub',
          logo: '/logos/github-original.svg',
          link: 'https://github.com/',
          color: '#FFFFFF',
        },
        {
          name: 'VSCode',
          logo: '/logos/vscode-original.svg',
          link: 'https://code.visualstudio.com/',
          color: '#007ACC',
        },
        {
          name: 'Figma',
          logo: '/logos/figma-original.svg',
          link: 'https://figma.com/',
          color: '#F24E1E',
        },
        {
          name: 'Postman',
          logo: '/logos/postman.svg',
          link: 'https://www.postman.com/',
          color: '#FF6C37',
        },
        {
          name: 'pytest',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg',
          link: 'https://docs.pytest.org/',
          color: '#0A9EDC',
        },
        {
          name: 'Vitest',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitest/vitest-original.svg',
          link: 'https://vitest.dev/',
          color: '#6E9F18',
        },
        {
          name: 'MSW',
          logo: 'https://cdn.simpleicons.org/mockserviceworker',
          link: 'https://mswjs.io/',
          color: '#FF6A33',
        },
        {
          name: 'Locust',
          logo: 'https://cdn.simpleicons.org/locust',
          link: 'https://locust.io/',
          color: '#34B27B',
        },
      ],
    },
    {
      category: 'Security',
      items: [
        {
          name: 'Kali Linux',
          logo: 'https://cdn.simpleicons.org/kalilinux',
          link: 'https://www.kali.org/',
          color: '#557C94',
        },
        {
          name: 'TryHackMe',
          logo: 'https://cdn.simpleicons.org/tryhackme',
          link: 'https://tryhackme.com/',
          color: '#212C42',
        },
        {
          name: 'Wireshark',
          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/networkx/networkx-original.svg',
          link: 'https://www.wireshark.org/',
          color: '#1679A7',
        },
      ],
    },
  ] as Skill[],

  projects: [
    {
      id: 'employment',
      title: 'ProMarket - Scalable Services Marketplace',
      description:
        'Full-stack local services marketplace with horizontally scaled FastAPI replicas behind NGINX, atomic PostgreSQL time-slot locking, 3-node Patroni HA failover, Redis caching, Terraform IaC, and Prometheus/Grafana/Jaeger observability.',
      details: `## Overview
ProMarket is a horizontally scalable, fault-tolerant local services marketplace for India where customers discover verified professionals, book slots atomically without double-booking, pay via UPI QR, and leave reviews.

## Key Features
- **Booking Concurrency & Resilience**: Atomic \`TimeSlot\` row locking (\`FOR UPDATE\`), partial unique slot/idempotency indexes, \`Idempotency-Key\` support, and async circuit breakers (130+ automated tests)
- **Horizontal Scaling & Caching**: NGINX \`least_conn\` load balancing across 3 FastAPI replicas with fail-open Redis read-through caching (184+ req/s benchmarked)
- **Database High Availability**: 3-node PostgreSQL 16 cluster managed with Patroni + etcd behind HAProxy (RTO 29.5s, RPO 0 under primary failover)
- **Full Observability & IaC**: Prometheus metrics, Grafana dashboards, Jaeger OTLP tracing, Alertmanager rules, and modular Terraform infrastructure

## Technical Stack
- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Python, FastAPI, SQLAlchemy, Redis, NGINX
- **Database & Infra**: PostgreSQL 16 (Patroni + HAProxy), Docker, Terraform, Prometheus, Grafana, Jaeger`,
      technologies: [
        'FastAPI',
        'Next.js',
        'PostgreSQL',
        'Redis',
        'Docker',
        'Terraform',
        'Prometheus',
        'Grafana',
      ],
      githubUrl: 'https://github.com/NITHINKR06/Employment',
      liveUrl: 'https://emprev.vercel.app',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/Employment/preview.webp',
      screenshots: ['/projects/Employment/preview.webp'],
    },
    {
      id: 'trafficsense',
      title: 'TrafficSense - Civic Traffic Intelligence Platform',
      description:
        'Privacy-first civic traffic intelligence and mobility platform with 50m geospatial clustering, a 6-level corroboration ladder, Gemini Vision hazard verification, OSRM detour routing, and zero-surveillance employer delay receipts.',
      details: `## Overview
TrafficSense replaces unverified traffic rumors and continuous GPS tracking with multi-source corroboration, multimodal Gemini Vision checks, deterministic delay math, proactive detour routing, and consent-guaranteed workplace delay receipts.

## Key Features
- **Six-Level Corroboration Ladder (L1–L6)**: Progresses from citizen report and 50m geospatial segment snapping through multi-source corroboration, speed-slowdown proof, Gemini Vision hazard verification, and civic authority confirmation
- **Dynamic OSRM Detour Routing**: Interactive corridor map with 200m incident collision checks and detour alerts triggered only when time savings exceed 5 minutes
- **Consent-Guaranteed Delay Receipts**: Cryptographically signed (Ed25519) workplace delay receipts shared without revealing GPS tracks or routes
- **Civic Authority Analytics**: Longitudinal hotspot heatmaps, cause-mix breakdowns, and Row-Level Security across commuter, employer, and authority roles

## Technical Stack
- **Web App**: Next.js 16 (App Router, Turbopack), Tailwind CSS, Leaflet / MapLibre GL
- **Mobile App**: React Native, Expo SDK 57, TypeScript
- **Backend & Data**: PostgreSQL 17, PostGIS, Supabase (RLS & RPCs), OSRM, Google Gemini Vision`,
      technologies: [
        'Next.js',
        'TypeScript',
        'React Native',
        'PostgreSQL',
        'PostGIS',
        'Supabase',
        'Gemini Vision',
        'OSRM',
      ],
      githubUrl: 'https://github.com/NITHINKR06/TrafficSense',
      liveUrl: 'https://trafficsenseweb.vercel.app',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/TrafficSense/preview.webp',
      screenshots: ['/projects/TrafficSense/preview.webp'],
    },
    {
      id: 'droplink',
      title: 'DropLink - PC & Mobile File Transfer',
      description:
        'Instant bidirectional file, text, and chat transfer between PC and mobile over LAN or the internet, powered by FastAPI WebSockets, chunked async uploads, path-traversal guards, and grouped ZIP downloads.',
      details: `## Overview
DropLink enables instant drag-and-drop, clipboard-paste (\`Ctrl+V\`), and mobile file/text sharing with zero login or pairing—anyone with the live session link sees shared files and downloads in one tap.

## Key Features
- **Bidirectional Real-Time Sync**: Live upload progress, instant text snippets, and file transfer updates broadcast over WebSockets
- **Chunked Async Uploads**: Non-blocking chunked file ingestion supporting folders, multi-file batches, and grouped ZIP archive downloads
- **Security & Resource Controls**: Path-traversal sanitization, configurable file-size ceilings, and automatic file expiry
- **Observability & Fault Testing**: Prometheus metrics, Grafana/Alertmanager stack, Toxiproxy fault injection, and Locust load benchmarking

## Technical Stack
- **Frontend**: React, JavaScript, HTML, CSS
- **Backend**: Python, FastAPI, Uvicorn, WebSockets
- **Testing & Monitoring**: unittest, Jest, Locust, Toxiproxy, Prometheus, Grafana`,
      technologies: [
        'FastAPI',
        'Python',
        'React',
        'WebSockets',
        'JavaScript',
        'Prometheus',
        'Locust',
      ],
      githubUrl: 'https://github.com/NITHINKR06/droplink',
      liveUrl: 'https://droplink-4i3f.onrender.com',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/droplink/preview.webp',
      screenshots: ['/projects/droplink/preview.webp'],
    },
    {
      id: 'walrus',
      title: 'WALRUS - Cybersecurity & Digital Safety Platform',
      description:
        'Full-stack cybersecurity learning and scam protection platform with an AI scam analyzer (BART-large-MNLI + OCR), gamified learning modules, Time Machine scenarios, and localization in English, Hindi, and Kannada.',
      details: `## Overview
WALRUS (Web Application for Learning, Reporting, and Understanding Security) is an AI-powered, gamified, multilingual cybersecurity education and threat-detection platform built for India.

## Key Features
- **AI-Powered Scam Analyzer**: Evaluates suspicious SMS, URLs, emails, and screenshots (via Tesseract.js OCR) with confidence scores and plain-language warnings
- **Gamified Learning**: Five progressive cybersecurity modules with quizzes, streaks, XP levels, and community leaderboards
- **Time Machine**: Interactive scenarios across 2015, 2025, and 2035 showing how digital fraud evolves
- **Multilingual & Hardened API**: Localized in English, Hindi (हिंदी), and Kannada (ಕನ್ನಡ), backed by 70+ Express REST endpoints, Firebase Auth, Helmet.js, and rate limiting

## Technical Stack
- **Frontend**: React 18.3, TypeScript 5.5, Vite 5.4
- **Backend**: Node.js, Express.js 5.x, MongoDB, Mongoose, Firebase Auth
- **AI & Security**: Hugging Face BART-large-MNLI, Tesseract.js OCR, Helmet.js, Cloudflare URL Scanner`,
      technologies: [
        'React',
        'TypeScript',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Firebase',
        'Hugging Face',
        'Tesseract.js',
      ],
      githubUrl: 'https://github.com/NITHINKR06/cyberawareness',
      liveUrl: 'https://cyberawareness-frontend.onrender.com/analyzer',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/cyberawareness/preview.webp',
      screenshots: [
        '/projects/cyberawareness/preview.webp',
        '/projects/cyberawareness/analyzer-suite.webp',
      ],
    },
    {
      id: 'codesentinel',
      title: 'CodeSentinel - Full-Stack Security Analysis Platform',
      description:
        'Full-stack security platform that scans GitHub repos and live URLs using AST pattern scanning (12+ vuln types), chains vulnerabilities, generates working PoC exploits, and opens GitHub PRs with LLM-verified patches.',
      details: `## Overview
CodeSentinel is a static-analysis, exploit-verification, and autonomous-remediation platform built with Next.js, FastAPI, Celery/Redis, and Docker Compose.

## Key Features
- **AST Pattern Scanning**: Scans GitHub repositories and live URLs across 12+ vulnerability classes including SQLi, XSS, SSRF, and path traversal
- **Vulnerability Chaining & PoC Verification**: Builds multi-step taint chains and executes proof-of-concept exploits in sandboxed containers to eliminate false positives
- **Red-Validated LLM Patching**: Generates context-aware fixes via Groq/Ollama, re-attacks each patch with a red agent, and submits automated GitHub Pull Requests
- **Live Attack Graph Dashboard**: Visualizes chains, findings, and remediation readiness with D3.js

## Technical Stack
- **Frontend**: Next.js, React, TypeScript, Tailwind CSS, D3.js
- **Backend**: Python, FastAPI, Tree-sitter, NetworkX, Celery, Redis
- **AI & Sandbox**: Groq, Ollama, LangChain, Docker Compose`,
      technologies: [
        'Next.js',
        'FastAPI',
        'Python',
        'TypeScript',
        'Docker',
        'D3.js',
        'Ollama',
        'Groq',
      ],
      githubUrl: 'https://github.com/NITHINKR06/codesentinel',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/codesentinel/preview.webp',
      screenshots: [
        '/projects/codesentinel/preview.webp',
        '/projects/codesentinel/red-team.webp',
        '/projects/codesentinel/blue-team.webp',
        '/projects/codesentinel/github.webp',
      ],
    },
    {
      id: 'gitpulse',
      title: 'GitPulse - GitHub Developer Profile API',
      description:
        'Scalable Spring Boot REST API that aggregates GitHub developer metrics, language analytics, stars, and top repositories using @Async + CompletableFuture concurrency and Redis caching (10-min TTL).',
      details: `## Overview
GitPulse hits the GitHub REST API, aggregates developer analytics across six endpoints, and returns both structured JSON and visual profile cards without hitting GitHub rate limits.

## Key Features
- **Asynchronous Concurrency**: Uses Spring \`@Async\` and Java \`CompletableFuture\` for non-blocking parallel fetches
- **Redis Caching**: 10-minute Redis cache TTL shields downstream GitHub API quotas under concurrent traffic
- **Developer Card UI**: Renders repository stats, language breakdowns, and top repositories via Thymeleaf templates

## Technical Stack
- **Backend**: Java 17, Spring Boot 3.5, Spring Cache
- **Cache & Infra**: Redis, Docker Compose
- **Frontend**: Thymeleaf, HTML, CSS`,
      technologies: ['Java', 'Spring Boot', 'Redis', 'Docker', 'Thymeleaf'],
      githubUrl: 'https://github.com/NITHINKR06/gitpulse',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/gitpulse/preview.webp',
      screenshots: [
        '/projects/gitpulse/preview.webp',
        '/projects/gitpulse/profile.webp',
      ],
    },
    {
      id: 'driftguard',
      title: 'DriftGuard - ML Network Intrusion Detection System',
      description:
        'Ensemble ML-based Network Intrusion Detection System combining Isolation Forest, Dense Autoencoder, and Bidirectional LSTM with weighted fusion, achieving ~2,380 flows/sec throughput across shifting network environments.',
      details: `## Overview
DriftGuard solves dataset shift in network intrusion detection by combining three complementary anomaly detectors and validating cross-environment generalization across CICIDS2017, UNSW-NB15, and UGR16v2noIRC.

## ML Architecture
- **Isolation Forest (0.3 weight)**: Fast tree-based anomaly detection on 77 normalized traffic features
- **Dense Autoencoder (0.4 weight)**: Symmetric 77 → 50 → 25 → 50 → 77 reconstruction network trained on benign flows
- **Bidirectional LSTM Autoencoder (0.3 weight)**: Sequence-window temporal anomaly detection

## Performance & Explainability
- Sustained throughput of ~2,380 network flows per second with calibrated severity triage
- SHAP (SHapley Additive exPlanations) per-flow feature attribution for analyst trust

## Technical Stack
- **ML & Core**: Python, scikit-learn, TensorFlow, Bidirectional LSTM, SHAP
- **Validation**: CICIDS2017, UNSW-NB15, UGR16v2noIRC, Jupyter Notebook`,
      technologies: ['Python', 'Jupyter Notebook', 'scikit-learn', 'TensorFlow', 'SHAP', 'LSTM'],
      githubUrl: 'https://github.com/NITHINKR06/DriftGuard',
      liveUrl: 'https://driftguard.vercel.app',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/DriftGuard/preview.webp',
      screenshots: ['/projects/DriftGuard/preview.webp'],
    },
    {
      id: 'chc-secure',
      title: 'CHC Secure File Management System',
      description:
        'Blockchain-integrated encrypted file vault built around a custom Contextual Hash Chain (CHC) algorithm with HMAC-SHA256 forward security, per-user wrapped seeds, and an immutable audit trail.',
      details: `## Overview
The CHC Secure File Management System binds each encrypted file to blockchain state using a custom Contextual Hash Chain (CHC) algorithm so compromising one file never compromises any other.

## Key Innovation
- **Contextual Hash Chain (CHC)**: Combines master secret, block hash, timestamp, and file ID via HMAC-SHA256
- **Forward Security**: Chained ciphertext state isolates key exposure to a single asset
- **Per-User Key Wrapping & Audit Trail**: Individual Fernet-wrapped seeds and an immutable SHA-256 blockchain audit log

## Architecture
- **Frontend**: React, TypeScript, Tailwind CSS
- **Encryption & Backend**: Python, Flask, PBKDF2-SHA256, HMAC-SHA256
- **Storage**: Firebase Firestore off-chain ciphertext and metadata`,
      technologies: ['Python', 'Flask', 'TypeScript', 'React', 'Firebase', 'HMAC-SHA256', 'Blockchain'],
      githubUrl: 'https://github.com/NITHINKR06/chc-secure-file-system',
      liveUrl: 'https://chc-secure-file-system.vercel.app',
      status: 'completed',
      priority: 'high',
      thumbnail: '/projects/chc-secure-file-system/preview.webp',
      screenshots: [
        '/projects/chc-secure-file-system/preview.webp',
        '/projects/chc/flowchart.webp',
      ],
    },
  ] as Project[],

  education: [
    {
      institution: 'NMAM Institute of Technology Nitte',
      degree: 'Computer Science(Cyber Security)',
      period: '2024 - 2027',
      description:
        "Pursuing Master's in Cyber Security with a focus on Ethical Hacking and Network Security",
      image: '/images/nmamit.webp',
    },
    {
      institution: 'SDM Institute of Technology Ujire',
      degree: 'Computer Science and Engineering(Full Stack)',
      period: '2021 - 2024',
      description: 'Specialized in Full Stack Development with a focus on modern web technologies',
      image: '/images/dip_ujire.webp',
    },
  ] as Education[],

  experience: [
    {
      company: 'Melsta Studio',
      position: 'Full Stack Developer Intern',
      period: 'Jun 2026 – Present',
      location: 'Bengaluru, Karnataka (Remote)',
      description: [
        'Developing and maintaining full-stack features for an AI-powered beauty marketplace platform connecting verified professionals and clients, using React.js, Node.js, and modern web technologies.',
        'Building responsive UI components, REST API integrations, and contributing to platform architecture in a fast-paced startup environment with flexible, remote-first workflows.',
      ],
      technologies: ['React.js', 'Node.js', 'REST API', 'Go'],
    },
    {
      company: 'Code lab systems Mangalore',
      position: 'Full Stack Developer Intern',
      period: '2024',
      location: 'Mangalore, IN',
      description: [
        'Led development of microservices architecture serving 10k+ users',
        'Implemented real-time features using WebSockets and Redis',
        'Mentored 3 junior developers and conducted code reviews',
        'Reduced application load time by 40% through optimization',
      ],
      technologies: ['Node.js', 'React', 'Redis', 'PostgreSQL'],
      achievements: ['Optimized performance by 40%', 'Improved developer onboarding'],
      responsibilities: ['Architecture design', 'Feature development', 'Code reviews'],
    },
  ] as Experience[],

  certifications: [
    {
      title: 'Code Fury 8.0 - NL Hackathon',
      issuer: 'University Visvesvaraya College of Engineering ( UVCE )',
      date: 'Aug 2025',
      image: '/certificate/codefury.webp',
      location: 'Online ',
      category: 'competition',
      description: [
        'Thrilled to share that I participated in CodeFury 8.0! 🎉',
        'It was an amazing opportunity to explore my skills,',
        'collaborate, and learn in the field of technology.',
      ],
      skills: ['CyberSecurity', 'GenAI', 'Flack', 'Git'],
    },

    {
      title: "Hackfest '25 - Hackathon",
      issuer: 'Finite Loop Club - NMAMIT Nitte',
      date: 'Apr 2025',
      image: '/certificate/hackfest.webp',
      location: 'Offline',
      category: 'competition',
      description: [
        'Validated knowledge of AWS services and architecture best practices.',
        'Designed and implemented scalable cloud solutions.',
      ],
      skills: ['AWS', 'Cloud Architecture', 'Networking'],
    },

    {
      title: 'PROJECT OMEGA 2025 - Hackathon',
      issuer: 'YENEPOYA INSTITUTE OF TECHNOLOGY MANGALORE',
      date: 'Apr 2025',
      image: '/certificate/omega1.webp',
      location: 'Offline',
      category: 'competition',
      description: [''],
      skills: [''],
    },

    {
      title: 'Systems and Usable Security - Course',
      issuer: 'NPTEL ',
      date: 'Apr 2025',
      image: '/certificate/nptel1.webp',
      location: 'Online',
      category: 'other',
      description: [
        'Happy to share that I have successfully completed the NPTEL course on Systems and Usable Security (Jan–Feb 2025).',
        'Grateful for the learning experience and excited to keep growing in the field of security.',
      ],
      skills: ['System Security', 'CyberSecurity', 'Networking'],
    },

    {
      title: 'Microsoft Learn Workshop - Workshop',
      issuer: 'NMAM Institute of Technology Nitte',
      date: 'Mar 2025',
      image: '/certificate/javascript.webp',
      location: 'Offline',
      category: 'other',
      description: [
        'Introduction to JavaScript DOM Basics (Hands-On), hosted by S Shyam Kumar. 💻✨',
        'It was a great experience to enhance my JavaScript skills and deepen my understanding of the DOM.',
      ],
      skills: ['JavaScript', 'Logic & Working', 'WebDevelopment'],
    },

    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Networking Professional',
      issuer: 'Oracle',
      date: 'Nov 2025',
      image: '/certificate/oracle_networking.webp',
      location: 'Online',
      category: 'other',
      description: [
        'Successfully completed the Oracle Cloud Infrastructure 2025 Certified Networking Professional certification! 🌐💼',
        'This certification validates my expertise in designing and deploying OCI Virtual Cloud Networks, planning and designing OCI networking solutions and app services, and designing for hybrid networking architectures. Excited to apply these skills in real-world cloud environments!',
      ],
      skills: [
        'Design And Deploy OCI Virtual Cloud Networks',
        'Plan and Design OCI Networking Solutions and App Services',
        'Design for Hybrid Networking Architectures',
      ],
    },

    {
      title: 'Debug Your Soul 2.0',
      issuer: 'CSI, Student Branch NMAMIT Nitte',
      date: 'Aug 2024',
      image: '/certificate/debugus.webp',
      location: 'Offline',
      category: 'competition',
      description: [''],
      skills: ['Logic', 'Problem Solving'],
    },
    {
      title: 'Innovation 2025: Microsoft Azure Learning Challenge',
      issuer: 'Microsoft',
      date: 'Aug 2025',
      image: '/certificate/azure.webp',
      location: 'Online',
      category: 'other',
      description: [
        'Completed Microsoft Azure Learning Challenge.',
        'Gained hands-on exposure to cloud services and deployment models.',
        'Strengthened understanding of Azure fundamentals.',
      ],
      skills: ['Azure', 'Cloud Computing', 'Deployment'],
    },
    {
      title: 'Innovation 2025: Applied AI Learning Challenge',
      issuer: 'Microsoft',
      date: 'Aug 2025',
      image: '/certificate/appliedai.webp',
      location: 'Online',
      category: 'other',
      description: [
        'Completed Applied AI Learning Challenge.',
        'Explored AI concepts and real-world applications.',
        'Built foundational understanding of intelligent systems.',
      ],
      skills: ['AI', 'Machine Learning', 'AI Applications'],
    },
    {
      title: 'Innovation 2025: Microsoft AI Learning Challenge',
      issuer: 'Microsoft',
      date: 'Aug 2025',
      image: '/certificate/msai.webp',
      location: 'Online',
      category: 'other',
      description: [
        'Completed Microsoft AI Learning Challenge.',
        'Strengthened AI fundamentals and tools.',
        'Explored practical AI use cases.',
      ],
      skills: ['AI', 'ML', 'AI Tools'],
    },
    {
      title: 'Hashgraph Developer Course',
      issuer: 'The Hashgraph Association',
      date: 'Oct 2025',
      image: '/certificate/hashgraph.webp',
      location: 'Online',
      category: 'other',
      description: [
        'Completed Hashgraph Developer Course.',
        'Learned distributed ledger and Hedera Hashgraph concepts.',
        'Explored decentralized application development.',
      ],
      skills: ['Blockchain', 'Distributed Systems', 'Hedera'],
    },
    {
      title: 'Udbhava 2025 - National Level Tech Fest',
      issuer: 'Nitte Institute of Professional Education',
      date: 'Oct 2025',
      image: '/certificate/udbhav.webp',
      location: 'Offline',
      category: 'competition',
      description: [
        'Participated in Udbhava 2025 National Level Tech Fest.',
        'Engaged in multiple technical events and challenges.',
        'Enhanced innovation and collaboration skills.',
      ],
      skills: ['Innovation', 'Teamwork', 'Technical Events'],
    },
    {
      title: 'Protothon 2026',
      issuer: 'Sahyadri College / Technical Career Education',
      date: '2026',
      image: '/certificate/prothon.webp',
      location: 'Offline',
      category: 'competition',
      description: [
        'Participated in Protothon 2026.',
        'Showcased technical innovation and creativity.',
        'Worked on solving real-world engineering problems.',
      ],
      skills: ['Innovation', 'Engineering', 'Problem Solving'],
    },
    {
      title: 'Hackfest CTF 26',
      issuer: 'NMAM Institute of Technology (NITTE)',
      date: '2026',
      image: '/certificate/hackfest_ctf.webp',
      location: 'Offline',
      category: 'competition',
      description: [
        'Participated in Hackfest 26 hackathon.',
        'Collaborated in a fast-paced development environment.',
        'Improved rapid prototyping and teamwork skills.',
      ],
      skills: ['Hackathon', 'Teamwork', 'Rapid Prototyping'],
    },
  ] as Certifications[],
};
