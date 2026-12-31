import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Cpu, Layers, Palette, Search, Zap } from 'lucide-react';
import { RevealLine, ScrollStaggerText } from './AnimatedText';

const LEFT_PILLS = [
  {
    label: 'UI/UX Design',
    icon: Palette,
    color: 'bg-[#FF6B3D]',
    baseRotate: 12,
    splashX: -1,
    splashY: -1,
    arcOffsetClass: 'lg:translate-x-5',
    delay: 0.04,
  },
  {
    label: 'Frontend Dev',
    icon: Code2,
    color: 'bg-[#3A9BFF]',
    baseRotate: -4,
    splashX: -1,
    splashY: 0,
    arcOffsetClass: 'lg:-translate-x-6',
    delay: 0.12,
  },
  {
    label: 'User Research',
    icon: Search,
    color: 'bg-[#262925]',
    baseRotate: -13,
    splashX: -1,
    splashY: 1,
    arcOffsetClass: 'lg:translate-x-4',
    delay: 0.2,
  },
];

const RIGHT_PILLS = [
  {
    label: 'Design Systems',
    icon: Layers,
    color: 'bg-[#F3B72B]',
    baseRotate: -12,
    splashX: 1,
    splashY: -1,
    arcOffsetClass: 'lg:-translate-x-5',
    delay: 0.08,
  },
  {
    label: 'Gen AI & Full-Stack',
    icon: Cpu,
    color: 'bg-[#FF4F8B]',
    baseRotate: 4,
    splashX: 1,
    splashY: 0,
    arcOffsetClass: 'lg:translate-x-6',
    delay: 0.16,
  },
  {
    label: 'GSAP Motion',
    icon: Zap,
    color: 'bg-[#7BE314]',
    baseRotate: 13,
    splashX: 1,
    splashY: 1,
    arcOffsetClass: 'lg:-translate-x-4',
    delay: 0.24,
  },
];

function SplashPill({ pill, index, progress, isActive, onToggle, isLgUp }) {
  const Icon = pill.icon;
  const mobileSpreadX = index === 0 ? -12 : index === 1 ? 12 : 0;

  // Radial inside-to-outside splash motion + 3D perspective flare tied to scroll on ALL viewports
  const x = useTransform(
    progress,
    [0, 0.5, 1],
    isLgUp ? [-pill.splashX * 28, 0, pill.splashX * 16] : [-mobileSpreadX * 0.8, 0, mobileSpreadX]
  );
  const y = useTransform(
    progress,
    [0, 0.5, 1],
    isLgUp ? [-pill.splashY * 20, 0, pill.splashY * 14] : [pill.splashY * -12, 0, pill.splashY * 10]
  );
  const rotateY = useTransform(
    progress,
    [0, 0.5, 1],
    isLgUp ? [-pill.splashX * 18, -pill.splashX * 6, pill.splashX * 5] : [-12, 0, 12]
  );
  const scale = useTransform(progress, [0, 0.45, 1], [0.85, 1, 1.03]);
  const targetRotate = isLgUp ? pill.baseRotate : pill.baseRotate * 0.45;

  return (
    <div className={pill.arcOffsetClass} style={{ perspective: 900 }}>
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.6,
          x: isLgUp ? -pill.splashX * 72 : 0,
          y: isLgUp ? -pill.splashY * 32 : pill.splashY * -18,
          rotate: targetRotate * 0.4,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          rotate: targetRotate,
        }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          type: 'spring',
          stiffness: 220,
          damping: 20,
          delay: pill.delay,
        }}
      >
        <motion.button
          type="button"
          onClick={onToggle}
          style={{ x, y, rotateY, scale }}
          whileHover={{ scale: 1.08, rotate: 0 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium shadow-soft transition-colors sm:gap-2.5 sm:px-3.5 sm:py-2 sm:text-xs ${isActive
              ? 'border-[#68C70A] bg-lime/25 text-ink'
              : 'border-ink/8 bg-surface text-ink'
            }`}
        >
          <span
            className={`flex h-4 w-4 items-center justify-center rounded-full text-white sm:h-5 sm:w-5 ${pill.color}`}
            aria-hidden="true"
          >
            <Icon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          </span>
          <span>{pill.label}</span>
        </motion.button>
      </motion.div>
    </div>
  );
}

export default function StatementSection() {
  const sectionRef = useRef(null);
  const [selectedPill, setSelectedPill] = useState(null);
  const [isLgUp, setIsLgUp] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsLgUp(e.matches);
    setIsLgUp(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-canvas py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:gap-8">
            {LEFT_PILLS.map((pill, idx) => (
              <SplashPill
                key={pill.label}
                pill={pill}
                index={idx}
                progress={scrollYProgress}
                isLgUp={isLgUp}
                isActive={selectedPill === pill.label}
                onToggle={() =>
                  setSelectedPill(selectedPill === pill.label ? null : pill.label)
                }
              />
            ))}
          </div>

          <div className="text-center lg:col-span-6">
            <RevealLine>
              <span className="font-serif text-xl italic text-ink/80 sm:text-2xl">Hello!</span>
            </RevealLine>
            <h2 className="mt-3 text-[clamp(1.5rem,3.3vw,2.65rem)] font-medium leading-[1.24] tracking-editorial text-ink sm:mt-4">
              <ScrollStaggerText
                text="focus is on blending clear UI/UX, thoughtful full-stack code, and Gen AI workflows to craft experiences that solve real problems"
                mutedFromIndex={9}
                mutedClassName="text-muted/70"
                justify="center"
                offset={['start 0.96', 'start 0.64']}
              />
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:gap-8">
            {RIGHT_PILLS.map((pill, idx) => (
              <SplashPill
                key={pill.label}
                pill={pill}
                index={idx}
                progress={scrollYProgress}
                isLgUp={isLgUp}
                isActive={selectedPill === pill.label}
                onToggle={() =>
                  setSelectedPill(selectedPill === pill.label ? null : pill.label)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
