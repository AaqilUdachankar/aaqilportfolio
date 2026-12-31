import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { PROFILE } from '../data/profile';
import { RevealLine, ScrollStaggerText, SplitWords } from './AnimatedText';
import StudioPortrait from './StudioPortrait';

const SOCIAL_ICONS = {
  LinkedIn: Linkedin,
  GitHub: Github,
};

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-1.5, 0, 1.5]);
  const cardScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.95, 1, 0.98]);

  return (
    <section id="about" ref={sectionRef} className="overflow-hidden bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="text-center">
          <RevealLine>
            <span className="font-serif text-base italic text-muted sm:text-lg">
              / Who I Am
            </span>
          </RevealLine>
          <h2 className="mt-2 text-3xl font-medium tracking-editorial text-ink sm:text-5xl">
            <SplitWords
              text="Designing & Building with intention"
              mutedFromIndex={3}
              mutedClassName="text-muted/65"
              stagger={0.055}
            />
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Dark Obsidian Portrait Card with Scroll Parallax & Hover Lift */}
          <motion.div
            style={{ y: cardY, rotate: cardRotate, scale: cardScale }}
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="group overflow-hidden rounded-[24px] bg-obsidian p-6 text-surface shadow-card sm:p-7"
            >
              <div className="mx-auto flex h-[310px] w-full items-end justify-center overflow-hidden rounded-[18px] bg-gradient-to-b from-white/[0.05] to-transparent sm:h-[360px]">
                <StudioPortrait
                  variant="dark"
                  className="h-full w-full max-w-[350px] transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2.5">
                  {PROFILE.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.label] || Linkedin;
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label={social.label}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </motion.a>
                    );
                  })}
                  <motion.a
                    href={`mailto:${PROFILE.email}`}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Send email"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </motion.a>
                </div>

                <div className="text-right">
                  <div className="text-xs font-semibold text-surface">{PROFILE.fullName}</div>
                  <div className="text-[11px] text-white/55">UI/UX &amp; Full-Stack + Gen AI</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Bio Paragraphs + Interactive Experience Hairline Table */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-ink/80 sm:text-base">
              <p>
                <ScrollStaggerText
                  text="I'm passionate about the intersection of design and technology. I enjoy understanding how people interact with digital products and transforming those insights into clean, intuitive, and functional experiences."
                  justify="start"
                  offset={['start 0.96', 'start 0.68']}
                />
              </p>
              <p className="text-muted">
                <ScrollStaggerText
                  text="From crafting interfaces in Figma to developing responsive applications with React and integrating Gen AI features into full-stack products, I enjoy exploring every stage of the digital creation process. I'm constantly experimenting, learning, and building things that solve meaningful problems."
                  justify="start"
                  offset={['start 0.96', 'start 0.72']}
                />
              </p>
            </div>

            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {EXPERIENCE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="grid grid-cols-1 gap-1 py-3.5 text-xs transition-colors hover:bg-subtle/40 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-2 sm:text-sm"
                >
                  <div className="font-semibold text-ink sm:col-span-5">{item.role}</div>
                  <div className="text-muted sm:col-span-4">{item.organization}</div>
                  <div className="font-mono text-[11px] text-ink/75 sm:col-span-3 sm:text-right">
                    {item.duration}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
