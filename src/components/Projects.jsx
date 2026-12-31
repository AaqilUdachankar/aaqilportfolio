import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Minus, Plus } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { RevealLine, SplitWords } from './AnimatedText';
import ProjectCard from './ProjectCard';

export default function Projects({ onSelectProject }) {
  const [showArchive, setShowArchive] = useState(false);
  const [openSkillIds, setOpenSkillIds] = useState(['ui-ux-design']);

  const primaryProjects = PROJECTS.slice(0, 4);
  const extraProjects = PROJECTS.slice(4);
  const allSkillsExpanded = openSkillIds.length === SKILL_CATEGORIES.length;

  const toggleSkill = (id) => {
    setOpenSkillIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAllSkills = () => {
    setOpenSkillIds(
      allSkillsExpanded ? [] : SKILL_CATEGORIES.map((category) => category.id)
    );
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-canvas py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="lime-aura-soft animate-aura-breathe pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[520px] max-w-[1160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="text-center">
          <RevealLine>
            <span className="font-serif text-base italic text-muted sm:text-lg">
              / Best Projects
            </span>
          </RevealLine>
          <h2 className="mt-2 text-3xl font-medium tracking-editorial text-ink sm:text-5xl">
            <SplitWords text="Selected Works" stagger={0.07} />
          </h2>
        </div>

        {/* Strict 2x2 Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-9">
          {primaryProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenProject={onSelectProject}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowArchive((prev) => !prev)}
            aria-expanded={showArchive}
            className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-surface px-5 py-2.5 text-xs font-medium text-ink shadow-sm transition-colors hover:border-ink/30"
          >
            <span>
              {showArchive
                ? 'Hide Additional Projects & Capabilities'
                : 'View More Projects & Capabilities Index'}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                showArchive ? 'rotate-180' : ''
              }`}
            />
          </motion.button>
        </div>

        <AnimatePresence initial={false}>
          {showArchive && (
            <motion.div
              id="skills"
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: 'auto',
                opacity: 1,
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
              }}
              className="overflow-hidden"
            >
              <div className="mt-10 space-y-12 border-t border-ink/10 pt-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-9">
                  {extraProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onOpenProject={onSelectProject}
                    />
                  ))}
                </div>

                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Things I Work With — Capabilities
                    </span>
                    <button
                      type="button"
                      onClick={toggleAllSkills}
                      className="rounded-full border border-ink/12 bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink/30"
                    >
                      {allSkillsExpanded ? 'Collapse All' : 'Expand All'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 items-start gap-2.5 md:grid-cols-2">
                    {SKILL_CATEGORIES.map((category) => {
                      const isOpen = openSkillIds.includes(category.id);
                      const panelId = `skill-panel-${category.id}`;

                      return (
                        <div
                          key={category.id}
                          className="overflow-hidden rounded-[18px] border border-ink/8 bg-surface shadow-sm transition-colors hover:border-ink/15"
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
                                      className="rounded-full border border-ink/10 bg-canvas px-3 py-1 text-[11px] font-medium text-ink"
                                    >
                                      {skill.name}
                                    </span>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
