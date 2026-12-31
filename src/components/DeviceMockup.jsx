export function DesktopMonitorMockup({
  desktopImage,
  mobileImage,
  title,
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F5F1] via-[#ECEEE8] to-[#E1E5DB] px-3 py-3.5 sm:px-5 sm:py-4">
      {/* Soft lime aura behind studio monitor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/25 blur-2xl transition-all duration-500 group-hover:bg-lime/45"
      />

      {/* Realistic Studio Display / iMac Monitor */}
      <div
        className={`relative z-10 flex flex-col items-center transition-transform duration-700 ease-editorial group-hover:scale-[1.02] ${mobileImage ? 'w-[80%] -translate-x-[6%]' : 'w-[88%]'
          }`}
      >
        {/* Top Bezel + Full-Bleed Screen */}
        <div className="w-full overflow-hidden rounded-t-[11px] border-[4px] border-b-0 border-[#1A1C19] bg-[#161815] shadow-[0_22px_44px_-14px_rgba(22,24,21,0.34)] sm:rounded-t-[13px] sm:border-[5px] sm:border-b-0">
          {/* Minimal camera bezel strip */}
          <div className="flex h-2 items-center justify-center bg-[#1A1C19]">
            <span className="h-1 w-1 rounded-full bg-white/25" />
          </div>

          {/* Exact 16:10 Website Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
            <img
              src={desktopImage}
              alt={`${title} desktop monitor mockup`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.025]"
            />
          </div>
        </div>

        {/* Brushed Aluminum Monitor Chin + Tapered Stand */}
        <div className="flex h-3 w-full items-center justify-center rounded-b-[8px] border-t border-black/10 bg-gradient-to-b from-[#DFE2DC] to-[#C8CCC5] shadow-sm sm:h-3.5">
          <span className="h-1 w-1 rounded-full bg-[#7B7F78]/50" />
        </div>
        <div
          className="h-4 w-12 bg-gradient-to-b from-[#B3B6AF] via-[#D6D9D3] to-[#C0C3BC] shadow-inner"
          style={{ clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)' }}
        />
        <div className="h-1.5 w-28 rounded-full bg-gradient-to-r from-[#B8BBB4] via-[#E5E7E1] to-[#B8BBB4] shadow-sm" />
      </div>

      {/* Overlapping Smartphone / Widget Mockup */}
      {mobileImage && (
        <div className="absolute right-3 bottom-3 z-20 w-[23%] min-w-[74px] max-w-[100px] overflow-hidden rounded-[15px] border-[3.5px] border-[#1A1C19] bg-[#161815] shadow-[0_20px_36px_-10px_rgba(22,24,21,0.48)] transition-transform duration-500 ease-editorial group-hover:-translate-y-2 group-hover:rotate-[-1.5deg] sm:right-5 sm:bottom-3.5 sm:rounded-[17px]">
          <div className="flex justify-center bg-[#161815] py-1">
            <span className="h-1 w-5 rounded-full bg-white/25" />
          </div>
          <div className="aspect-[9/16] w-full overflow-hidden rounded-b-[11px] bg-white">
            <img
              src={mobileImage}
              alt={`${title} mobile mockup`}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
