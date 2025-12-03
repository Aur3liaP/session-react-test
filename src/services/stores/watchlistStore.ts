import { create } from "zustand";
import type { MoviesType } from "../../types/MoviesType";

interface IWatchlistStore {
  watchlist: MoviesType[];
  isWatchlistOpen: boolean;
  setIsWatchlistOpen: (isOpen: boolean) => void;
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
}

export const useWatchlistStore = create<IWatchlistStore>((set, get) => ({
  watchlist: [],

  isWatchlistOpen: false,
  setIsWatchlistOpen: (isOpen) => set({ isWatchlistOpen: isOpen }),

  addToWatchlist: (movie) =>
    set((state) => ({ watchlist: [...state.watchlist, movie] })),

  removeFromWatchlist: (movieId) =>
    set((state) => ({
      watchlist: state.watchlist.filter((m) => m.id !== movieId),
    })),

  isInWatchlist: (movieId) => get().watchlist.some((m) => m.id === movieId),
}));

export const useWatchlistCount = () => 
  useWatchlistStore((state) => state.watchlist.length);


// dans composant qui appelle store
// const {watchlist, addToWatchlist} = useWatchlistStore()
// const watchlistCount = useWatchlistCount();
