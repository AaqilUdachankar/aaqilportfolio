import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectCard({ project, onOpenProject, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.65,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="project-card group flex flex-col"
    >
      {/* Natural Aspect Ratio Container so Monitor + Stand + Mobile never clip */}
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
        aria-label={`Open ${project.title} details`}
        className="relative overflow-hidden rounded-[22px] border border-ink/8 bg-surface p-2.5 shadow-soft transition-all duration-500 ease-editorial group-hover:-translate-y-1.5 group-hover:shadow-card sm:p-3"
      >
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-ink/6">
          <ProjectVisual type={project.visualType} />
        </div>

        {/* Floating Visit Live Site Badge */}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Visit live site for ${project.title}`}
            className="absolute left-5 bottom-5 z-20 inline-flex items-center gap-1 rounded-full bg-obsidian/90 px-3.5 py-1.5 text-[10px] font-semibold text-surface shadow-md backdrop-blur-sm transition-all duration-300 hover:bg-lime hover:text-ink"
          >
            <span>Visit Site</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </div>

      {/* Bottom Title + Tags & Visit Link */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenProject(project)}
            className="text-left text-base font-medium tracking-tight text-ink transition-colors hover:text-muted sm:text-lg"
          >
            {project.title}
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live website`}
              className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2.5 py-0.5 text-[10px] font-semibold text-ink transition-colors hover:bg-lime hover:text-ink"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/10 bg-surface px-3 py-1 text-[11px] font-medium text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
