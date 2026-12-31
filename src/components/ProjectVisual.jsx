import { useState } from 'react';
import {
  ArrowRight,
  Check,
  QrCode,
  Users,
  Workflow,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { DesktopMonitorMockup } from './DeviceMockup';

export default function ProjectVisual({ type, compact = false }) {
  const [qrPalette, setQrPalette] = useState(0);
  const project = PROJECTS.find((p) => p.visualType === type);

  if (project?.desktopImage) {
    return (
      <DesktopMonitorMockup
        desktopImage={project.desktopImage}
        mobileImage={project.mobileImage}
        domain={project.domainLabel}
        title={project.title}
        compact={compact}
      />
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
