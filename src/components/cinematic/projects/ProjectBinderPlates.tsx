import { ShieldAlert, Activity, Lock, GitBranch, Briefcase, MapPin, UploadCloud } from 'lucide-react';

interface ScreenshotPlateConfig {
  src: string;
  alt: string;
  badge: string;
  icon: typeof ShieldAlert;
}

const SCREENSHOT_PLATES: Record<string, ScreenshotPlateConfig> = {
  employment: {
    src: '/projects/Employment/preview.webp',
    alt: 'ProMarket Scalable Local Services Marketplace preview',
    badge: 'PROMARKET // 3X FASTAPI + PATRONI HA',
    icon: Briefcase,
  },
  trafficsense: {
    src: '/projects/TrafficSense/preview.webp',
    alt: 'TrafficSense Civic Traffic Intelligence Platform preview',
    badge: 'TRAFFICSENSE // POSTGIS + OSRM ROUTING',
    icon: MapPin,
  },
  droplink: {
    src: '/projects/droplink/preview.webp',
    alt: 'DropLink instant PC and mobile file transfer preview',
    badge: 'DROPLINK // FASTAPI WEBSOCKETS',
    icon: UploadCloud,
  },
  walrus: {
    src: '/projects/cyberawareness/preview.webp',
    alt: 'WALRUS Cybersecurity & Digital Safety Platform preview',
    badge: 'WALRUS // AI SCAM CHECKER + 3 LANGS',
    icon: ShieldAlert,
  },
  codesentinel: {
    src: '/projects/codesentinel/preview.webp',
    alt: 'CodeSentinel Full-Stack Security Analysis Dashboard preview',
    badge: 'CODESENTINEL // AST + POC ENGINE',
    icon: ShieldAlert,
  },
  gitpulse: {
    src: '/projects/gitpulse/preview.webp',
    alt: 'GitPulse GitHub Developer Profile API preview',
    badge: 'GITPULSE // SPRING BOOT + REDIS',
    icon: GitBranch,
  },
  driftguard: {
    src: '/projects/DriftGuard/preview.webp',
    alt: 'DriftGuard ML Network Intrusion Detection System preview',
    badge: 'DRIFTGUARD // 2,380 FLOWS/SEC',
    icon: Activity,
  },
  'chc-secure': {
    src: '/projects/chc-secure-file-system/preview.webp',
    alt: 'CHC Secure File Management System preview',
    badge: 'CHC SECURE // HMAC-SHA256 VAULT',
    icon: Lock,
  },
};

export function BinderProjectPlate({ id }: { id: string }) {
  const plate = SCREENSHOT_PLATES[id] ?? SCREENSHOT_PLATES.codesentinel;
  const Icon = plate.icon;

  return (
    <div className="relative w-full h-full bg-[#ECE7DC] overflow-hidden">
      <img
        src={plate.src}
        alt={plate.alt}
        className="w-full h-full object-cover object-top"
      />
      <div className="rbk-plate-badge">
        <Icon className="rbk-plate-icon" />
        <span>{plate.badge}</span>
      </div>
    </div>
  );
}

export default BinderProjectPlate;
