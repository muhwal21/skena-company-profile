type BrandAccentProps = {
  variant?: "wave" | "swoosh";
  className?: string;
  // Di background gelap, garis navy diganti putih supaya tetap terlihat
  onDark?: boolean;
};

// Aksen garis melengkung khas Skena (navy, kuning, pink)
export default function BrandAccent({
  variant = "wave",
  className = "",
  onDark = false,
}: BrandAccentProps) {
  const navy = onDark ? "stroke-white/90" : "stroke-skena-navy";
  const navyFill = onDark ? "fill-white/90" : "fill-skena-navy";

  if (variant === "swoosh") {
    return (
      <svg
        viewBox="0 0 300 230"
        fill="none"
        strokeLinecap="round"
        aria-hidden="true"
        className={`pointer-events-none ${className}`}
      >
        <path d="M18 38 L 62 54" strokeWidth="26" className="stroke-skena-yellow" />
        <path
          d="M-10 92 C 70 108, 130 175, 205 172 C 245 170, 262 140, 265 112"
          strokeWidth="26"
          className={navy}
        />
        <path d="M22 160 L 62 182" strokeWidth="26" className="stroke-skena-pink" />
        <path
          d="M118 210 C 160 198, 205 198, 232 204"
          strokeWidth="26"
          className="stroke-skena-yellow"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M175 235 C 215 130, 320 70, 440 72"
        strokeWidth="30"
        className="stroke-skena-yellow"
      />
      <path d="M235 268 C 290 205, 350 165, 440 160" strokeWidth="30" className={navy} />
      <path d="M300 128 C 340 110, 375 104, 400 104" strokeWidth="30" className={navy} />
      <path d="M150 262 L 185 238" strokeWidth="30" className={navy} />
      <circle cx="392" cy="196" r="15" className={navyFill} />
      <path d="M78 262 L 108 248" strokeWidth="30" className="stroke-skena-pink" />
    </svg>
  );
}
