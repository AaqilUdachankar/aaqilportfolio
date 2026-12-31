import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { RevealLine, SplitWords } from './AnimatedText';

export default function Skills() {
  const sectionRef = useRef(null);
  const [openSkillIds, setOpenSkillIds] = useState(['ui-ux-design']);
  const [isMdUp, setIsMdUp] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => setIsMdUp(e.matches);
    setIsMdUp(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const allExpanded = openSkillIds.length === SKILL_CATEGORIES.length;

  const toggleSkill = (id) => {
    setOpenSkillIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setOpenSkillIds(
      allExpanded ? [] : SKILL_CATEGORIES.map((category) => category.id)
    );
  };

  const renderCard = (category, idx) => {
    const isOpen = openSkillIds.includes(category.id);
    const panelId = `skill-panel-${category.id}`;

    return (
      <motion.div
        key={category.id}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: 0.45,
          delay: idx * 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="overflow-hidden rounded-[18px] border border-ink/8 bg-surface shadow-sm transition-colors hover:border-ink/18"
      >
        <button
          type="button"
          onClick={() => toggleSkill(category.id)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11px] text-muted">
              {category.index}
            </span>
            <span className="text-sm font-medium text-ink sm:text-base">
              {category.title}
            </span>
          </div>
          {isOpen ? (
            <Minus className="h-3.5 w-3.5 shrink-0 text-ink" />
          ) : (
            <Plus className="h-3.5 w-3.5 shrink-0 text-muted" />
          )}
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: 'auto',
                opacity: 1,
                transition: {
                  height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.2, delay: 0.04 },
                },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: {
                  height: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.14 },
                },
              }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-1.5 border-t border-ink/8 px-5 pb-4 pt-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-ink/10 bg-canvas px-3 py-1 text-[11px] font-medium text-ink transition-colors hover:border-ink/25 hover:bg-lime/20"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  const leftCategories = SKILL_CATEGORIES.filter((_, idx) => idx % 2 === 0);
  const rightCategories = SKILL_CATEGORIES.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden bg-canvas py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <RevealLine>
              <span className="font-serif text-base italic text-muted sm:text-lg">
                / Capabilities
              </span>
            </RevealLine>
            <h2 className="mt-1.5 text-3xl font-medium tracking-editorial text-ink sm:text-4xl">
              <SplitWords text="Things I Work With" stagger={0.06} justify="start" />
            </h2>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={toggleAll}
            className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink shadow-sm transition-colors hover:border-ink/30"
          >
            <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
            <span className="rounded-full bg-canvas px-2 py-0.5 text-muted">
              {SKILL_CATEGORIES.length}
            </span>
          </motion.button>
        </div>

        {isMdUp ? (
          <motion.div
            style={{ y: gridY }}
            className="mt-7 grid grid-cols-2 items-start gap-2.5"
          >
            <div className="flex flex-col gap-2.5">
              {leftCategories.map((category, idx) => renderCard(category, idx * 2))}
            </div>
            <div className="flex flex-col gap-2.5">
              {rightCategories.map((category, idx) => renderCard(category, idx * 2 + 1))}
            </div>
          </motion.div>
        ) : (
          <motion.div style={{ y: gridY }} className="mt-7 flex flex-col gap-2.5">
            {SKILL_CATEGORIES.map((category, idx) => renderCard(category, idx))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
