import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RegisterInput } from "../schemas/auth";

export type User = {
  name: string;
  email: string;
  role: "admin" | "writer";
};

type Account = User & { password: string };

// Akun bawaan. Nanti semua akun dipindah ke Backendless.
const defaultAccounts: Account[] = [
  { name: "Admin Skena", email: "admin@skena.co.id", password: "skena2020", role: "admin" },
  { name: "Penulis Skena", email: "penulis@skena.co.id", password: "skena2020", role: "writer" },
];

type AuthState = {
  user: User | null;
  accounts: Account[]; // akun hasil register (sementara di localStorage)
  login: (email: string, password: string) => boolean;
  register: (data: RegisterInput) => string | null; // null = berhasil, string = pesan error
  logout: () => void;
};

const toUser = ({ name, email, role }: Account): User => ({ name, email, role });

// Status login & akun disimpan di localStorage supaya tetap ada setelah halaman di-refresh
export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accounts: [],
      login: (email, password) => {
        const found = [...defaultAccounts, ...get().accounts].find(
          (a) => a.email === email && a.password === password,
        );
        if (!found) return false;
        set({ user: toUser(found) });
        return true;
      },
      register: ({ name, email, password }) => {
        const exists = [...defaultAccounts, ...get().accounts].some((a) => a.email === email);
        if (exists) return "Email sudah terdaftar. Silakan masuk.";
        const account: Account = { name, email, password, role: "writer" };
        set((state) => ({ accounts: [...state.accounts, account], user: toUser(account) }));
        return null;
      },
      logout: () => set({ user: null }),
    }),
    { name: "skena-auth" },
  ),
);
