import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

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

function ScrollStaggerWord({
  word,
  progress,
  rangeStart,
  rangeEnd,
  className,
  minOpacity = 0.18,
}) {
  const opacity = useTransform(progress, [rangeStart, rangeEnd], [minOpacity, 1]);
  const y = useTransform(progress, [rangeStart, rangeEnd], [10, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block will-change-transform ${className}`}
    >
      {word}
    </motion.span>
  );
}

export function ScrollStaggerText({
  text,
  className = '',
  wordClassName = '',
  mutedFromIndex = Infinity,
  mutedClassName = 'text-muted/70',
  justify = 'center',
  offset = ['start 0.92', 'center 0.58'],
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });
  const words = text.split(' ');
  const justifyClass = justify === 'start' ? 'justify-start' : 'justify-center';

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap ${justifyClass} gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => {
        const start = (idx / words.length) * 0.68;
        const end = Math.min(1, start + 0.32);
        const isMuted = idx >= mutedFromIndex;
        return (
          <ScrollStaggerWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            rangeStart={start}
            rangeEnd={end}
            className={`${wordClassName} ${isMuted ? mutedClassName : ''}`}
          />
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
