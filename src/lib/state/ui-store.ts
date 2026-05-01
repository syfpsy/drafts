"use client";

import { create } from "zustand";

type UiState = {
  isCommandOpen: boolean;
  openCommand: () => void;
  closeCommand: () => void;
  toggleCommand: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  isCommandOpen: false,
  openCommand: () => set({ isCommandOpen: true }),
  closeCommand: () => set({ isCommandOpen: false }),
  toggleCommand: () =>
    set((state) => ({ isCommandOpen: !state.isCommandOpen })),
}));
