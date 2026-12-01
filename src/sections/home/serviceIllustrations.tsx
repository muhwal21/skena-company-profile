import type { ReactNode } from "react";

// Ilustrasi header tiap kartu layanan (dibuat dengan div + Tailwind, bukan gambar)
export const serviceIllustrations: Record<string, ReactNode> = {
  branding: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-skena-navy/10 via-skena-navy/20 to-skena-navy/30 p-3">
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-full bg-skena-navy shadow-sm" />
        <div className="h-7 w-7 rounded-full bg-skena-pink shadow-sm" />
        <div className="h-7 w-7 rounded-full bg-skena-yellow shadow-sm" />
      </div>
      <div className="flex h-16 items-end justify-between gap-1.5 pt-2">
        <div className="h-12 w-1/4 rounded-t-xl bg-skena-navy opacity-90" />
        <div className="h-16 w-1/4 rounded-t-xl bg-skena-navy/85 opacity-80" />
        <div className="h-8 w-1/4 rounded-t-xl bg-skena-navy/70 opacity-90" />
        <div className="h-14 w-1/4 rounded-t-xl bg-skena-navy opacity-75" />
      </div>
    </div>
  ),
  website: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-skena-yellow via-skena-yellow to-skena-yellow/90 p-4">
      <div className="flex items-center justify-between">
        <div className="h-3.5 w-3.5 rounded-full border-2 border-skena-navy bg-white" />
        <div className="h-0.5 w-16 bg-skena-navy" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-skena-navy bg-white" />
        <div className="h-2.5 w-2.5 bg-skena-navy" />
      </div>
      <div className="flex items-center justify-between pr-4 pl-6">
        <div className="h-3.5 w-3.5 rounded-full border-2 border-skena-navy bg-skena-navy" />
        <div className="h-0.5 w-20 bg-skena-navy" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-skena-navy bg-white" />
      </div>
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-2.5 bg-skena-navy" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-skena-navy bg-white" />
        <div className="h-0.5 w-14 bg-skena-navy" />
        <div className="h-3.5 w-3.5 rounded-full border-2 border-skena-navy bg-white" />
      </div>
    </div>
  ),
  social: (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-linear-to-b from-skena-navy/10 via-skena-navy/20 to-skena-navy/30 p-2">
      <div className="flex w-full flex-col items-center gap-1.5 py-1">
        <div className="h-2 w-10 rounded-full bg-skena-navy/85 opacity-60" />
        <div className="h-2.5 w-16 rounded-full bg-skena-navy opacity-70" />
        <div className="h-3 w-24 rounded-full bg-skena-navy opacity-80" />
        <div className="h-3.5 w-32 rounded-full bg-skena-navy opacity-90" />
        <div className="h-4 w-44 rounded-full bg-skena-navy" />
      </div>
    </div>
  ),
  video: (
    <div className="relative grid h-36 w-full grid-cols-2 gap-2 overflow-hidden rounded-xl bg-linear-to-br from-skena-navy/10 via-skena-yellow/20 to-skena-navy/30 p-3">
      <div className="flex h-full w-full items-center justify-center rounded-full bg-skena-yellow/80">
        <div className="h-7 w-7 rounded-full bg-skena-yellow/70" />
      </div>
      <div className="h-full w-full rounded-tr-full bg-skena-navy/80" />
      <div className="h-full w-full rounded-bl-full bg-skena-navy/80" />
      <div className="h-full w-full rounded-br-full bg-skena-navy/80" />
    </div>
  ),
  kol: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-skena-navy/10 via-skena-navy/20 to-skena-pink/30 p-3">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-skena-navy">
          @creator
        </span>
        <div className="h-6 w-6 rounded-full bg-skena-pink shadow-sm" />
      </div>
      <div className="flex items-center justify-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-skena-navy text-xs font-bold text-white">
          KOL
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-skena-pink text-xs font-bold text-white">
          TALENT
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-skena-navy text-xs font-bold text-white">
          CREW
        </div>
      </div>
    </div>
  ),
  event: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-skena-pink/10 via-skena-yellow/20 to-skena-pink/30 p-3">
      <div className="flex items-center justify-between">
        <div className="h-6 w-6 rotate-12 transform rounded bg-skena-pink/80" />
        <div className="h-4 w-4 rounded-full bg-skena-pink/85" />
        <div className="h-6 w-6 -rotate-12 transform rounded bg-skena-yellow/80" />
      </div>
      <div className="flex h-8 items-center justify-around rounded-lg bg-white/70 px-2">
        <span className="text-[10px] font-bold tracking-wider text-skena-navy uppercase">
          Stage
        </span>
        <span className="text-[10px] font-bold tracking-wider text-skena-navy uppercase">
          Lighting
        </span>
        <span className="text-[10px] font-bold tracking-wider text-skena-navy uppercase">
          Activation
        </span>
      </div>
    </div>
  ),
  digital: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-skena-navy/10 via-skena-navy/20 to-skena-yellow/30 p-3">
      <div className="flex items-center justify-between">
        <span className="rounded bg-skena-navy px-2.5 py-0.5 font-mono text-[11px] text-skena-yellow">
          &lt;AR / AI&gt;
        </span>
        <div className="h-3 w-3 animate-pulse rounded-full bg-skena-navy/85" />
      </div>
      <div className="flex w-full items-center justify-center gap-2">
        <div className="flex h-14 w-12 items-center justify-center rounded-lg border-2 border-dashed border-skena-navy text-xs font-bold text-skena-navy">
          FILTER
        </div>
        <div className="flex h-16 w-14 items-center justify-center rounded-xl bg-skena-navy text-xs font-bold text-white shadow">
          3D ASSET
        </div>
        <div className="flex h-14 w-12 items-center justify-center rounded-lg border-2 border-dashed border-skena-navy text-xs font-bold text-skena-navy">
          EFFECT
        </div>
      </div>
    </div>
  ),
  documentation: (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-skena-pink/10 via-skena-pink/20 to-skena-pink/30 p-3">
      <div className="flex items-center justify-between">
        <span className="h-3 w-3 rounded-full bg-skena-pink"></span>
        <div className="rounded bg-white/80 px-2 py-0.5 text-xs font-bold text-skena-pink">
          4K RAW
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-skena-pink bg-white/50">
          <div className="h-8 w-8 rounded-full bg-skena-pink" />
        </div>
      </div>
    </div>
  ),
  collaboration: (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-skena-yellow/10 via-skena-navy/20 to-skena-navy/30 p-4">
      <div className="h-16 w-16 rounded-full bg-skena-yellow/80" />
      <div className="-ml-5 flex h-16 w-16 items-center justify-center rounded-full bg-skena-navy text-2xl font-bold text-white">
        +
      </div>
      <div className="-ml-5 h-16 w-16 rounded-full bg-skena-yellow" />
      <div className="absolute right-3 bottom-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold text-skena-navy">
        PARTNER
      </div>
    </div>
  ),
};

// Layanan yang sudah punya gambar ilustrasi (WebP). Layanan lain tetap memakai ilustrasi di atas.
export const serviceImages: Record<string, string> = {
  branding: "/images/services/branding-design.webp",
  website: "/images/services/website-development.webp",
  social: "/images/services/social-media-management.webp",
  kol: "/images/services/kol-influencer-marketing.webp",
  video: "/images/services/video-marketing.webp",
};
