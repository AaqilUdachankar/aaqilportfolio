import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { useReducedMotionPref } from '../hooks/useScrollAnimation';

export default function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotionPref();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 280);

    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas px-6 text-ink"
          aria-hidden="true"
        >
          <div className="lime-aura-soft pointer-events-none absolute inset-0" />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-center"
          >
            <span className="font-serif text-4xl italic tracking-tight text-ink sm:text-5xl">
              {PROFILE.wordmark}
            </span>
            <div className="mx-auto mt-4 h-[2px] w-36 overflow-hidden rounded-full bg-ink/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-lime"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
