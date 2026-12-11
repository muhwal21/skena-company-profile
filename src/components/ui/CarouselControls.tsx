type Props = {
  progress: number; // 0 sampai 1, dari useCarousel
  thumbWidth: number; // persen, dari useCarousel
  isStart: boolean;
  isEnd: boolean;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
};

// Garis progres + tombol panah di bawah carousel
export default function CarouselControls({
  progress,
  thumbWidth,
  isStart,
  isEnd,
  onPrev,
  onNext,
  className = "",
}: Props) {
  // Garis hitam berhenti tepat di ujung kanan saat progress = 1
  const left = progress * (100 - thumbWidth);

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      <div className="relative h-0.5 flex-1 bg-slate-300">
        <div
          className="absolute top-0 h-full bg-slate-900 transition-[left] duration-150"
          style={{ width: `${thumbWidth}%`, left: `${left}%` }}
        />
      </div>
      <div className="flex gap-2">
        <ArrowButton label="Sebelumnya" icon="chevron_left" disabled={isStart} onClick={onPrev} />
        <ArrowButton label="Berikutnya" icon="chevron_right" disabled={isEnd} onClick={onNext} />
      </div>
    </div>
  );
}

function ArrowButton({
  label,
  icon,
  disabled,
  onClick,
}: {
  label: string;
  icon: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-colors hover:bg-skena-navy disabled:opacity-30"
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
        {icon}
      </span>
    </button>
  );
}
