import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { RevealLine, SplitWords } from './AnimatedText';
import ProjectCard from './ProjectCard';

export default function Projects({ onSelectProject }) {
  const [showArchive, setShowArchive] = useState(false);

  const primaryProjects = PROJECTS.slice(0, 4);
  const extraProjects = PROJECTS.slice(4);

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
                ? 'Hide Additional Projects'
                : `View More Projects (${extraProjects.length})`}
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
              <div className="mt-10 border-t border-ink/10 pt-10">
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
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
