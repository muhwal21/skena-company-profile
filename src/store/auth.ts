import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api, BackendlessError } from "../lib/backendless";
import type { RegisterInput } from "../schemas/auth";

export type User = {
  objectId: string;
  name: string;
  email: string;
  role: "admin" | "writer";
  token: string;
};

// data user
type BackendlessUser = {
  objectId: string;
  email: string;
  name?: string;
  role?: string;
  "user-token"?: string;
};

type AuthState = {
  user: User | null;
  login: (email: string, password: string) => Promise<string | null>;
  register: (data: RegisterInput) => Promise<string | null>;
  logout: () => Promise<void>;
};

const toUser = (data: BackendlessUser): User => ({
  objectId: data.objectId,
  email: data.email,
  name: data.name ?? data.email,
  role: data.role === "admin" ? "admin" : "writer",
  token: data["user-token"] ?? "",
});

// pesan error
const friendlyError = (error: unknown) => {
  if (error instanceof BackendlessError) {
    if (error.code === 3003) return "Email atau kata sandi salah.";
    if (error.code === 3033) return "Email sudah terdaftar. Silakan masuk.";
    return error.message;
  }
  return "Tidak bisa terhubung ke server. Coba lagi.";
};

// simpan user di localStorage
export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      login: async (email, password) => {
        try {
          const data = await api<BackendlessUser>("/users/login", {
            method: "POST",
            body: { login: email, password },
          });
          set({ user: toUser(data) });
          return null;
        } catch (error) {
          return friendlyError(error);
        }
      },
      register: async ({ name, email, password }) => {
        try {
          await api<BackendlessUser>("/users/register", {
            method: "POST",
            body: { name, email, password, role: "writer" },
          });
          // langsung login
          return await get().login(email, password);
        } catch (error) {
          return friendlyError(error);
        }
      },
      logout: async () => {
        const token = get().user?.token;
        set({ user: null });
        if (token) await api("/users/logout", { token }).catch(() => undefined);
      },
    }),
    {
      name: "skena-auth",
      partialize: (state) => ({ user: state.user }),
      // v2: reset data login lama
      version: 2,
      migrate: () => ({ user: null }),
    },
  ),
);
