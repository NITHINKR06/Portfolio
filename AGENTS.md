# Portfolio Workspace Guidelines

## Scope & Isolation
- Mobile UI lives under `src/mobile/` (`MobileAbout`, `MobileSkills`, `MobileProjects`, `MobileCertifications`), switched by `useIsMobile(768)` in `src/App.tsx`. When updating mobile UI only, do not modify desktop scenes (`src/components/cinematic/`).
- Never commit or push changes unless explicitly instructed by the user.

## Overlays, Modals & Scroll Locking
- `MenuStage` (`src/App.tsx`) applies `transform`/`clip-path`/`z-index`, creating a containing block around sections. Always render full-screen sheets, modals, and lightboxes into `document.body` via `createPortal` so they are never clipped or trapped underneath `NavMenu`.
- Lock scrolling on **both** `document.documentElement.style.overflow` and `document.body.style.overflow` when an overlay opens, and dispatch `window.dispatchEvent(new CustomEvent('lenis-scroll-lock', { detail: { locked } }))`.

## Build & Repo Hygiene
- Keep `pnpm-workspace.yaml` ignored in `.gitignore`; committing it causes Vercel `pnpm install` failures.
- Keep `src/data/portfolio.ts` image paths aligned with actual files in `public/` (e.g., `/certificate/udhbav.webp`).
