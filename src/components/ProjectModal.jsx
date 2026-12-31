import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    setGalleryIdx(0);
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const activeGallery = project?.gallery?.[galleryIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[24px] border border-ink/10 bg-canvas text-ink shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-ink/10 bg-canvas/95 px-6 py-4 backdrop-blur-sm sm:px-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                <span>Project {project.index}</span>
                <span>/</span>
                <span>{project.year}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-lime hover:text-ink"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-surface text-ink transition-colors hover:bg-ink hover:text-surface"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-3xl font-medium tracking-editorial sm:text-5xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  {project.description}
                </p>
              </div>

              <div className="overflow-hidden rounded-[18px] border border-ink/10 bg-surface p-2">
                {activeGallery ? (
                  <div>
                    <div className="h-[280px] overflow-hidden rounded-[14px] bg-white sm:h-[400px]">
                      <img
                        src={activeGallery.src}
                        alt={`${project.title} — ${activeGallery.label}`}
                        className="h-full w-full object-contain bg-[#F7F9F6]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 p-2 pt-3">
                      {project.gallery.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setGalleryIdx(idx)}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                            idx === galleryIdx
                              ? 'bg-obsidian text-surface'
                              : 'border border-ink/12 bg-canvas text-ink hover:border-ink/35'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="h-[280px] overflow-hidden rounded-[14px] sm:h-[380px]">
                    <ProjectVisual type={project.visualType} interactive />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-8 border-t border-ink/10 pt-6 md:grid-cols-12">
                <div className="space-y-4 md:col-span-5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Role
                    </span>
                    <p className="mt-1 text-sm font-medium text-ink">{project.caseStudy.role}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Technologies
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-ink/10 bg-surface px-3 py-1 font-mono text-[11px] text-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 md:col-span-7">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Overview
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/90">
                      {project.caseStudy.overview}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Key Highlights
                    </span>
                    <ul className="mt-2 space-y-2">
                      {project.caseStudy.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7BE314]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
                <span className="font-mono text-[11px] text-muted">
                  {project.caseStudy.interactiveDemoNote}
                </span>

                <div className="flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-5 py-2.5 text-xs font-semibold text-surface transition-colors hover:bg-lime hover:text-ink"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-ink/15 bg-surface px-5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
