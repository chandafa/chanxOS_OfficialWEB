"use client";

import { useEffect, useState } from "react";

const bootLines = [
  "booting chanx.kernel...",
  "mounting /system, /apps, /workspace",
  "checking containers: 12 online",
  "starting dashboard.service",
  "rendering interface: awwwards.mode=true",
  "status: ready",
];

export default function BootSequence() {
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    const timers = bootLines.map((line, index) =>
      window.setTimeout(() => setVisibleLines((current) => [...current, line]), 450 + index * 430)
    );
    return () => timers.forEach(window.clearTimeout);
  }, []);

  return (
    <div className="scanline rounded-[2rem] border border-[var(--line)] bg-black/[0.55] p-5 font-mono text-sm text-emerald-200 shadow-2xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between border-b border-white/[0.10] pb-3">
        <span className="text-xs uppercase tracking-[0.25em] text-white/[0.35]">boot.sequence</span>
        <span className="rounded-full bg-emerald-300/[0.10] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">live</span>
      </div>
      <div className="space-y-2">
        {visibleLines.map((line) => (
          <p key={line}>
            <span className="text-white/[0.30]">~/chanxos $ </span>
            {line}
          </p>
        ))}
        <p className="inline-flex items-center gap-2 text-white/[0.35]">
          <span>waiting for next module</span>
          <span className="h-4 w-2 animate-pulse bg-emerald-200" />
        </p>
      </div>
    </div>
  );
}
