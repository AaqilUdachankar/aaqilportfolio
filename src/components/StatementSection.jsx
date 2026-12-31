import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Palette, Search, Sparkles } from 'lucide-react';
import { RevealLine, SplitWords } from './AnimatedText';

const LEFT_PILLS = [
  { label: 'UI/UX Design', icon: Palette, color: 'bg-[#FF6B3D]', tilt: '-rotate-6', delay: 0 },
  { label: 'Frontend Dev', icon: Code2, color: 'bg-[#3A9BFF]', tilt: 'rotate-3 lg:-translate-x-5', delay: 0.7 },
  { label: 'User Research', icon: Search, color: 'bg-[#262925]', tilt: '-rotate-3', delay: 1.4 },
];

const RIGHT_PILLS = [
  { label: 'Design Systems', icon: Layers, color: 'bg-[#F3B72B]', tilt: 'rotate-6', delay: 0.4 },
  { label: 'AI Full-Stack', icon: Cpu, color: 'bg-[#FF4F8B]', tilt: '-rotate-3 lg:translate-x-4', delay: 1.1 },
  { label: 'GSAP Motion', icon: Sparkles, color: 'bg-[#7BE314]', tilt: 'rotate-3', delay: 1.8 },
];

export default function StatementSection() {
  return (
    <section className="relative overflow-hidden bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Floating Pills */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap justify-center gap-3 lg:col-span-3 lg:flex-col lg:items-start lg:gap-7"
          >
            {LEFT_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <motion.div
                  key={pill.label}
                  whileHover={{ scale: 1.08, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  style={{ animationDelay: `${pill.delay}s` }}
                  className={`animate-float-gentle inline-flex items-center gap-2.5 rounded-full border border-ink/8 bg-surface px-3.5 py-2 text-xs font-medium text-ink shadow-soft ${pill.tilt}`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${pill.color}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  <span>{pill.label}</span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Center Word-by-Word Kinetic Statement */}
          <div className="text-center lg:col-span-6">
            <RevealLine>
              <span className="font-serif text-xl italic text-ink/80 sm:text-2xl">Hello!</span>
            </RevealLine>
            <h2 className="mt-4 text-[clamp(1.65rem,3.3vw,2.65rem)] font-medium leading-[1.22] tracking-editorial text-ink">
              <SplitWords
                text="focus is on blending clear UI/UX, thoughtful frontend code, and AI workflows to craft experiences that solve real problems"
                mutedFromIndex={9}
                mutedClassName="text-muted/70"
                stagger={0.04}
              />
            </h2>
          </div>

          {/* Right Floating Pills */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap justify-center gap-3 lg:col-span-3 lg:flex-col lg:items-end lg:gap-7"
          >
            {RIGHT_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <motion.div
                  key={pill.label}
                  whileHover={{ scale: 1.08, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  style={{ animationDelay: `${pill.delay}s` }}
                  className={`animate-float-gentle inline-flex items-center gap-2.5 rounded-full border border-ink/8 bg-surface px-3.5 py-2 text-xs font-medium text-ink shadow-soft ${pill.tilt}`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${pill.color}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  <span>{pill.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
