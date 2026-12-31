import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { downloadResumePdf } from '../utils/generateResumePdf';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'process', label: 'Process' },
  { id: 'projects', label: 'Selected Works' },
  { id: 'about', label: 'Who I Am' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (menuOpen) {
      const scrollY = window.scrollY;
      body.dataset.scrollLockY = String(scrollY);
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
    } else if (body.dataset.scrollLockY !== undefined) {
      const savedY = Number(body.dataset.scrollLockY || '0');
      delete body.dataset.scrollLockY;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      window.scrollTo(0, savedY);
      requestAnimationFrame(() => {
        html.style.scrollBehavior = prevBehavior;
      });
    }

    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
    };
  }, [menuOpen]);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  return (
    <>
      {/* Strictly clean 2-element top bar matching Inspo: Italic Wordmark Left + Circular Menu Icon Right */}
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-canvas/80 backdrop-blur-md' : 'bg-transparent'
          }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="font-serif text-[1.45rem] italic tracking-tight text-ink transition-opacity hover:opacity-75 sm:text-[1.65rem]"
          >
            {PROFILE.wordmark}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 bg-surface/85 text-ink shadow-sm backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-ink/30"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="editorial-menu"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0%)',
              transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
            }}
            className="no-print fixed inset-0 z-40 flex h-[100dvh] touch-none flex-col justify-between overflow-hidden overscroll-none bg-canvas px-6 pb-8 pt-20 text-ink sm:px-12 sm:pb-10 sm:pt-24"
          >
            <div className="lime-aura-soft pointer-events-none absolute inset-0" aria-hidden="true" />

            <div className="relative z-10 mx-auto w-full max-w-4xl">
              <span className="mb-3 block font-serif text-base italic text-muted sm:mb-4 sm:text-lg">Navigation</span>
              <div className="divide-y divide-ink/10 border-y border-ink/10">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { delay: 0.06 + idx * 0.04, duration: 0.35 },
                    }}
                    className="group flex items-center justify-between py-3 text-xl font-medium tracking-tight transition-colors hover:text-muted sm:py-5 sm:text-4xl"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                      <span>{link.label}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface px-4 py-2 text-xs font-medium text-ink shadow-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6BC20A]" />
                </span>
                <span>{PROFILE.availability}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => downloadResumePdf()}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink/35"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume PDF</span>
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-xs font-semibold text-surface transition-colors hover:bg-ink"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
