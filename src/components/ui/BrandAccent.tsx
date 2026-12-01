import type { ReactNode } from "react";

// Aksen garis khas Skena (navy, kuning, pink).
// Semua motif dibuat "keluar" dari tepi kiri/atas gambar. Untuk menempel di tepi KANAN layar,
// cerminkan dengan class -scale-x-100.

export type AccentVariant =
  | "wave"
  | "dash"
  | "swoosh"
  | "arcs"
  | "ribbon"
  | "rings"
  | "zigzag"
  | "loop"
  | "slash"
  | "dots"
  | "stack"
  | "chevron"
  | "bubbles"
  | "steps"
  | "cross"
  | "spiral"
  | "burst";

type BrandAccentProps = {
  variant?: AccentVariant;
  className?: string;
  // Di background gelap, garis navy diganti putih supaya tetap terlihat
  onDark?: boolean;
};

const viewBoxes: Record<AccentVariant, string> = {
  wave: "0 0 420 260",
  dash: "0 0 120 170",
  swoosh: "0 0 300 230",
  arcs: "0 0 200 200",
  ribbon: "0 0 320 200",
  rings: "0 0 220 220",
  zigzag: "0 0 300 170",
  loop: "0 0 300 230",
  slash: "0 0 240 220",
  dots: "0 0 156 156",
  stack: "0 0 300 240",
  chevron: "0 0 280 260",
  bubbles: "0 0 300 260",
  steps: "0 0 280 240",
  cross: "0 0 240 220",
  spiral: "0 0 200 200",
  burst: "0 0 300 260",
};

export default function BrandAccent({
  variant = "wave",
  className = "",
  onDark = false,
}: BrandAccentProps) {
  const navy = onDark ? "stroke-white/90" : "stroke-skena-navy";
  const navyFill = onDark ? "fill-white/90" : "fill-skena-navy";

  const shapes: Record<AccentVariant, ReactNode> = {
    wave: (
      <>
        <path
          d="M175 235 C 215 130, 320 70, 440 72"
          strokeWidth="30"
          className="stroke-skena-yellow"
        />
        <path d="M245 232 C 295 190, 350 165, 440 160" strokeWidth="30" className={navy} />
        <path d="M300 128 C 340 110, 375 104, 400 104" strokeWidth="30" className={navy} />
        <path d="M168 236 L 200 214" strokeWidth="30" className={navy} />
        <circle cx="392" cy="196" r="15" className={navyFill} />
        <path d="M98 240 L 128 226" strokeWidth="30" className="stroke-skena-pink" />
      </>
    ),
    dash: (
      <>
        <path d="M-30 0 L 30 60" strokeWidth="18" className="stroke-skena-yellow" />
        <path d="M-30 40 L 70 140" strokeWidth="18" className={navy} />
        <path d="M-30 100 L 20 150" strokeWidth="18" className="stroke-skena-pink" />
      </>
    ),
    swoosh: (
      <>
        <path d="M-20 28 L 62 56" strokeWidth="26" className="stroke-skena-yellow" />
        <path
          d="M-40 90 C 60 104, 130 175, 205 172 C 245 170, 262 140, 265 112"
          strokeWidth="26"
          className={navy}
        />
        <path d="M-20 150 L 60 186" strokeWidth="26" className="stroke-skena-pink" />
        <path
          d="M-30 212 C 60 198, 140 198, 190 206"
          strokeWidth="26"
          className="stroke-skena-yellow"
        />
      </>
    ),
    arcs: (
      <>
        <path d="M0 170 A 170 170 0 0 1 170 0" strokeWidth="20" className={navy} />
        <path d="M0 118 A 118 118 0 0 1 118 0" strokeWidth="20" className="stroke-skena-yellow" />
        <path d="M0 66 A 66 66 0 0 1 66 0" strokeWidth="20" className="stroke-skena-pink" />
      </>
    ),
    stack: (
      <>
        <path d="M-30 45 H200" strokeWidth="30" className={navy} />
        <path d="M-30 120 H140" strokeWidth="30" className="stroke-skena-pink" />
        <path d="M-30 195 H250" strokeWidth="30" className="stroke-skena-yellow" />
        <circle cx="200" cy="120" r="15" className={navyFill} />
      </>
    ),
    chevron: (
      <>
        <path d="M-30 30 L90 130 L-30 230" strokeWidth="30" className={navy} />
        <path d="M50 30 L170 130 L50 230" strokeWidth="30" className="stroke-skena-pink" />
        <circle cx="240" cy="130" r="18" className="fill-skena-yellow" />
      </>
    ),
    bubbles: (
      <>
        <circle cx="20" cy="140" r="95" className={navyFill} />
        <circle cx="175" cy="60" r="42" className="fill-skena-pink" />
        <circle cx="200" cy="200" r="30" className="fill-skena-yellow" />
        <circle cx="262" cy="125" r="18" strokeWidth="10" className={navy} />
      </>
    ),
    steps: (
      <>
        <path d="M-30 215 H60 V150 H140 V85 H220 V25" strokeWidth="26" className={navy} />
        <path d="M-30 150 H10" strokeWidth="26" className="stroke-skena-pink" />
        <circle cx="250" cy="150" r="16" className="fill-skena-yellow" />
        <path d="M170 210 H240" strokeWidth="26" className="stroke-skena-pink" />
      </>
    ),
    cross: (
      <>
        <path d="M70 40 V160 M10 100 H130" strokeWidth="28" className={navy} />
        <path d="M180 20 V80 M150 50 H210" strokeWidth="18" className="stroke-skena-pink" />
        <path d="M190 150 V200 M165 175 H215" strokeWidth="16" className="stroke-skena-yellow" />
      </>
    ),
    spiral: (
      <>
        <path
          d="M100 100 a12 12 0 1 1 -24 0 a28 28 0 1 1 56 0 a44 44 0 1 1 -88 0 a60 60 0 1 1 120 0"
          strokeWidth="12"
          className={navy}
        />
        <circle cx="178" cy="40" r="10" className="fill-skena-yellow" />
        <circle cx="30" cy="175" r="8" className="fill-skena-pink" />
      </>
    ),
    burst: (
      <>
        {/* Garis memancar dari tepi kiri, seperti sinar */}
        <path d="M70 130 L250 130" strokeWidth="24" className={navy} />
        <path d="M70 110 L200 20" strokeWidth="24" className="stroke-skena-pink" />
        <path d="M70 150 L200 240" strokeWidth="24" className="stroke-skena-yellow" />
        <path d="M60 95 L95 15" strokeWidth="18" className={navy} />
        <path d="M60 165 L95 245" strokeWidth="18" className="stroke-skena-pink" />
        <circle cx="10" cy="130" r="62" className="fill-skena-yellow" />
        <circle cx="10" cy="130" r="30" className={navyFill} />
      </>
    ),
    dots: (
      <>
        {Array.from({ length: 36 }, (_, n) => {
          const col = n % 6;
          const row = Math.floor(n / 6);
          const color =
            (col + row) % 7 === 3
              ? "fill-skena-pink"
              : (col * 2 + row) % 5 === 1
                ? "fill-skena-yellow"
                : navyFill;
          return (
            <circle
              key={n}
              cx={13 + col * 26}
              cy={13 + row * 26}
              r="5.5"
              stroke="none"
              className={color}
            />
          );
        })}
      </>
    ),
    slash: (
      <>
        <path d="M-30 150 L 110 12" strokeWidth="24" className={navy} />
        <path d="M-30 205 L 140 36" strokeWidth="24" className="stroke-skena-yellow" />
        <path d="M60 192 L 112 140" strokeWidth="24" className="stroke-skena-pink" />
        <circle cx="172" cy="62" r="13" className={navyFill} />
      </>
    ),
    ribbon: (
      <>
        <path
          d="M-30 60 C 60 20, 120 140, 220 100 C 255 86, 280 70, 296 50"
          strokeWidth="24"
          className={navy}
        />
        <path
          d="M-30 110 C 60 70, 120 190, 200 160"
          strokeWidth="24"
          className="stroke-skena-yellow"
        />
        <circle cx="272" cy="132" r="13" className="fill-skena-pink" />
      </>
    ),
    rings: (
      <>
        <path d="M-20 30 A 80 80 0 0 1 -20 190" strokeWidth="20" className={navy} />
        <path d="M-20 70 A 40 40 0 0 1 -20 150" strokeWidth="20" className="stroke-skena-yellow" />
        <path d="M120 40 L 160 80" strokeWidth="20" className="stroke-skena-pink" />
        <circle cx="150" cy="170" r="12" className={navyFill} />
      </>
    ),
    zigzag: (
      <>
        <path d="M-30 120 L 40 50 L 100 110 L 160 50 L 220 110" strokeWidth="22" className={navy} />
        <path d="M-30 40 L 30 20" strokeWidth="22" className="stroke-skena-yellow" />
        <circle cx="262" cy="64" r="13" className="fill-skena-pink" />
        <path d="M120 150 L 180 150" strokeWidth="22" className="stroke-skena-yellow" />
      </>
    ),
    loop: (
      <>
        <path
          d="M-30 170 C 60 170, 120 60, 170 70 C 230 80, 210 160, 160 150 C 110 140, 150 40, 290 30"
          strokeWidth="22"
          className={navy}
        />
        <path d="M-20 210 L 70 196" strokeWidth="22" className="stroke-skena-pink" />
        <path d="M220 190 L 270 170" strokeWidth="22" className="stroke-skena-yellow" />
      </>
    ),
  };

  return (
    <svg
      viewBox={viewBoxes[variant]}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {shapes[variant]}
    </svg>
  );
}
