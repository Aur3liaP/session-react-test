import type { MoviesType } from "./MoviesType";

export type OutletType = {
  movies : MoviesType[],
  series: MoviesType[],
  allMedias : MoviesType[],
  loading : boolean,
  error : string | null,
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
};