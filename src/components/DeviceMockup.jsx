import { Globe } from 'lucide-react';

export function DesktopMonitorMockup({
  desktopImage,
  mobileImage,
  mobileCropCenter = false,
  domain,
  title,
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F5F1] via-[#ECEEE8] to-[#E2E6DC] px-4 py-4 sm:px-6 sm:py-5">
      {/* Subtle lime glow behind monitor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/25 blur-2xl transition-all duration-500 group-hover:bg-lime/45"
      />

      {/* Realistic Studio Display Monitor */}
      <div
        className={`relative z-10 flex flex-col items-center transition-transform duration-700 ease-editorial group-hover:scale-[1.02] ${mobileImage ? 'w-[79%] -translate-x-[6%]' : 'w-[86%]'
          }`}
      >
        {/* Outer Metal Frame + Dark Glass Bezel */}
        <div className="w-full overflow-hidden rounded-t-[10px] border-[4px] border-[#1A1C19] bg-[#161815] shadow-[0_20px_40px_-14px_rgba(22,24,21,0.36)] sm:rounded-t-[12px] sm:border-[5px]">
          {/* Browser Address Strip inside Monitor */}
          <div className="flex items-center justify-between border-b border-black/8 bg-[#F9FAF8] px-2.5 py-1">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F56]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#27C93F]" />
            </div>
            <div className="flex items-center gap-1 rounded-full bg-black/[0.045] px-2 py-0.5 font-mono text-[7.5px] text-black/60">
              <Globe className="h-2 w-2" />
              <span className="max-w-[140px] truncate">{domain}</span>
            </div>
            <span className="w-4" aria-hidden="true" />
          </div>

          {/* Exact 16:10 Screen Viewport matching 1440x900 captures */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
            <img
              src={desktopImage}
              alt={`${title} desktop monitor preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Slim Aluminum Monitor Chin + Neck + Stand Base */}
        <div className="flex h-2.5 w-full items-center justify-center rounded-b-[7px] bg-gradient-to-b from-[#2A2D28] to-[#1A1C19]">
          <span className="h-0.5 w-3 rounded-full bg-white/20" />
        </div>
        <div className="h-3.5 w-8 bg-gradient-to-b from-[#A8ABA4] via-[#CFD2CC] to-[#B7BAB3] shadow-inner" />
        <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-[#AEB1AA] via-[#E4E6E0] to-[#AEB1AA] shadow-sm" />
      </div>

      {/* Overlapping Mobile Smartphone Mockup */}
      {mobileImage && (
        <div className="absolute right-3 bottom-3 z-20 w-[21%] min-w-[68px] max-w-[92px] overflow-hidden rounded-[13px] border-[3px] border-[#1A1C19] bg-[#161815] shadow-[0_18px_32px_-8px_rgba(22,24,21,0.45)] transition-transform duration-500 ease-editorial group-hover:-translate-y-2 group-hover:rotate-[-1.5deg] sm:right-5 sm:bottom-4 sm:rounded-[15px]">
          <div className="flex justify-center bg-white pt-1 pb-0.5">
            <span className="h-1 w-5 rounded-full bg-[#1A1C19]/85" />
          </div>
          <div className="aspect-[9/17] w-full overflow-hidden bg-white">
            <img
              src={mobileImage}
              alt={`${title} mobile preview`}
              loading="lazy"
              className={`h-full w-full object-cover ${
                mobileCropCenter ? 'object-center scale-110' : 'object-top'
              }`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
