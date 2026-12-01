import type { ReactNode } from "react";

// Pembungkus input: label, input, dan pesan error dari Zod
export default function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-900">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-sm font-semibold text-skena-pink">
          {error}
        </span>
      )}
    </label>
  );
}

export const inputClass = (hasError: boolean) =>
  `mt-1.5 w-full rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-skena-blue ${
    hasError ? "border-skena-pink" : "border-slate-300 focus:border-skena-navy"
  }`;
