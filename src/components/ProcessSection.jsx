import { motion } from 'framer-motion';
import { Award, Briefcase } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { RevealLine, SplitWords } from './AnimatedText';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    description:
      'Understanding user goals, product flows, and technical constraints through research and clear wireframing.',
    tilt: 'lg:-rotate-2 lg:translate-y-3',
  },
  {
    num: '02',
    title: 'Design',
    description:
      'Transforming insights into clean Figma systems, responsive React interfaces, and purposeful motion.',
    tilt: 'lg:rotate-1 lg:-translate-y-2',
  },
  {
    num: '03',
    title: 'Deliver',
    description:
      'Integrating full-stack APIs and AI workflows, refining accessibility, and shipping polished web products.',
    tilt: 'lg:rotate-2 lg:translate-y-4',
  },
];

export default function ProcessSection() {
  const intern = EXPERIENCE_ITEMS[0];
  const hackathon = EXPERIENCE_ITEMS[1];

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-canvas py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="lime-aura-soft animate-aura-breathe pointer-events-none absolute inset-x-0 top-16 mx-auto h-[440px] max-w-[1200px]"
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

        {/* 3 Tilted Process Cards with Animated SVG Connectors */}
        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          <svg
            aria-hidden="true"
            viewBox="0 0 900 180"
            className="pointer-events-none absolute inset-x-0 top-6 z-20 hidden h-40 w-full md:block"
            fill="none"
          >
            <motion.path
              d="M250 55 C285 18, 330 22, 352 52"
              stroke="#97E823"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.0, delay: 0.25, ease: 'easeOut' }}
            />
            <circle cx="250" cy="55" r="4" fill="#97E823" />
            <motion.path
              d="M555 110 C585 142, 622 92, 598 76 C576 62, 588 124, 650 116"
              stroke="#97E823"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.2, delay: 0.45, ease: 'easeOut' }}
            />
            <circle cx="650" cy="116" r="4" fill="#97E823" />
          </svg>

          {PROCESS_STEPS.map((step, idx) => (
            <motion.article
              key={step.num}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={{ y: -6 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`process-card relative z-10 flex min-h-[240px] flex-col justify-between rounded-[22px] border border-ink/8 bg-surface/95 p-7 shadow-soft sm:min-h-[270px] ${step.tilt}`}
            >
              <RevealLine delay={0.1 + idx * 0.1}>
                <span className="text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                  {step.num}
                </span>
              </RevealLine>

              <div className="mt-12">
                <h3 className="text-xl font-medium tracking-tight text-ink sm:text-2xl">
                  <RevealLine delay={0.15 + idx * 0.1}>{step.title}</RevealLine>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Two-Column Experience Highlights */}
        <motion.div
          id="experience"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid grid-cols-1 border-t border-ink/10 pt-10 md:grid-cols-2"
        >
          <div className="border-b border-ink/10 pb-8 md:border-b-0 md:border-r md:pr-10 md:pb-2">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm leading-relaxed text-ink/85 sm:text-[15px]">
                {intern.description}
              </p>
              <span className="font-serif text-3xl leading-none text-ink/25" aria-hidden="true">
                &ldquo;
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-subtle text-ink">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-ink">{intern.role}</div>
                  <div className="text-[11px] text-muted">
                    {intern.organization} · {intern.duration}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {intern.highlights.slice(0, 2).map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-subtle px-2.5 py-0.5 text-[10px] font-medium text-ink/75"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 md:pl-10 md:pt-0">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm leading-relaxed text-ink/85 sm:text-[15px]">
                {hackathon.description}
              </p>
              <span className="font-serif text-3xl leading-none text-ink/25" aria-hidden="true">
                &ldquo;
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime/35 text-ink">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-ink">{hackathon.organization}</div>
                  <div className="text-[11px] text-muted">{hackathon.role}</div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-lime/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#68C70A]" />
                </span>
                3rd Prize
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
