type Props = {
  count: number;
  selected: number;
  onSelect: (i: number) => void;
  isStart: boolean;
  isEnd: boolean;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
};

// bulatan + tombol panah
export default function CarouselControls({
  count,
  selected,
  onSelect,
  isStart,
  isEnd,
  onPrev,
  onNext,
  className = "",
}: Props) {
  return (
    <div className={`flex items-center justify-between gap-6 ${className}`}>
      <div className="flex flex-wrap items-center gap-2">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ke posisi ${i + 1}`}
            aria-current={i === selected}
            onClick={() => onSelect(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === selected ? "w-6 bg-skena-navy" : "w-2.5 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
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
