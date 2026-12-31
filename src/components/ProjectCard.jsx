import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectCard({ project, onOpenProject, index = 0 }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? [24, -24] : [42, -16]
  );
  const cardScale = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], [0.95, 1, 1, 0.97]);

  const visualContent = (
    <>
      <div className="aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-ink/6">
        <ProjectVisual type={project.visualType} />
      </div>

      {project.liveUrl && (
        <span className="absolute right-5 top-5 z-20 inline-flex items-center gap-1 rounded-full bg-obsidian/90 px-3.5 py-1.5 text-[10px] font-semibold text-surface shadow-md backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-lime group-hover:text-ink">
          <span>Visit Site</span>
          <ArrowUpRight className="h-3 w-3" />
        </span>
      )}
    </>
  );

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.65,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="project-card group flex flex-col"
    >
      {/* Natural Aspect Ratio Container with Scroll Parallax, Hover Lift & Direct Live Redirect */}
      <motion.div
        style={{ y: parallaxY, scale: cardScale }}
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="relative overflow-hidden rounded-[22px] border border-ink/8 bg-surface p-2.5 shadow-soft transition-shadow duration-500 ease-editorial group-hover:shadow-card sm:p-3"
      >
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VIEW"
            aria-label={`Visit live site for ${project.title}`}
            className="block"
          >
            {visualContent}
          </a>
        ) : (
          <div
            data-cursor="VIEW"
            role="button"
            tabIndex={0}
            onClick={() => onOpenProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenProject(project);
              }
            }}
            aria-label={`Open ${project.title} preview`}
          >
            {visualContent}
          </div>
        )}
      </motion.div>

      {/* Bottom Title + Tags & Live Link */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          {project.liveUrl ? (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.95 }}
              className="text-left text-base font-medium tracking-tight text-ink transition-colors hover:text-muted sm:text-lg"
            >
              {project.title}
            </motion.a>
          ) : (
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenProject(project)}
              className="text-left text-base font-medium tracking-tight text-ink transition-colors hover:text-muted sm:text-lg"
            >
              {project.title}
            </motion.button>
          )}

          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label={`Open ${project.title} live website`}
              className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2.5 py-0.5 text-[10px] font-semibold text-ink transition-colors hover:bg-lime hover:text-ink"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3 w-3" />
            </motion.a>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/10 bg-surface px-3 py-1 text-[11px] font-medium text-muted transition-colors group-hover:border-ink/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
