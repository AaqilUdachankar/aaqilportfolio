import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { PROFILE } from '../data/profile';
import { RevealLine, SplitWords } from './AnimatedText';
import StudioPortrait from './StudioPortrait';

const SOCIAL_ICONS = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Instagram: Instagram,
};

export default function About() {
  return (
    <section id="about" className="bg-canvas py-20 sm:py-28">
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
          {/* Left Dark Obsidian Portrait Card matching Inspo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="group overflow-hidden rounded-[24px] bg-obsidian p-6 text-surface shadow-card transition-transform duration-500 hover:-translate-y-1 sm:p-7">
              <div className="mx-auto flex h-[260px] w-full items-end justify-center overflow-hidden rounded-[18px] bg-gradient-to-b from-white/[0.05] to-transparent sm:h-[290px]">
                <StudioPortrait
                  variant="dark"
                  className="h-64 w-64 transition-transform duration-700 ease-editorial group-hover:scale-[1.03] sm:h-72 sm:w-72"
                />
              </div>

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2.5">
                  {PROFILE.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.label] || Linkedin;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </a>
                    );
                  })}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send email"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="text-right">
                  <div className="text-xs font-semibold text-surface">{PROFILE.fullName}</div>
                  <div className="text-[11px] text-white/55">UI/UX &amp; Frontend Dev</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Bio Paragraphs + Experience Hairline Table */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-relaxed text-ink/80 sm:text-base">
              <p>
                I&apos;m passionate about the intersection of design and technology. I enjoy
                understanding how people interact with digital products and transforming those
                insights into clean, intuitive, and functional experiences.
              </p>
              <p className="text-muted">
                From crafting interfaces in Figma to developing responsive applications with React
                and integrating AI-powered features into full-stack products, I enjoy exploring
                every stage of the digital creation process. I&apos;m constantly experimenting,
                learning, and building things that solve meaningful problems.
              </p>
            </div>

            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {EXPERIENCE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="grid grid-cols-1 gap-1 py-3.5 text-xs sm:grid-cols-12 sm:items-center sm:gap-4 sm:text-sm"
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
