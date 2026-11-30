import { create } from "zustand";

type ServiceFocusState = {
  target: string | null;
  focus: (serviceId: string) => void;
  clear: () => void;
};

// Dipakai tombol di luar section Layanan (tag Hero, navbar, footer)
// untuk menggeser carousel ke kartu layanan tertentu
export const useServiceFocus = create<ServiceFocusState>()((set) => ({
  target: null,
  focus: (serviceId) => set({ target: serviceId }),
  clear: () => set({ target: null }),
}));
