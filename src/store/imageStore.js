// src/store/imageStore.js
import { create } from "zustand";

export const useImageStore = create((set) => ({
  images: [],
  currentIndex: 0,
  isZoomOpen: false,
  setImages: (imgs) => set({ images: imgs }),
  setCurrentIndex: (i) =>
    set((state) => ({
      currentIndex: Math.max(0, Math.min(i, state.images.length - 1)),
    })),
  goToPrevious: () =>
    set((state) => ({
      currentIndex:
        state.images.length === 0
          ? 0
          : (state.currentIndex - 1 + state.images.length) %
            state.images.length,
    })),
  goToNext: () =>
    set((state) => ({
      currentIndex:
        state.images.length === 0
          ? 0
          : (state.currentIndex + 1) % state.images.length,
    })),
  openZoom: () => set({ isZoomOpen: true }),
  closeZoom: () => set({ isZoomOpen: false }),
}));
