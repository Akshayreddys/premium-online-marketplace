// src/store/imageStore.js
import { create } from "zustand";

export const useImageStore = create((set) => ({
  images: [],
  currentIndex: 0,
  isZoomOpen: false,
  cartItems: [],
  wishlistItems: [],
  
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
  
  // Cart actions
  addToCart: (product) =>
    set((state) => ({
      cartItems: [...state.cartItems, { ...product, id: Date.now() }],
    })),
  removeFromCart: (itemId) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== itemId),
    })),
  
  // Wishlist actions
  addToWishlist: (product) =>
    set((state) => {
      const isAlreadyWishlisted = state.wishlistItems.some(
        (item) => item.productId === product.productId
      );
      if (isAlreadyWishlisted) return state;
      return { wishlistItems: [...state.wishlistItems, product] };
    }),
  removeFromWishlist: (productId) =>
    set((state) => ({
      wishlistItems: state.wishlistItems.filter(
        (item) => item.productId !== productId
      ),
    })),
  isInWishlist: (productId) => (state) =>
    state.wishlistItems.some((item) => item.productId === productId),
}));
