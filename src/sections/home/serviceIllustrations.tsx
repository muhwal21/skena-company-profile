import type { ReactNode } from "react";

// Ilustrasi header tiap kartu layanan (dibuat dengan div + Tailwind, bukan gambar)
export const serviceIllustrations: Record<string, ReactNode> = {
  branding: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-blue-100 via-sky-200 to-indigo-200 p-3">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-sm font-bold text-slate-800 shadow-sm">
          ♥
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-sm font-bold text-slate-800 shadow-sm">
          💬
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-sm font-bold text-slate-800 shadow-sm">
          👍
        </div>
      </div>
      <div className="flex h-16 items-end justify-between gap-1.5 pt-2">
        <div className="h-12 w-1/4 rounded-t-xl bg-blue-600 opacity-90" />
        <div className="h-16 w-1/4 rounded-t-xl bg-indigo-500 opacity-80" />
        <div className="h-8 w-1/4 rounded-t-xl bg-sky-400 opacity-90" />
        <div className="h-14 w-1/4 rounded-t-xl bg-blue-700 opacity-75" />
      </div>
    </div>
  ),
  website: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-amber-300 via-amber-400 to-yellow-500 p-4">
      <div className="flex items-center justify-between">
        <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-white" />
        <div className="h-0.5 w-16 bg-slate-900" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-white" />
        <div className="h-2.5 w-2.5 bg-slate-900" />
      </div>
      <div className="flex items-center justify-between pr-4 pl-6">
        <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-slate-900" />
        <div className="h-0.5 w-20 bg-slate-900" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-white" />
      </div>
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-2.5 bg-slate-900" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-white" />
        <div className="h-0.5 w-14 bg-slate-900" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-white" />
      </div>
    </div>
  ),
  social: (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-linear-to-b from-sky-100 via-blue-50 to-indigo-100 p-2">
      <div className="flex w-full flex-col items-center gap-1.5 py-1">
        <div className="h-2 w-10 rounded-full bg-blue-500 opacity-60" />
        <div className="h-2.5 w-16 rounded-full bg-blue-600 opacity-70" />
        <div className="h-3 w-24 rounded-full bg-blue-600 opacity-80" />
        <div className="h-3.5 w-32 rounded-full bg-blue-700 opacity-90" />
        <div className="h-4 w-44 rounded-full bg-blue-700" />
      </div>
    </div>
  ),
  video: (
    <div className="relative grid h-36 w-full grid-cols-2 gap-2 overflow-hidden rounded-xl bg-linear-to-br from-teal-50 via-emerald-100 to-indigo-100 p-3">
      <div className="flex h-full w-full items-center justify-center rounded-full bg-emerald-300/80">
        <div className="h-7 w-7 rounded-full bg-emerald-400" />
      </div>
      <div className="h-full w-full rounded-tr-full bg-indigo-300/80" />
      <div className="h-full w-full rounded-bl-full bg-indigo-300/80" />
      <div className="h-full w-full rounded-br-full bg-teal-400/80" />
    </div>
  ),
  kol: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-violet-100 via-purple-200 to-fuchsia-200 p-3">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-violet-700">
          @creator
        </span>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-xs font-bold text-violet-700 shadow-sm">
          ★
        </div>
      </div>
      <div className="flex items-center justify-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-violet-600 text-xs font-bold text-white">
          KOL
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-fuchsia-600 text-xs font-bold text-white">
          TALENT
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-xs font-bold text-white">
          CREW
        </div>
      </div>
    </div>
  ),
  event: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-orange-100 via-amber-200 to-rose-200 p-3">
      <div className="flex items-center justify-between">
        <div className="h-6 w-6 rotate-12 transform rounded bg-orange-500/80" />
        <div className="h-4 w-4 rounded-full bg-rose-500" />
        <div className="h-6 w-6 -rotate-12 transform rounded bg-amber-500/80" />
      </div>
      <div className="flex h-8 items-center justify-around rounded-lg bg-white/70 px-2">
        <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase">Stage</span>
        <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase">
          Lighting
        </span>
        <span className="text-[10px] font-bold tracking-wider text-slate-800 uppercase">
          Activation
        </span>
      </div>
    </div>
  ),
  digital: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-cyan-100 via-teal-200 to-emerald-200 p-3">
      <div className="flex items-center justify-between">
        <span className="rounded bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-teal-300">
          &lt;AR / AI&gt;
        </span>
        <div className="h-3 w-3 animate-pulse rounded-full bg-teal-500" />
      </div>
      <div className="flex w-full items-center justify-center gap-2">
        <div className="flex h-14 w-12 items-center justify-center rounded-lg border-2 border-dashed border-teal-700 text-xs font-bold text-teal-800">
          FILTER
        </div>
        <div className="flex h-16 w-14 items-center justify-center rounded-xl bg-teal-600 text-xs font-bold text-white shadow">
          3D ASSET
        </div>
        <div className="flex h-14 w-12 items-center justify-center rounded-lg border-2 border-dashed border-teal-700 text-xs font-bold text-teal-800">
          EFFECT
        </div>
      </div>
    </div>
  ),
  documentation: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-rose-100 via-pink-200 to-red-200 p-3">
      <div className="flex items-center justify-between">
        <span className="h-3 w-3 rounded-full bg-red-600"></span>
        <div className="rounded bg-white/80 px-2 py-0.5 text-xs font-bold text-rose-700">
          4K RAW
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-rose-500 bg-white/50">
          <div className="h-8 w-8 rounded-full bg-rose-600" />
        </div>
      </div>
    </div>
  ),
  collaboration: (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-emerald-100 via-teal-200 to-cyan-200 p-4">
      <div className="h-16 w-16 rounded-full bg-emerald-500/80" />
      <div className="-ml-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary/80 text-2xl font-bold text-white">
        +
      </div>
      <div className="-ml-5 h-16 w-16 rounded-full bg-secondary/90" />
      <div className="absolute right-3 bottom-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold text-slate-800">
        PARTNER
      </div>
    </div>
  ),
};
