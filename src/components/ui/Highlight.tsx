import type { ReactNode } from "react";

// highlight judul
export default function Highlight({ children }: { children: ReactNode }) {
  return <span className="marker">{children}</span>;
}
