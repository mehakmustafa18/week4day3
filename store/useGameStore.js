import { create } from "zustand";
import {
  heroGames,
  heroSidebar,
  gamesOnSale,
  featuredSaleGames,
  freeGames,
  topSellers,
  bestSellers,
  topUpcoming,
  gamesWithAchievements,
  catalogGames,
} from "../data/mockData";

const useGameStore = create((set, get) => ({
  // ---- State ----
  heroGames,
  heroSidebar,
  gamesOnSale,
  featuredSaleGames,
  freeGames,
  topSellers,
  bestSellers,
  topUpcoming,
  gamesWithAchievements,
  catalogGames,

  activeHeroIndex: 0,
  wishlist: [],
  cart: [],

  // ---- Actions ----
  setActiveHeroIndex: (index) => set({ activeHeroIndex: index }),

  addToWishlist: (game) =>
    set((state) => {
      const exists = state.wishlist.find((g) => g.id === game.id);
      if (exists) return state;
      return { wishlist: [...state.wishlist, game] };
    }),

  removeFromWishlist: (gameId) =>
    set((state) => ({
      wishlist: state.wishlist.filter((g) => g.id !== gameId),
    })),

  addToCart: (game) =>
    set((state) => {
      const exists = state.cart.find((g) => g.id === game.id);
      if (exists) return state;
      return { cart: [...state.cart, game] };
    }),

  removeFromCart: (gameId) =>
    set((state) => ({
      cart: state.cart.filter((g) => g.id !== gameId),
    })),

  getCartCount: () => get().cart.length,
  getWishlistCount: () => get().wishlist.length,
}));

export default useGameStore;
