import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

function VerticalDesktopTile({ project, imageOverride, onSelectProject }) {
  const src = imageOverride || project.desktopImage;
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group relative w-full overflow-hidden rounded-[12px] border border-black/10 bg-[#1B1D1A] p-1 shadow-card sm:rounded-[18px] sm:p-2"
    >
      <div
        role="button"
        tabIndex={0}
        data-cursor="VIEW"
        onClick={() => onSelectProject(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectProject(project);
          }
        }}
        aria-label={`Open ${project.title} desktop preview`}
        className="overflow-hidden rounded-[8px] bg-white sm:rounded-[12px]"
      >
        <div className="flex items-center justify-between border-b border-black/8 bg-white px-2 py-1 sm:px-3 sm:py-1.5">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F56]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="max-w-[110px] truncate font-mono text-[7px] text-black/55 sm:max-w-[200px] sm:text-[9px]">
            {project.domainLabel}
          </span>
          <span className="w-3 sm:w-4" />
        </div>
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={src}
            alt={`${project.title} desktop screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-105"
          />
        </div>
      </div>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="absolute right-2.5 bottom-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-obsidian/90 px-2 py-0.5 text-[8px] font-semibold text-surface shadow-md transition-colors hover:bg-lime hover:text-ink sm:right-4 sm:bottom-4 sm:px-3 sm:py-1 sm:text-[10px]"
        >
          <span>{project.title.split(' ')[0]}</span>
          <ArrowUpRight className="h-2.5 w-2.5" />
        </a>
      )}
    </motion.div>
  );
}

function VerticalMobileTile({ project, onSelectProject }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group relative w-[46%] max-w-[168px] shrink-0 overflow-hidden rounded-[14px] border-[2.5px] border-[#1A1C19] bg-white shadow-card sm:rounded-[22px] sm:border-[3.5px]"
    >
      <div
        role="button"
        tabIndex={0}
        data-cursor="VIEW"
        onClick={() => onSelectProject(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectProject(project);
          }
        }}
        aria-label={`Open ${project.title} mobile preview`}
        className="w-full"
      >
        <div className="flex justify-center bg-white pt-1 pb-0.5 sm:pt-1.5 sm:pb-1">
          <span className="h-0.5 w-4 rounded-full bg-[#1A1C19]/85 sm:h-1 sm:w-6" />
        </div>
        <div className="aspect-[9/16] w-full overflow-hidden">
          <img
            src={project.mobileImage}
            alt={`${project.title} mobile screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-105"
          />
        </div>
      </div>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label={`Visit ${project.title}`}
          className="absolute right-1.5 bottom-1.5 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-obsidian/90 text-surface shadow transition-colors hover:bg-lime hover:text-ink sm:right-2.5 sm:bottom-2.5 sm:h-6 sm:w-6"
        >
          <ArrowUpRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
        </a>
      )}
    </motion.div>
  );
}

export default function ShowcaseCollage({ onSelectProject }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const stampRotate = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const containerScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.96, 1, 0.985]);

  const zypher = PROJECTS[0];
  const plotwise = PROJECTS[1];
  const innovax = PROJECTS[2];
  const velnovax = PROJECTS[3];
  const spylt = PROJECTS[4];
  const mentora = PROJECTS[5];
  const collabEditor = PROJECTS[6];

  // Column 1 scrolls bottom-to-top (down -> up)
  const upColumnItems = [
    { kind: 'desktop', project: zypher, imageOverride: zypher.gallery[0].src },
    { kind: 'mobile-pair', projects: [mentora, innovax] },
    { kind: 'desktop', project: plotwise },
    { kind: 'mobile-pair', projects: [zypher, spylt] },
    { kind: 'desktop', project: collabEditor },
  ];

  // Column 2 scrolls top-to-bottom (up -> down)
  const downColumnItems = [
    { kind: 'mobile-pair', projects: [plotwise, collabEditor] },
    { kind: 'desktop', project: velnovax },
    { kind: 'mobile-pair', projects: [velnovax, zypher] },
    { kind: 'desktop', project: mentora },
    { kind: 'desktop', project: innovax },
    { kind: 'desktop', project: spylt },
  ];

  const renderColumnTrack = (items, keyPrefix) =>
    [...items, ...items].map((item, idx) => {
      if (item.kind === 'desktop' && item.project) {
        return (
          <VerticalDesktopTile
            key={`${keyPrefix}-d-${item.project.id}-${idx}`}
            project={item.project}
            imageOverride={item.imageOverride}
            onSelectProject={onSelectProject}
          />
        );
      }

      if (item.kind === 'mobile-pair') {
        const pair = (item.projects || []).filter(Boolean);
        if (!pair.length) return null;
        return (
          <div
            key={`${keyPrefix}-mp-${idx}`}
            className="flex items-center justify-center gap-2 sm:gap-5"
          >
            {pair.map((proj) => (
              <VerticalMobileTile
                key={`${keyPrefix}-m-${proj.id}-${idx}`}
                project={proj}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        );
      }

      return null;
    });

  return (
    <section ref={sectionRef} className="bg-canvas py-6 sm:py-10">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <motion.div
          style={{ scale: containerScale }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="marquee-pause lime-showcase-gradient relative h-[430px] overflow-hidden rounded-[26px] px-3 shadow-card sm:h-[530px] sm:rounded-[32px] sm:px-7 lg:h-[580px]"
        >
          <div className="marquee-edge-fade-y grid h-full grid-cols-2 gap-3 sm:gap-6">
            {/* Left track: scrolls continuously from down to up */}
            <div className="h-full overflow-hidden">
              <div className="animate-marquee-up gap-3 pb-3 sm:gap-6 sm:pb-6">
                {renderColumnTrack(upColumnItems, 'up')}
              </div>
            </div>

            {/* Right track: scrolls continuously from up to down */}
            <div className="h-full overflow-hidden">
              <div className="animate-marquee-down gap-3 pb-3 sm:gap-6 sm:pb-6">
                {renderColumnTrack(downColumnItems, 'down')}
              </div>
            </div>
          </div>

          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{ rotate: stampRotate }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Scroll to Selected Works"
            className="hidden md:flex absolute left-1/2 top-1/2 z-20 h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-ink/10 bg-surface/95 text-center shadow-xl backdrop-blur-sm"
          >
            <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-muted">
              Recent
            </span>
            <ArrowDown className="my-0.5 h-3.5 w-3.5 text-ink" />
            <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-ink">
              Works
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
