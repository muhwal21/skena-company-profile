import { create } from "zustand";

type VideoModalState = {
  src: string | null;
  title: string;
  open: (src: string, title: string) => void;
  close: () => void;
};

// Menyimpan video yang sedang diputar, bisa dibuka dari komponen mana saja
export const useVideoModal = create<VideoModalState>()((set) => ({
  src: null,
  title: "",
  open: (src, title) => set({ src, title }),
  close: () => set({ src: null, title: "" }),
}));
