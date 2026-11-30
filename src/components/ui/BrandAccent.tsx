import type { ReactNode } from "react";

// Aksen garis khas Skena (navy, kuning, pink).
// Semua motif dibuat "keluar" dari tepi kiri/atas gambar. Untuk menempel di tepi KANAN layar,
// cerminkan dengan class -scale-x-100.

export type AccentVariant =
  "wave" | "dash" | "swoosh" | "arcs" | "ribbon" | "rings" | "zigzag" | "loop" | "slash" | "dots";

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
