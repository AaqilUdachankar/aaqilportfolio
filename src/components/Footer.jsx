import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const footerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [68, 0]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.75], [0.16, 1]);

  const scrollTo = (id) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="overflow-hidden bg-canvas pt-6 text-ink">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.id);
              }}
              className="text-xs font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        <span className="text-xs text-muted">
          &copy; {year} {PROFILE.fullName}. All rights reserved.
        </span>
      </div>

      {/* Scroll-driven rising Footer Wordmark */}
      <div
        aria-hidden="true"
        className="mt-6 select-none overflow-hidden px-3 pb-3 text-center sm:mt-8 sm:pb-4"
      >
        <motion.div
          style={{ y: wordmarkY, scale: wordmarkScale, opacity: wordmarkOpacity }}
          className="whitespace-nowrap font-serif text-[clamp(2.85rem,12.8vw,11.8rem)] italic leading-[0.98] tracking-tight text-ink"
        >
          {PROFILE.fullName}
        </motion.div>
      </div>
    </footer>
  );
}
