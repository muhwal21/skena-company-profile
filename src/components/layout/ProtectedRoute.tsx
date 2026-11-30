import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../../store/auth";

// Halaman di dalamnya hanya bisa dibuka setelah login, kalau belum diarahkan ke /login
export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const user = useAuth((state) => state.user);
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}
