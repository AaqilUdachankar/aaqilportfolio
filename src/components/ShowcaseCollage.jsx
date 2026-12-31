import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';

function VerticalProjectDuoTile({ project, imageOverride, onSelectProject }) {
  const desktopSrc = imageOverride || project.desktopImage;
  const mobileSrc = project.mobileImage;

  const tileContent = (
    <>
      {/* PC / Desktop Mockup Frame */}
      <div className="w-[90%] overflow-hidden rounded-[12px] border border-black/12 bg-[#1B1D1A] p-1 shadow-sm sm:rounded-[18px] sm:p-2">
        <div className="overflow-hidden rounded-[8px] bg-white sm:rounded-[12px]">
          <div className="flex items-center justify-between border-b border-black/8 bg-white px-2 py-1 sm:px-3 sm:py-1.5">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F56]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#27C93F]" />
            </div>
            <span className="max-w-[96px] truncate font-mono text-[7px] text-black/55 sm:max-w-[190px] sm:text-[9px]">
              {project.domainLabel}
            </span>
            <span className="w-3 sm:w-4" />
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={desktopSrc}
              alt={`${project.title} PC mockup`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* Paired Mobile Mockup for the same project */}
      {mobileSrc && (
        <div className="absolute right-0 bottom-0 z-20 w-[26%] min-w-[44px] max-w-[122px] overflow-hidden rounded-[10px] border-[2.5px] border-[#1A1C19] bg-[#161815] shadow-md transition-transform duration-300 ease-editorial group-hover:-translate-y-1.5 group-hover:rotate-[-1.5deg] sm:rounded-[18px] sm:border-[3.5px]">
          <div className="flex justify-center bg-[#161815] py-0.5 sm:py-1">
            <span className="h-0.5 w-3.5 rounded-full bg-white/30 sm:h-1 sm:w-5" />
          </div>
          <div className="aspect-[9/16] w-full overflow-hidden rounded-b-[7px] bg-white sm:rounded-b-[13px]">
            <img
              src={mobileSrc}
              alt={`${project.title} mobile mockup`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-105"
            />
          </div>
        </div>
      )}

      {project.liveUrl && (
        <span className="absolute bottom-3 left-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-obsidian/95 px-2 py-0.5 text-[8px] font-semibold text-surface shadow-md transition-colors group-hover:bg-lime group-hover:text-ink sm:bottom-4 sm:left-4 sm:px-3 sm:py-1 sm:text-[10px]">
          <span>{project.title.split(' ')[0]}</span>
          <ArrowUpRight className="h-2.5 w-2.5" />
        </span>
      )}
    </>
  );

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group relative w-full pb-2.5 pr-1.5 sm:pb-4 sm:pr-3"
    >
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="VIEW"
          aria-label={`Visit ${project.title} live website`}
          className="relative block"
        >
          {tileContent}
        </a>
      ) : (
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
          aria-label={`Open ${project.title} desktop and mobile preview`}
          className="relative"
        >
          {tileContent}
        </div>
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
  const stampRotate = useTransform(scrollYProgress, [0, 1], [-20, 24]);
  const containerY = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -16]);

  const zypher = PROJECTS[0];
  const plotwise = PROJECTS[1];
  const innovax = PROJECTS[2];
  const velnovax = PROJECTS[3];
  const spylt = PROJECTS[4];
  const mentora = PROJECTS[5];
  const collabEditor = PROJECTS[6];

  const upColumnItems = [
    { project: zypher, imageOverride: zypher?.gallery?.[0]?.src },
    { project: innovax },
    { project: plotwise },
    { project: collabEditor },
  ].filter((item) => item.project);

  const downColumnItems = [
    { project: velnovax },
    { project: mentora },
    { project: spylt },
    { project: zypher, imageOverride: zypher?.gallery?.[3]?.src },
  ].filter((item) => item.project);

  const renderColumnTrack = (items, keyPrefix) =>
    [...items, ...items].map((item, idx) => (
      <VerticalProjectDuoTile
        key={`${keyPrefix}-${item.project.id}-${idx}`}
        project={item.project}
        imageOverride={item.imageOverride}
        onSelectProject={onSelectProject}
      />
    ));

  return (
    <section ref={sectionRef} className="bg-canvas py-6 sm:py-10">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <motion.div
          style={{ y: containerY }}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="marquee-pause lime-showcase-gradient relative h-[430px] overflow-hidden rounded-[26px] px-3 shadow-card sm:h-[530px] sm:rounded-[32px] sm:px-7 lg:h-[580px]"
        >
          <div className="grid h-full grid-cols-2 gap-3 sm:gap-6">
            <div className="h-full overflow-hidden">
              <div className="animate-marquee-up gap-3 pb-3 sm:gap-6 sm:pb-6">
                {renderColumnTrack(upColumnItems, 'up')}
              </div>
            </div>

            <div className="h-full overflow-hidden">
              <div className="animate-marquee-down gap-3 pb-3 sm:gap-6 sm:pb-6">
                {renderColumnTrack(downColumnItems, 'down')}
              </div>
            </div>
          </div>

          {/* Lightweight GPU top/bottom edge fade strips replacing full-grid mask-image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#A9F432]/90 to-transparent sm:h-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#99E924]/90 to-transparent sm:h-14"
          />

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
            className="hidden md:flex absolute left-1/2 top-1/2 z-20 h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-ink/10 bg-surface text-center shadow-xl"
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
