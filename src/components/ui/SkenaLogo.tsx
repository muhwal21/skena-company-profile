type SkenaLogoProps = {
  className?: string;
  textClassName?: string;
};

// Logo Skena: 3 garis diagonal (navy, kuning, pink) + tulisan SKENA
export default function SkenaLogo({
  className = "h-9",
  textClassName = "text-skena-navy",
}: SkenaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 62 62" className="h-full w-auto" aria-hidden="true">
        <g strokeLinecap="round" strokeWidth="11" fill="none">
          <line x1="11.5" y1="11.5" x2="50.5" y2="51" className="stroke-skena-navy" />
          <line x1="34.5" y1="11.5" x2="50.5" y2="27.5" className="stroke-skena-yellow" />
          <line x1="10.5" y1="35" x2="26.5" y2="51" className="stroke-skena-pink" />
        </g>
      </svg>
      <span className={`font-display leading-none font-bold tracking-tight ${textClassName}`}>
        SKENA
      </span>
    </span>
  );
}
