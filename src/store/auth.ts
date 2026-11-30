import { create } from "zustand";
import { persist } from "zustand/middleware";

export type User = {
  name: string;
  email: string;
  role: "admin" | "writer";
};

// Akun sementara. Nanti diganti dengan login Backendless.
const accounts: (User & { password: string })[] = [
  { name: "Admin Skena", email: "admin@skena.co.id", password: "skena2020", role: "admin" },
  { name: "Penulis Skena", email: "penulis@skena.co.id", password: "skena2020", role: "writer" },
];

type AuthState = {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

// Status login disimpan di localStorage supaya tetap masuk setelah halaman di-refresh
export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, password) => {
        const found = accounts.find(
          (a) => a.email === email.trim().toLowerCase() && a.password === password,
        );
        if (!found) return false;
        set({ user: { name: found.name, email: found.email, role: found.role } });
        return true;
      },
      logout: () => set({ user: null }),
    }),
    { name: "skena-auth" },
  ),
);
