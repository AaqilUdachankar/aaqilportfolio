import { useRef, useState } from 'react';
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

function SplashPill({ pill, progress, isActive, onToggle }) {
  const Icon = pill.icon;

  // Radial inside-to-outside splash motion + 3D perspective flare tied to scroll
  const x = useTransform(progress, [0, 0.5, 1], [-pill.splashX * 28, 0, pill.splashX * 16]);
  const y = useTransform(progress, [0, 0.5, 1], [-pill.splashY * 20, 0, pill.splashY * 14]);
  const rotateY = useTransform(progress, [0, 0.5, 1], [-pill.splashX * 18, -pill.splashX * 6, pill.splashX * 5]);
  const scale = useTransform(progress, [0, 0.45, 1], [0.84, 1, 1.03]);

  return (
    <div className={pill.arcOffsetClass} style={{ perspective: 900 }}>
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.52,
          x: -pill.splashX * 84,
          y: -pill.splashY * 36,
          rotate: pill.baseRotate * 0.4,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          rotate: pill.baseRotate,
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
          whileHover={{ scale: 1.1, rotate: 0 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium shadow-soft transition-colors ${isActive
              ? 'border-[#68C70A] bg-lime/25 text-ink'
              : 'border-ink/8 bg-surface text-ink'
            }`}
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${pill.color}`}
            aria-hidden="true"
          >
            <Icon className="h-3 w-3" />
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-wrap justify-center gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:gap-8">
            {LEFT_PILLS.map((pill) => (
              <SplashPill
                key={pill.label}
                pill={pill}
                progress={scrollYProgress}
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
            <h2 className="mt-4 text-[clamp(1.65rem,3.3vw,2.65rem)] font-medium leading-[1.22] tracking-editorial text-ink">
              <ScrollStaggerText
                text="focus is on blending clear UI/UX, thoughtful full-stack code, and Gen AI workflows to craft experiences that solve real problems"
                mutedFromIndex={9}
                mutedClassName="text-muted/70"
                justify="center"
              />
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:gap-8">
            {RIGHT_PILLS.map((pill) => (
              <SplashPill
                key={pill.label}
                pill={pill}
                progress={scrollYProgress}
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
