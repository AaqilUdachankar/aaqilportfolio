import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RevealLine, SplitWords } from './AnimatedText';
import MagneticButton from './MagneticButton';
import StudioPortrait from './StudioPortrait';
import {
  ExpressLogo,
  FigmaLogo,
  FramerLogo,
  GsapLogo,
  MongoDBLogo,
  MotionLogo,
  NodeLogo,
  R3FLogo,
  ReactLogo,
  TailwindLogo,
  ThreeJsLogo,
} from './TechIcons';

const STACK_STRIP = [
  { name: 'Figma', icon: FigmaLogo },
  { name: 'Framer', icon: FramerLogo },
  { name: 'MongoDB', icon: MongoDBLogo },
  { name: 'Express.js', icon: ExpressLogo },
  { name: 'React.js', icon: ReactLogo },
  { name: 'Node.js', icon: NodeLogo },
  { name: 'GSAP', icon: GsapLogo },
  { name: 'Motion', icon: MotionLogo },
  { name: 'Three.js', icon: ThreeJsLogo },
  { name: 'React Three Fiber', icon: R3FLogo },
  { name: 'Tailwind CSS', icon: TailwindLogo },
];

const ROLE_CHIPS = [
  'UI/UX Designer',
  'AI Full-Stack Developer',
  'Gen AI Builder',
];

function getLayoutOffset(el, ancestor) {
  let left = 0;
  let top = 0;
  let node = el;
  while (node && node !== ancestor) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return { left, top };
}

export default function Hero({ ready }) {
  const heroRef = useRef(null);
  const heroInnerRef = useRef(null);
  const headlineTextRef = useRef(null);
  const portraitBoxRef = useRef(null);
  const [activeRole, setActiveRole] = useState(0);
  const [overlayPos, setOverlayPos] = useState(null);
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
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], isLgUp ? [0, 76] : [0, 36]);
  const portraitY = useTransform(scrollYProgress, [0, 1], isLgUp ? [0, -36] : [0, -18]);
  const overlayDiffY = useTransform(scrollYProgress, [0, 1], isLgUp ? [0, 112] : [0, 54]);
  const sideLeftY = useTransform(scrollYProgress, [0, 1], isLgUp ? [0, 36] : [0, -8]);
  const sideRightY = useTransform(scrollYProgress, [0, 1], isLgUp ? [0, 22] : [0, -10]);

  useLayoutEffect(() => {
    const updateOverlayPosition = () => {
      const inner = heroInnerRef.current;
      const textEl = headlineTextRef.current;
      const boxEl = portraitBoxRef.current;
      if (!inner || !textEl || !boxEl) return;

      const textPos = getLayoutOffset(textEl, inner);
      const boxPos = getLayoutOffset(boxEl, inner);

      setOverlayPos({
        left: textPos.left - boxPos.left,
        top: textPos.top - boxPos.top,
        width: textEl.offsetWidth,
      });
    };

    updateOverlayPosition();
    const ro = new ResizeObserver(updateOverlayPosition);
    if (heroInnerRef.current) ro.observe(heroInnerRef.current);
    if (headlineTextRef.current) ro.observe(headlineTextRef.current);
    if (portraitBoxRef.current) ro.observe(portraitBoxRef.current);
    document.fonts?.ready?.then(updateOverlayPosition);
    window.addEventListener('resize', updateOverlayPosition);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateOverlayPosition);
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-canvas pt-20 pb-2 text-ink sm:pt-24"
    >
      {/* Full-bleed vibrant chartreuse/lime aura matching inspo (static GPU layer for lag-free scrolling) */}
      <div
        aria-hidden="true"
        className="lime-aura-hero pointer-events-none absolute inset-x-0 top-14 h-[580px] w-full sm:top-16 sm:h-[680px]"
      />

      <div ref={heroInnerRef} className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Top Centered Laurel Badge */}
        <div className="flex justify-center">
          <RevealLine immediate ready={ready} delay={0.04}>
            <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-tight text-ink/80">
              <Award className="h-3.5 w-3.5 text-ink/70" />
              <span>{PROFILE.badgeText}</span>
            </div>
          </RevealLine>
        </div>

        {/* Main Hero Title sitting behind the big portrait (z-10) */}
        <motion.div
          style={{ y: headlineY }}
          className="relative z-10 mt-3 text-center sm:mt-4"
        >
          <h1 className="text-[clamp(2.25rem,5vw,4.1rem)] font-medium leading-[1.02] tracking-editorial text-ink">
            <SplitWords
              text={`Hi I'm ${PROFILE.shortName}`}
              immediate
              ready={ready}
              delay={0.04}
              stagger={0.045}
            />
          </h1>

          <div
            ref={headlineTextRef}
            className="pointer-events-none relative z-10 mt-1 select-none font-serif italic tracking-tight text-ink sm:mt-1.5 lg:mt-1"
          >
            <RevealLine immediate ready={ready} delay={0.1}>
              <span className="block text-[clamp(3.15rem,11.2vw,8.2rem)] leading-[0.9]">
                {PROFILE.heroTitle}
              </span>
            </RevealLine>
            <RevealLine immediate ready={ready} delay={0.16}>
              <span className="mt-1 block text-[clamp(1.42rem,5vw,3.8rem)] leading-[1.02] text-ink/90">
                {PROFILE.heroTitleSecondary}
              </span>
            </RevealLine>
          </div>
        </motion.div>

        {/* 3-6-3 Grid: Big portrait overlaps ~20% into lower headline on mobile, tablet & desktop with white masked overlap */}
        <div className="relative z-20 -mt-[42px] grid grid-cols-1 items-center gap-4 sm:-mt-[54px] lg:-mt-[72px] lg:grid-cols-12 lg:gap-4">
          {/* Left Side (3 cols) */}
          <motion.div
            style={{ y: sideLeftY }}
            initial={{ opacity: 0, x: -24 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 flex flex-col items-center gap-4 text-center lg:order-1 lg:col-span-3 lg:items-start lg:gap-6 lg:pt-28 lg:text-left"
          >
            <motion.button
              type="button"
              onClick={() => setActiveRole((prev) => (prev + 1) % ROLE_CHIPS.length)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="animate-float-gentle inline-flex items-center gap-2.5 rounded-full bg-surface px-4 py-2 text-xs font-medium text-ink shadow-soft transition-shadow hover:shadow-md"
              title="Click to cycle role focus"
            >
              <span
                className="relative flex h-3 w-3 items-center justify-center rounded-full bg-lime/45"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-[#68C70A]" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.button>

            <div className="flex flex-col items-center gap-2.5 lg:flex-row lg:items-center lg:pt-20">
              <div className="flex -space-x-2" aria-hidden="true">
                {['UI', 'FS', 'AI'].map((badge, i) => (
                  <motion.span
                    key={badge}
                    whileHover={{ y: -3, scale: 1.1 }}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface font-mono text-[9px] font-semibold ${i === 0
                      ? 'bg-obsidian text-surface'
                      : i === 1
                        ? 'bg-lime text-ink'
                        : 'bg-subtle text-ink'
                      }`}
                  >
                    {badge}
                  </motion.span>
                ))}
              </div>
              <div className="max-w-[205px] text-[11px] leading-snug text-ink/75">
                <span className="font-semibold text-ink">{PROFILE.location}</span> ·{' '}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLE_CHIPS[activeRole]}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block font-medium text-ink"
                  >
                    {ROLE_CHIPS[activeRole]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Center Giant Portrait (6 cols wide!) rising with masked white overlap text in front */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-6"
          >
            <div
              ref={portraitBoxRef}
              className="relative h-[355px] w-[360px] sm:h-[440px] sm:w-[465px] lg:h-[520px] lg:w-[555px]"
            >
              <StudioPortrait variant="hero" className="relative z-10 h-full w-full" />

              {/* White text copy masked strictly to the portrait silhouette on ALL viewports so ONLY overlapping pixels appear white in front */}
              {overlayPos && PROFILE.portraitUrl && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
                  style={{
                    WebkitMaskImage: `url("${PROFILE.portraitUrl}")`,
                    maskImage: `url("${PROFILE.portraitUrl}")`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskPosition: 'bottom center',
                    maskPosition: 'bottom center',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                  }}
                >
                  <motion.div
                    style={{
                      left: overlayPos.left,
                      top: overlayPos.top,
                      width: overlayPos.width,
                      y: overlayDiffY,
                    }}
                    className="absolute select-none text-center font-serif italic tracking-tight text-white"
                  >
                    <RevealLine immediate ready={ready} delay={0.1}>
                      <span className="block text-[clamp(3.15rem,11.2vw,8.2rem)] leading-[0.9]">
                        {PROFILE.heroTitle}
                      </span>
                    </RevealLine>
                    <RevealLine immediate ready={ready} delay={0.16}>
                      <span className="mt-1 block text-[clamp(1.42rem,5vw,3.8rem)] leading-[1.02] text-white">
                        {PROFILE.heroTitleSecondary}
                      </span>
                    </RevealLine>
                  </motion.div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Side (3 cols) */}
          <motion.div
            style={{ y: sideRightY }}
            initial={{ opacity: 0, x: 24 }}
            animate={ready ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 flex flex-col items-center gap-6 text-center lg:col-span-3 lg:items-end lg:text-left lg:pt-28"
          >
            <div className="max-w-[245px] text-sm leading-relaxed text-ink/85">
              <SplitWords
                text={PROFILE.heroSummary}
                immediate
                ready={ready}
                delay={0.18}
                stagger={0.02}
                className="justify-center lg:justify-start"
              />
            </div>

            <div className="lg:w-[245px] lg:pt-14">
              <MagneticButton
                as="a"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-6 py-3 text-xs font-semibold text-surface shadow-soft transition-transform duration-150 hover:bg-ink active:scale-95"
              >
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                <span>Get in Touch</span>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Infinite Tech Stack Marquee Strip (continuous motion + item hover highlight) */}
      <div className="marquee-edge-fade relative z-20 mt-6 overflow-hidden border-t border-ink/5 bg-canvas/95 py-4 lg:-mt-3">
        <div className="animate-marquee-fast items-center gap-7 sm:gap-10">
          {[...STACK_STRIP, ...STACK_STRIP].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${idx}`}
                className="group/tech inline-flex shrink-0 cursor-default items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-tight text-ink/45 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-lime/30 hover:text-ink sm:text-sm"
              >
                <Icon className="h-4 w-4 transition-transform duration-200 group-hover/tech:scale-110" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
