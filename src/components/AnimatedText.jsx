import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function SplitWords({
  text,
  className = '',
  wordClassName = '',
  mutedFromIndex = Infinity,
  mutedClassName = 'text-muted/70',
  delay = 0,
  stagger = 0.04,
  immediate = false,
  ready = true,
  justify = 'center',
  once = true,
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: immediate ? true : once, amount: 'some' });
  const shouldAnimate = immediate ? ready : inView;
  const words = text.split(' ');
  const justifyClass = justify === 'start' ? 'justify-start' : 'justify-center';

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap ${justifyClass} gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => {
        const isMuted = idx >= mutedFromIndex;
        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ y: 16, opacity: 0.15 }}
            animate={
              shouldAnimate
                ? { y: 0, opacity: 1 }
                : { y: 16, opacity: 0.15 }
            }
            transition={{
              duration: 0.45,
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

export function ScrollStaggerText({
  text,
  className = '',
  wordClassName = '',
  mutedFromIndex = Infinity,
  mutedClassName = 'text-muted/70',
  justify = 'center',
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 'some' });
  const words = text.split(' ');
  const justifyClass = justify === 'start' ? 'justify-start' : 'justify-center';
  const stepDelay = Math.min(0.022, 0.36 / Math.max(words.length, 1));

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap ${justifyClass} gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => {
        const isMuted = idx >= mutedFromIndex;
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              transitionDelay: inView ? `${idx * stepDelay}s` : '0s',
              opacity: inView ? 1 : 0.2,
              transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 8px, 0)',
            }}
            className={`inline-block transition-[opacity,transform] duration-500 ease-editorial ${wordClassName} ${isMuted ? mutedClassName : ''
              }`}
          >
            {word}
          </span>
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
  once = true,
}) {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: immediate ? true : once, amount: 'some' });
  const shouldAnimate = immediate ? ready : inView;

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{ y: 18, opacity: 0 }}
        animate={shouldAnimate ? { y: 0, opacity: 1 } : { y: 18, opacity: 0 }}
        transition={{
          duration: 0.5,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
