import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

function ScrollingDesktopTile({ project, onSelectProject }) {
  return (
    <div className="group relative w-[290px] shrink-0 overflow-hidden rounded-[16px] border border-black/10 bg-[#1B1D1A] p-1.5 shadow-card transition-transform duration-300 hover:-translate-y-1 sm:w-[340px]">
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
        className="overflow-hidden rounded-[11px] bg-white"
      >
        <div className="flex items-center justify-between border-b border-black/8 bg-white px-2.5 py-1">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F56]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFBD2E]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="max-w-[140px] truncate font-mono text-[8px] text-black/55">
            {project.domainLabel}
          </span>
          <span className="w-4" />
        </div>
        <div className="h-[168px] w-full overflow-hidden sm:h-[190px]">
          <img
            src={project.desktopImage}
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
          className="absolute right-3.5 bottom-3.5 z-20 inline-flex items-center gap-1 rounded-full bg-obsidian/90 px-2.5 py-1 text-[9.5px] font-semibold text-surface shadow-md transition-colors hover:bg-lime hover:text-ink"
        >
          <span>{project.title.split(' ')[0]}</span>
          <ArrowUpRight className="h-2.5 w-2.5" />
        </a>
      )}
    </div>
  );
}

function ScrollingMobileTile({ project, onSelectProject }) {
  return (
    <div className="group relative w-[124px] shrink-0 overflow-hidden rounded-[22px] border-[3.5px] border-[#1A1C19] bg-white shadow-card transition-transform duration-300 hover:-translate-y-1.5 sm:w-[138px]">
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
        <div className="flex justify-center bg-white pt-1.5 pb-1">
          <span className="h-1 w-6 rounded-full bg-[#1A1C19]/85" />
        </div>
        <div className="h-[178px] w-full overflow-hidden sm:h-[200px]">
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
          className="absolute right-2 bottom-2 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-obsidian/90 text-surface shadow transition-colors hover:bg-lime hover:text-ink"
        >
          <ArrowUpRight className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}

export default function ShowcaseCollage({ onSelectProject }) {
  const liveProjects = PROJECTS.filter((p) => p.desktopImage && p.mobileImage);

  // Build interleaved Desktop + Mobile sequence for both rows
  const rowOneItems = [
    { kind: 'desktop', project: liveProjects[0] }, // PlotWise desktop
    { kind: 'mobile', project: liveProjects[1] },  // INNOVAX mobile
    { kind: 'desktop', project: liveProjects[2] }, // Velnovax desktop
    { kind: 'mobile', project: liveProjects[3] },  // SPYLT mobile
  ].filter((item) => item.project);

  const rowTwoItems = [
    { kind: 'mobile', project: liveProjects[0] },  // PlotWise mobile
    { kind: 'desktop', project: liveProjects[1] }, // INNOVAX desktop
    { kind: 'mobile', project: liveProjects[2] },  // Velnovax mobile
    { kind: 'desktop', project: liveProjects[3] }, // SPYLT desktop
  ].filter((item) => item.project);

  const renderTrack = (items, keyPrefix) =>
    [...items, ...items].map((item, idx) =>
      item.kind === 'desktop' ? (
        <ScrollingDesktopTile
          key={`${keyPrefix}-d-${item.project.id}-${idx}`}
          project={item.project}
          onSelectProject={onSelectProject}
        />
      ) : (
        <ScrollingMobileTile
          key={`${keyPrefix}-m-${item.project.id}-${idx}`}
          project={item.project}
          onSelectProject={onSelectProject}
        />
      )
    );

  return (
    <section className="bg-canvas py-6 sm:py-10">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="marquee-pause lime-showcase-gradient relative overflow-hidden rounded-[26px] py-5 shadow-card sm:rounded-[32px] sm:py-7"
        >
          {/* Row 1: Scrolling Left (Desktop + Mobile mixed views) */}
          <div className="marquee-edge-fade overflow-hidden">
            <div className="animate-marquee-left items-center gap-4 px-2">
              {renderTrack(rowOneItems, 'r1')}
            </div>
          </div>

          {/* Row 2: Scrolling Right (Opposite direction Desktop + Mobile views) */}
          <div className="marquee-edge-fade mt-4 overflow-hidden sm:mt-5">
            <div className="animate-marquee-right items-center gap-4 px-2">
              {renderTrack(rowTwoItems, 'r2')}
            </div>
          </div>

          {/* Centered Floating Circular Stamp */}
          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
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
