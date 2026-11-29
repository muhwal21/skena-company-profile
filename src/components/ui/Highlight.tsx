import type { ReactNode } from "react";

// Teks dengan highlight stabilo biru muda di bagian bawah
export default function Highlight({ children }: { children: ReactNode }) {
  return <span className="marker">{children}</span>;
}
