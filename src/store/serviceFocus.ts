import { create } from "zustand";

type ServiceFocusState = {
  target: string | null;
  focus: (serviceId: string) => void;
  clear: () => void;
};

// fokus ke kartu layanan dari luar section
export const useServiceFocus = create<ServiceFocusState>()((set) => ({
  target: null,
  focus: (serviceId) => set({ target: serviceId }),
  clear: () => set({ target: null }),
}));
