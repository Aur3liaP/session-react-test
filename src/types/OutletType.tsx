import type { MoviesType } from "../lib/mockMovies";

export type OutletType = {
  mockMovies: MoviesType[];
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
};