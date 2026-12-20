import { ShieldAlert, Activity, Lock, GitBranch, Briefcase, MapPin, UploadCloud } from 'lucide-react';

interface ScreenshotPlateConfig {
  src: string;
  alt: string;
  badge: string;
  icon: typeof ShieldAlert;
  backdrop: string;
  darkFrame?: boolean;
}

const SCREENSHOT_PLATES: Record<string, ScreenshotPlateConfig> = {
  employment: {
    src: '/projects/Employment/preview.webp',
    alt: 'ProMarket Scalable Local Services Marketplace preview',
    badge: 'PROMARKET // 3X FASTAPI + PATRONI HA',
    icon: Briefcase,
    backdrop: '#F7F8F7',
  },
  trafficsense: {
    src: '/projects/TrafficSense/preview.webp',
    alt: 'TrafficSense Civic Traffic Intelligence Platform preview',
    badge: 'TRAFFICSENSE // POSTGIS + OSRM ROUTING',
    icon: MapPin,
    backdrop: '#EFECE3',
  },
  droplink: {
    src: '/projects/droplink/preview.webp',
    alt: 'DropLink instant PC and mobile file transfer preview',
    badge: 'DROPLINK // FASTAPI WEBSOCKETS',
    icon: UploadCloud,
    backdrop: '#09090B',
    darkFrame: true,
  },
  walrus: {
    src: '/projects/cyberawareness/preview.webp',
    alt: 'WALRUS Cybersecurity & Digital Safety Platform preview',
    badge: 'WALRUS // AI SCAM CHECKER + 3 LANGS',
    icon: ShieldAlert,
    backdrop: '#F5F6FA',
  },
  codesentinel: {
    src: '/projects/codesentinel/preview.webp',
    alt: 'CodeSentinel Full-Stack Security Analysis Dashboard preview',
    badge: 'CODESENTINEL // AST + POC ENGINE',
    icon: ShieldAlert,
    backdrop: '#131312',
    darkFrame: true,
  },
  gitpulse: {
    src: '/projects/gitpulse/preview.webp',
    alt: 'GitPulse GitHub Developer Profile API preview',
    badge: 'GITPULSE // SPRING BOOT + REDIS',
    icon: GitBranch,
    backdrop: '#0F111A',
    darkFrame: true,
  },
  driftguard: {
    src: '/projects/DriftGuard/preview.webp',
    alt: 'DriftGuard ML Network Intrusion Detection System preview',
    badge: 'DRIFTGUARD // 2,380 FLOWS/SEC',
    icon: Activity,
    backdrop: '#F7F6F1',
  },
  'chc-secure': {
    src: '/projects/chc-secure-file-system/preview.webp',
    alt: 'CHC Secure File Management System preview',
    badge: 'CHC SECURE // HMAC-SHA256 VAULT',
    icon: Lock,
    backdrop: '#F8FAFC',
  },
};

export function BinderProjectPlate({ id }: { id: string }) {
  const plate = SCREENSHOT_PLATES[id] ?? SCREENSHOT_PLATES.codesentinel;
  const Icon = plate.icon;

  return (
    <div
      className="flex flex-col w-full overflow-hidden rounded-[calc(16*var(--k))] border border-[rgba(20,20,20,0.14)] shadow-[0_calc(10*var(--k))_calc(28*var(--k))_rgba(20,20,20,0.08)]"
      style={{ backgroundColor: plate.backdrop }}
    >
      {/* Slim editorial frame bar cleanly separated above the live screenshot */}
      <div
        className={`flex items-center justify-between px-[calc(18*var(--k))] py-[calc(11*var(--k))] border-b ${
          plate.darkFrame
            ? 'bg-[#191817] border-white/10 text-[#F4F1EA]'
            : 'bg-[#FAF8F3] border-[rgba(20,20,20,0.1)] text-[#141414]'
        }`}
      >
        <div className="flex items-center gap-[calc(8*var(--k))] min-w-0">
          <Icon className="w-[calc(18*var(--k))] h-[calc(18*var(--k))] text-[#D93829] shrink-0" />
          <span className="truncate font-mono text-[calc(15*var(--k))] font-semibold uppercase tracking-[0.1em]">
            {plate.badge}
          </span>
        </div>
        <div aria-hidden="true" className="flex items-center gap-[calc(6*var(--k))] shrink-0">
          <span className="w-[calc(9*var(--k))] h-[calc(9*var(--k))] rounded-full bg-[#D93829]/80" />
          <span
            className={`w-[calc(9*var(--k))] h-[calc(9*var(--k))] rounded-full ${
              plate.darkFrame ? 'bg-white/20' : 'bg-black/15'
            }`}
          />
          <span
            className={`w-[calc(9*var(--k))] h-[calc(9*var(--k))] rounded-full ${
              plate.darkFrame ? 'bg-white/20' : 'bg-black/15'
            }`}
          />
        </div>
      </div>

      {/* Uncropped 16:10 image stage matching captured screenshot aspect ratios */}
      <div
        className="relative w-full aspect-[16/10] overflow-hidden"
        style={{ backgroundColor: plate.backdrop }}
      >
        <img
          src={plate.src}
          alt={plate.alt}
          className="w-full h-full object-contain object-center block"
        />
      </div>
    </div>
  );
}

export default BinderProjectPlate;
