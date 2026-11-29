import type { ReactNode } from "react";

type SectionBadgeProps = {
  children: ReactNode;
  icon?: string;
  className?: string;
};

export default function SectionBadge({
  children,
  icon,
  className = "bg-primary/10 text-primary",
}: SectionBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-widest uppercase ${className}`}
    >
      {icon && <span className="material-symbols-outlined text-[16px]">{icon}</span>}
      {children}
    </span>
  );
}
