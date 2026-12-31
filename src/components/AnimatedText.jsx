import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function SplitWords({
  text,
  className = '',
  wordClassName = '',
  mutedFromIndex = Infinity,
  mutedClassName = 'text-muted/70',
  delay = 0,
  stagger = 0.045,
  immediate = false,
  ready = true,
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 'some' });
  const shouldAnimate = immediate ? ready : inView;
  const words = text.split(' ');

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap justify-center gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => {
        const isMuted = idx >= mutedFromIndex;
        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ y: 20, opacity: 0.12 }}
            animate={
              shouldAnimate
                ? { y: 0, opacity: 1 }
                : { y: 20, opacity: 0.12 }
            }
            transition={{
              duration: 0.55,
              delay: delay + idx * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`inline-block ${wordClassName} ${isMuted ? mutedClassName : ''}`}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}

export function RevealLine({
  children,
  className = '',
  delay = 0,
  immediate = false,
  ready = true,
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 'some' });
  const shouldAnimate = immediate ? ready : inView;

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={shouldAnimate ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
        transition={{
          duration: 0.65,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
