import { PROFILE } from '../data/profile';
import { RevealLine } from './AnimatedText';

const FOOTER_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="overflow-hidden bg-canvas pt-6 text-ink">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.id);
              }}
              className="text-xs font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <span className="text-xs text-muted">
          &copy; {year} {PROFILE.fullName}. All rights reserved.
        </span>
      </div>

      {/* Massive Full-Bleed Cropped Serif Italic Wordmark with Masked Slide-Up */}
      <div
        aria-hidden="true"
        className="mt-6 select-none overflow-hidden px-2 text-center sm:mt-8"
      >
        <RevealLine delay={0.1}>
          <div className="-mb-[0.17em] whitespace-nowrap font-serif text-[clamp(3.6rem,15.2vw,14rem)] italic leading-[0.86] tracking-tight text-ink">
            {PROFILE.fullName}
          </div>
        </RevealLine>
      </div>
    </footer>
  );
}
