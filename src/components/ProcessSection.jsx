import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, Cpu } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { RevealLine, ScrollStaggerText, SplitWords } from './AnimatedText';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    description:
      'Understanding user goals, product flows, and technical constraints through research and clear wireframing.',
    rotateDeg: -4,
    offsetClass: 'md:mt-10 md:z-10 lg:mt-12 lg:-mr-4',
  },
  {
    num: '02',
    title: 'Design',
    description:
      'Transforming insights into clean Figma systems, responsive React interfaces, and purposeful motion.',
    rotateDeg: -1,
    offsetClass: 'md:mt-0 md:z-20',
  },
  {
    num: '03',
    title: 'Deliver',
    description:
      'Integrating full-stack APIs and Gen AI workflows, refining accessibility, and shipping polished web products.',
    rotateDeg: 4,
    offsetClass: 'md:mt-12 md:z-10 lg:mt-14 lg:-ml-4',
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState('02');
  const [highlightedExp, setHighlightedExp] = useState('hackvyuha');
  const [isMdUp, setIsMdUp] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [isLgUp, setIsLgUp] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mqMd = window.matchMedia('(min-width: 768px)');
    const mqLg = window.matchMedia('(min-width: 1024px)');
    const sync = () => {
      setIsMdUp(mqMd.matches);
      setIsLgUp(mqLg.matches);
    };
    sync();
    mqMd.addEventListener('change', sync);
    mqLg.addEventListener('change', sync);
    return () => {
      mqMd.removeEventListener('change', sync);
      mqLg.removeEventListener('change', sync);
    };
  }, []);

  const intern = EXPERIENCE_ITEMS[0];
  const hackathon = EXPERIENCE_ITEMS[1];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const cardsY = useTransform(scrollYProgress, [0, 1], isMdUp ? [28, -28] : [14, -14]);
  const card0OffsetY = useTransform(scrollYProgress, [0, 1], [20, -18]);
  const card0Rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-6, -3.5, -1]);
  const card1OffsetY = useTransform(scrollYProgress, [0, 1], [14, -12]);
  const card1Scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1.02, 0.98]);
  const card2OffsetY = useTransform(scrollYProgress, [0, 1], [-14, 22]);
  const card2Rotate = useTransform(scrollYProgress, [0, 0.5, 1], [6, 3.5, 1]);
  const mobCardLeftX = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 8]);
  const mobCardRightX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -8]);
  const mobCardRotateA = useTransform(scrollYProgress, [0, 0.5, 1], [-3, -1.5, 0.5]);
  const mobCardRotateB = useTransform(scrollYProgress, [0, 0.5, 1], [3, 1.5, -0.5]);
  const expLeftY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const expRightY = useTransform(scrollYProgress, [0, 1], [26, -12]);
  const expMobLeftX = useTransform(scrollYProgress, [0, 0.5, 1], [-12, 0, 6]);
  const expMobRightX = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -6]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-canvas py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="lime-aura-soft pointer-events-none absolute inset-x-0 top-16 mx-auto h-[460px] max-w-[1200px]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="text-center">
          <RevealLine>
            <span className="font-serif text-base italic text-muted sm:text-lg">
              / My Process
            </span>
          </RevealLine>
          <h2 className="mt-2 text-3xl font-medium tracking-editorial text-ink sm:text-5xl">
            <SplitWords text="Here's how it works" stagger={0.055} />
          </h2>
        </div>

        {/* Crossed, Staggered, Interlocking 3-Card Layout on Desktop/Tablet, Connected Animated Cards on Mobile */}
        <motion.div
          style={{ y: cardsY }}
          className="relative mx-auto mt-14 grid max-w-[980px] grid-cols-1 items-start gap-6 md:grid-cols-3 md:gap-4 lg:gap-0"
        >
          {/* Hand-drawn Lime Loop Connectors floating above the crossed cards on Tablet & Desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 980 280"
            className="pointer-events-none absolute inset-0 z-30 hidden h-full w-full md:block"
            fill="none"
          >
            {/* Arc from top-right of Card 01 to empty corner left of 02 */}
            <motion.path
              d="M282 92 C308 42, 336 26, 372 46"
              stroke="#9AE824"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.0, delay: 0.2, ease: 'easeOut' }}
            />
            <circle cx="282" cy="92" r="4.5" fill="#9AE824" />
            <circle cx="372" cy="46" r="3.5" fill="#9AE824" />

            {/* Curly loop connector from Card 02 margin to open space above Deliver */}
            <motion.path
              d="M604 166 C632 186, 656 136, 632 124 C612 114, 626 164, 668 158"
              stroke="#9AE824"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.2, delay: 0.38, ease: 'easeOut' }}
            />
            <circle cx="604" cy="166" r="4.5" fill="#9AE824" />
            <circle cx="668" cy="158" r="3.5" fill="#9AE824" />
          </svg>

          {PROCESS_STEPS.map((step, idx) => {
            const isSelected = activeStep === step.num;
            const parallaxStyle = isLgUp
              ? idx === 0
                ? { y: card0OffsetY, rotate: card0Rotate }
                : idx === 1
                  ? { y: card1OffsetY, scale: card1Scale }
                  : { y: card2OffsetY, rotate: card2Rotate }
              : isMdUp
                ? undefined
                : idx === 0
                  ? { x: mobCardLeftX, rotate: mobCardRotateA }
                  : idx === 1
                    ? { x: mobCardRightX, scale: card1Scale }
                    : { x: mobCardLeftX, rotate: mobCardRotateB };
            const targetRotate = isMdUp ? step.rotateDeg : idx === 0 ? -1.5 : idx === 2 ? 1.5 : 0;
            const mobileLayerClass = idx === 0 ? 'z-30' : idx === 1 ? 'z-20' : 'z-10';
            return (
              <div key={step.num} className={`relative ${mobileLayerClass} ${step.offsetClass}`}>
                <motion.div style={parallaxStyle}>
                  <motion.article
                    onClick={() => setActiveStep(step.num)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveStep(step.num);
                      }
                    }}
                    initial={{ opacity: 0, y: 28, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: targetRotate }}
                    viewport={{ once: true, amount: 'some' }}
                    whileHover={{ y: -8, scale: 1.02, rotate: 0, zIndex: 40 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`process-card relative flex min-h-[220px] cursor-pointer flex-col justify-between rounded-[22px] border bg-[#F6F7F4] p-6 shadow-[0_20px_48px_-16px_rgba(22,24,21,0.13)] transition-colors sm:min-h-[250px] md:p-5 lg:min-h-[280px] lg:p-7 ${isSelected ? 'border-[#8CE319]' : 'border-white'
                      }`}
                  >
                    <div className="flex items-center justify-between">
                      <RevealLine delay={0.08 + idx * 0.08}>
                        <span className="text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                          {step.num}
                        </span>
                      </RevealLine>
                    </div>

                    <div className="mt-14">
                      <h3 className="text-xl font-medium tracking-tight text-ink sm:text-2xl">
                        <RevealLine delay={0.12 + idx * 0.08}>{step.title}</RevealLine>
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                        <ScrollStaggerText
                          text={step.description}
                          justify="start"
                          offset={['start 0.96', 'start 0.68']}
                        />
                      </p>
                    </div>
                  </motion.article>
                </motion.div>

                {/* Mobile-only animated hand-drawn lime loop connector bridging both card borders cleanly */}
                {idx < PROCESS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-11 z-40 md:hidden ${idx === 0 ? 'right-6' : 'left-6'
                      }`}
                  >
                    <svg viewBox="0 0 112 68" className="h-[68px] w-[112px] overflow-visible" fill="none">
                      {idx === 0 ? (
                        <>
                          <motion.path
                            d="M28 12 C78 10, 92 38, 48 56"
                            stroke="#9AE824"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
                          />
                          <circle cx="28" cy="12" r="4.5" fill="#9AE824" />
                          <circle cx="48" cy="56" r="3.8" fill="#9AE824" />
                        </>
                      ) : (
                        <>
                          <motion.path
                            d="M74 12 C30 14, 18 42, 46 36 C64 32, 42 18, 30 40 C22 52, 44 58, 60 56"
                            stroke="#9AE824"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 1 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 1.0, delay: 0.15, ease: 'easeOut' }}
                          />
                          <circle cx="74" cy="12" r="4.5" fill="#9AE824" />
                          <circle cx="60" cy="56" r="3.8" fill="#9AE824" />
                        </>
                      )}
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Two Highlighted Experience & Achievement Cards */}
        <div
          id="experience"
          className="mt-24 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7"
        >
          {/* Card 1: UI/UX & Frontend Intern */}
          <motion.article
            onClick={() => setHighlightedExp('intern')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setHighlightedExp('intern');
              }
            }}
            style={isMdUp ? { y: expLeftY } : { x: expMobLeftX, scale: card1Scale }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            whileHover={{ y: -6, scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative cursor-pointer overflow-hidden rounded-[24px] border p-7 shadow-card transition-all duration-300 sm:p-8 ${highlightedExp === 'intern'
              ? 'border-[#8CE319] bg-gradient-to-br from-surface via-surface to-lime/15'
              : 'border-ink/10 bg-surface hover:border-[#8CE319]/60'
              }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_8%,rgba(140,227,25,0.16),transparent_48%)]"
            />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-canvas px-3 py-1 text-[11px] font-semibold text-ink">
                <Briefcase className="h-3.5 w-3.5 text-[#5EA80A]" />
                <span>Experience · {intern.duration}</span>
              </span>
              <span className="font-serif text-4xl leading-none text-ink/20" aria-hidden="true">
                &ldquo;
              </span>
            </div>

            <p className="relative z-10 mt-5 text-base font-medium leading-relaxed text-ink sm:text-[17px]">
              <ScrollStaggerText
                text={intern.description}
                justify="start"
                offset={['start 0.96', 'start 0.70']}
              />
            </p>

            <div className="relative z-10 mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-ink/8 pt-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian text-surface shadow-sm">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink">{intern.role}</div>
                  <div className="text-xs text-muted">
                    {intern.organization} · {intern.duration}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {intern.highlights.slice(0, 2).map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-ink/10 bg-canvas px-3 py-1 text-[11px] font-medium text-ink/85"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Card 2: Hackvyuha — 3rd Prize */}
          <motion.article
            onClick={() => setHighlightedExp('hackvyuha')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setHighlightedExp('hackvyuha');
              }
            }}
            style={isMdUp ? { y: expRightY } : { x: expMobRightX, scale: card1Scale }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            whileHover={{ y: -6, scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative cursor-pointer overflow-hidden rounded-[24px] border p-7 shadow-card transition-all duration-300 sm:p-8 ${highlightedExp === 'hackvyuha'
              ? 'border-[#8CE319] bg-gradient-to-br from-surface via-surface to-lime/20'
              : 'border-ink/10 bg-surface hover:border-[#8CE319]/60'
              }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_8%,rgba(140,227,25,0.2),transparent_48%)]"
            />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-obsidian px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-surface shadow-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
                </span>
                <span>3rd Prize · Hackathon</span>
              </span>
              <span className="font-serif text-4xl leading-none text-ink/20" aria-hidden="true">
                &ldquo;
              </span>
            </div>

            <p className="relative z-10 mt-5 text-base font-medium leading-relaxed text-ink sm:text-[17px]">
              <ScrollStaggerText
                text={hackathon.description}
                justify="start"
                offset={['start 0.96', 'start 0.70']}
              />
            </p>

            <div className="relative z-10 mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-ink/8 pt-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lime text-ink shadow-sm">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink">{hackathon.organization}</div>
                  <div className="text-xs text-muted">{hackathon.role}</div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8CE319]/50 bg-lime/25 px-3 py-1 text-[11px] font-semibold text-ink">
                <Cpu className="h-3 w-3 text-[#4EA005]" />
                <span>MediaPipe &amp; TensorFlow</span>
              </span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
