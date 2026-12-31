import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Code2,
  Cpu,
  Database,
  Figma,
  Globe,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RevealLine, SplitWords } from './AnimatedText';
import MagneticButton from './MagneticButton';
import StudioPortrait from './StudioPortrait';

const STACK_STRIP = [
  { name: 'Figma', icon: Figma },
  { name: 'React.js', icon: Layers },
  { name: 'Next.js', icon: Globe },
  { name: 'Tailwind CSS', icon: Code2 },
  { name: 'GSAP Motion', icon: Sparkles },
  { name: 'Node.js', icon: Terminal },
  { name: 'MongoDB', icon: Database },
  { name: 'Gemini API', icon: Cpu },
];

export default function Hero({ ready }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-canvas pt-24 pb-2 text-ink sm:pt-28"
    >
      {/* Breathing radiant chartreuse/lime aura */}
      <div
        aria-hidden="true"
        className="lime-aura-hero animate-aura-breathe pointer-events-none absolute inset-x-0 top-20 mx-auto h-[460px] max-w-[1440px] sm:top-24 sm:h-[540px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* Top Centered Laurel Badge */}
        <div className="flex justify-center">
          <RevealLine immediate ready={ready} delay={0.04}>
            <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-tight text-ink/75">
              <Award className="h-3.5 w-3.5 text-ink/70" />
              <span>{PROFILE.badgeText}</span>
            </div>
          </RevealLine>
        </div>

        {/* Kinetic Word & Line Reveal Headline */}
        <div className="relative z-10 mt-4 text-center sm:mt-5">
          <h1 className="text-[clamp(2.25rem,5.2vw,4.15rem)] font-medium leading-[1.02] tracking-editorial text-ink">
            <SplitWords
              text={`Hi I'm ${PROFILE.shortName}`}
              immediate
              ready={ready}
              delay={0.04}
              stagger={0.04}
            />
          </h1>
          <div className="pointer-events-none relative z-10 -mt-1 select-none font-serif text-[clamp(3.3rem,9.4vw,7.4rem)] italic leading-[0.9] tracking-tight text-ink">
            <RevealLine immediate ready={ready} delay={0.12}>
              {PROFILE.heroTitle}
            </RevealLine>
          </div>
        </div>

        {/* Exact Inspo Layout: Transparent B&W Cutout overlapping the Serif Title */}
        <div className="relative z-20 mt-2 grid grid-cols-1 items-center gap-6 lg:-mt-20 lg:grid-cols-12 lg:gap-4">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 flex flex-col items-center gap-6 text-center lg:order-1 lg:col-span-4 lg:items-start lg:text-left lg:pt-28"
          >
            <div className="animate-float-gentle inline-flex items-center gap-2.5 rounded-full bg-surface px-4 py-2 text-xs font-medium text-ink shadow-soft">
              <span
                className="relative flex h-3 w-3 items-center justify-center rounded-full bg-lime/45"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#68C70A]" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <div className="flex flex-col items-center gap-2.5 lg:flex-row lg:items-center lg:pt-14">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface bg-obsidian font-mono text-[9px] font-semibold text-surface">
                  UI
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface bg-lime font-mono text-[9px] font-semibold text-ink">
                  FE
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface bg-subtle font-mono text-[9px] font-semibold text-ink">
                  AI
                </span>
              </div>
              <p className="max-w-[215px] text-[11px] leading-snug text-ink/75">
                <span className="font-semibold text-ink">{PROFILE.location}</span> · exploring
                AI-powered full-stack development.
              </p>
            </div>
          </motion.div>

          {/* Center Cutout Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-4"
          >
            <div className="relative h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] lg:h-[390px] lg:w-[390px]">
              <StudioPortrait variant="hero" className="h-full w-full" />
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 flex flex-col items-center gap-6 text-center lg:col-span-4 lg:items-end lg:text-left lg:pt-28"
          >
            <div className="max-w-[255px] text-sm leading-relaxed text-ink/85">
              <SplitWords
                text={PROFILE.heroSummary}
                immediate
                ready={ready}
                delay={0.18}
                stagger={0.018}
                className="justify-center lg:justify-start"
              />
            </div>

            <div className="lg:w-[255px] lg:pt-10">
              <MagneticButton
                as="a"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-6 py-3 text-xs font-semibold text-surface shadow-soft transition-colors duration-300 hover:bg-ink"
              >
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                <span>Get in Touch</span>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Infinite Tech Stack Marquee Strip */}
      <div className="marquee-pause marquee-edge-fade relative z-20 -mt-2 overflow-hidden border-t border-ink/5 bg-canvas/85 py-5 backdrop-blur-sm">
        <div className="animate-marquee-fast items-center gap-12 sm:gap-16">
          {[...STACK_STRIP, ...STACK_STRIP, ...STACK_STRIP].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-tight text-ink/40 transition-colors hover:text-ink/80 sm:text-sm"
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
