import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Globe,
  QrCode,
  Users,
  Workflow,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { DesktopMonitorMockup } from './DeviceMockup';

function BrowserChrome({ domain }) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b border-black/8 bg-white px-3 py-1.5 text-black/50">
      <div className="flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/20" />
      </div>
      <div className="flex items-center gap-1 rounded-full bg-black/[0.04] px-2.5 py-0.5 font-mono text-[8.5px] text-black/60">
        <Globe className="h-2.5 w-2.5" />
        <span className="max-w-[175px] truncate">{domain}</span>
      </div>
      <span className="w-6" />
    </div>
  );
}

export default function ProjectVisual({ type, compact = false }) {
  const [qrPalette, setQrPalette] = useState(0);
  const project = PROJECTS.find((p) => p.visualType === type);

  if (project?.desktopImage) {
    return (
      <DesktopMonitorMockup
        desktopImage={project.desktopImage}
        mobileImage={project.mobileImage}
        mobileCropCenter={project.mobileCropCenter}
        domain={project.domainLabel}
        title={project.title}
        compact={compact}
      />
    );
  }

  if (type === 'mentora') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F2F3EF] via-[#EAECE6] to-[#E2E5DC] p-3 sm:p-5">
        <div className="flex w-[90%] flex-col items-center transition-transform duration-700 ease-editorial group-hover:scale-[1.02]">
          <div className="w-full overflow-hidden rounded-t-[11px] border-[4px] border-[#1D1F1C] bg-[#F7F9F7] text-[#17201C] shadow-[0_18px_36px_-12px_rgba(22,24,21,0.35)] sm:border-[5px]">
            <BrowserChrome domain="mentora-aqzh.vercel.app" />
            <div className="flex flex-col justify-between p-3.5 sm:p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1C6B4A]" />
                  <span className="text-[11px] font-bold tracking-tight">Mentora</span>
                </div>
                <span className="rounded-full bg-[#E3F2EA] px-2 py-0.5 text-[8.5px] font-semibold text-[#1C6B4A]">
                  Mentor Hub
                </span>
              </div>

              <div className="my-2.5 grid grid-cols-12 gap-2">
                <div className="col-span-7 rounded-lg border border-black/8 bg-white p-2.5 shadow-sm">
                  <div className="text-[8px] font-medium uppercase tracking-[0.08em] text-[#5B6861]">
                    1:1 Guidance
                  </div>
                  <div className="mt-0.5 text-xs font-semibold leading-tight text-[#17201C]">
                    Find Your Right Mentor
                  </div>
                  <div className="mt-2 flex items-center gap-1">
                    <span className="rounded-full bg-[#1C6B4A] px-2 py-0.5 text-[8px] font-medium text-white">
                      Book Session
                    </span>
                    <span className="rounded-full bg-[#EDF2EF] px-2 py-0.5 text-[8px] text-[#35423B]">
                      Roadmaps
                    </span>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between rounded-lg bg-[#162921] p-2.5 text-white">
                  <div className="flex items-center justify-between text-[8px] text-emerald-300">
                    <span>Next Slot</span>
                    <Calendar className="h-2.5 w-2.5" />
                  </div>
                  <div className="text-[10.5px] font-semibold">Design Review</div>
                  <div className="font-mono text-[8px] text-white/65">45 min · Live</div>
                </div>
              </div>
            </div>
          </div>
          <div className="h-2.5 w-full rounded-b-[6px] bg-gradient-to-b from-[#2A2D28] to-[#1D1F1C]" />
          <div className="h-2.5 w-6 bg-gradient-to-b from-[#B9BCB5] to-[#D4D6D0]" />
          <div className="h-1 w-16 rounded-full bg-[#B8BBB4]" />
        </div>
      </div>
    );
  }

  if (type === 'editor') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5F6F3] text-ink ${compact ? 'p-4' : 'p-5 sm:p-6'
          }`}
      >
        <div className="flex items-center justify-between border-b border-ink/8 pb-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            <Users className="h-3.5 w-3.5 text-ink" />
            <span>Live Session · 2 Peers</span>
          </div>
          <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[9px] font-semibold text-ink">
            Socket.IO
          </span>
        </div>

        <div className="my-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-8 rounded-xl border border-ink/8 bg-surface p-3 font-mono text-[10px] leading-relaxed shadow-sm">
            <div className="text-muted">01 socket.on(&apos;room:sync&apos;, (patch) =&gt; {'{'}</div>
            <div className="pl-3 text-ink">02 &nbsp;applyDelta(docBuffer, patch);</div>
            <div className="pl-3 text-ink">03 &nbsp;emitCursors(roomId);</div>
            <div className="text-muted">04 {'}'});</div>
          </div>

          <div className="col-span-4 flex flex-col justify-between rounded-xl bg-obsidian p-3 font-mono text-[9px] text-surface">
            <span className="uppercase tracking-[0.1em] text-lime">Output</span>
            <div className="text-[11px] font-medium text-white">142ms</div>
            <span className="text-white/50">Synced</span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
          <span>Shared Editor &amp; Execution</span>
          <span>MERN Stack</span>
        </div>
      </div>
    );
  }

  if (type === 'automation') {
    const stages = [
      { step: '01', title: 'Discover', desc: 'Product curation' },
      { step: '02', title: 'Generate', desc: 'AI pin copy' },
      { step: '03', title: 'Schedule', desc: 'Smart queue' },
    ];

    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F8F9F6] text-ink ${compact ? 'p-4' : 'p-5 sm:p-6'
          }`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Workflow className="h-3.5 w-3.5 text-ink" />
            Affiliate Pipeline
          </span>
          <span className="rounded-full bg-lime/35 px-2 py-0.5 text-[9px] font-semibold text-ink">
            AI SaaS
          </span>
        </div>

        <div className="my-4 grid grid-cols-3 gap-2">
          {stages.map((stage, idx) => (
            <div
              key={stage.step}
              className={`rounded-xl border p-2.5 ${idx === 1
                  ? 'border-[#8CE319] bg-lime/20'
                  : 'border-ink/8 bg-surface shadow-sm'
                }`}
            >
              <span className="font-mono text-[9px] text-muted">{stage.step}</span>
              <div className="mt-1 text-xs font-semibold text-ink">{stage.title}</div>
              <div className="mt-0.5 text-[10px] text-muted">{stage.desc}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-ink/8 pt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
          <span>Pinterest Automation Flow</span>
          <span className="inline-flex items-center gap-1 text-ink">
            MERN + AI <ArrowRight className="h-2.5 w-2.5" />
          </span>
        </div>
      </div>
    );
  }

  // qrcode
  const palettes = [
    { name: 'Charcoal', bg: '#F4F5F3', fg: '#161815' },
    { name: 'Lime', bg: '#1C1E1B', fg: '#A4F02B' },
    { name: 'Slate', bg: '#FFFFFF', fg: '#394034' },
  ];
  const pal = palettes[qrPalette];
  const matrix = [
    1, 1, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 1, 1,
    0, 1, 0, 1, 0, 1, 0,
    1, 1, 1, 1, 0, 1, 1,
    1, 0, 1, 0, 1, 0, 1,
    1, 1, 1, 0, 1, 1, 1,
  ];

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5F6F3] text-ink ${compact ? 'p-4' : 'p-5 sm:p-6'
        }`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <QrCode className="h-3.5 w-3.5 text-ink" />
          Custom QR Studio
        </span>
        <span>{pal.name}</span>
      </div>

      <div className="my-3 flex items-center justify-between gap-4">
        <div
          className="grid grid-cols-7 gap-1 rounded-xl border border-ink/10 p-2.5 transition-colors duration-300"
          style={{ backgroundColor: pal.bg }}
          aria-hidden="true"
        >
          {matrix.map((cell, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-[2px] transition-colors duration-300"
              style={{ backgroundColor: cell ? pal.fg : 'transparent' }}
            />
          ))}
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            Palette Preset
          </span>
          <div className="flex flex-wrap gap-1.5">
            {palettes.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setQrPalette(idx);
                }}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${qrPalette === idx
                    ? 'border-ink bg-ink text-surface'
                    : 'border-ink/15 bg-surface text-ink hover:border-ink/40'
                  }`}
              >
                {qrPalette === idx && <Check className="h-2.5 w-2.5" />}
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-ink/8 pt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
        <span>Accessible Contrast Utility</span>
        <span>React</span>
      </div>
    </div>
  );
}
