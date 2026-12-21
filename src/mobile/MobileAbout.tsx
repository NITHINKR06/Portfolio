import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import './mobile.css';

const HEADLINE_LINES = ["I'M YOUR", 'ENGINEER TO', 'GET SH*T DONE'];

function Highlight({ children }: { children: string }) {
  return (
    <span className="font-semibold text-[#141414] bg-[#D93829]/[0.1] px-1.5 py-[1px] rounded-[4px] whitespace-nowrap">
      {children}
    </span>
  );
}

function scrollToContact() {
  window.dispatchEvent(
    new CustomEvent('lenis-scroll-to', {
      detail: { target: '#contact' },
    }),
  );
  const el = document.getElementById('contact');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function MobileAbout() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full bg-[#ECE8DF] text-[#141414] py-16 px-6"
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      <div className="mx-auto max-w-[520px]">
        <h2
          className="font-black uppercase text-[#D93829]"
          style={{
            fontFamily: "'Big Shoulders Display', Impact, sans-serif",
            fontSize: 'clamp(50px, 15.2vw, 66px)',
            lineHeight: 0.88,
            letterSpacing: '-0.02em',
          }}
        >
          {HEADLINE_LINES.map((line, idx) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={
                  prefersReducedMotion || inView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }
                }
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
                {idx === HEADLINE_LINES.length - 1 && (
                  <span className="text-[#141414]">.</span>
                )}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={prefersReducedMotion || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-[16px] leading-[1.75] text-[#3A3732]"
        >
          I build full-stack web applications and backend systems using{' '}
          <Highlight>Next.js</Highlight>, <Highlight>FastAPI</Highlight>, <Highlight>Go</Highlight>,
          and <Highlight>PostgreSQL</Highlight>. From scalable marketplaces with{' '}
          <Highlight>Redis</Highlight> caching, <Highlight>Docker</Highlight>, and{' '}
          <Highlight>Terraform</Highlight> automation to real-time{' '}
          <Highlight>WebSocket</Highlight> tools and security-focused platforms, I enjoy designing
          reliable systems from the database up to the UI and fixing flaws before they ship.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={prefersReducedMotion || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7"
        >
          <button
            type="button"
            onClick={scrollToContact}
            className="mobile-about-cta group inline-flex items-center gap-2 py-2 text-[13px] font-medium uppercase tracking-[0.14em] text-[#D93829] active:opacity-75 transition-opacity"
            style={{
              minHeight: '44px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <span>[ PUT ME TO WORK ]</span>
            <ArrowDown
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
