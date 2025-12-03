import { createContext, type ReactNode } from "react";
import type { MoviesType } from "../../types/MoviesType";
import { useFetchMovies } from "../../hooks/useFetchMovies";

interface IMediaContext {
  children: ReactNode;
}

interface IContext {
  movies: MoviesType[];
  series: MoviesType[];
  allMedias: MoviesType[];
  loading: boolean;
  error: string | null;
  loadMore: () => void;
}

const MediaContext = createContext<IContext>({
  movies: [],
  series: [],
  allMedias: [],
  loading: true,
  error: "",
  loadMore: () => {},
});

export function MediaProvider({ children }: IMediaContext) {
  const { movies, series, loading, error, loadMore } = useFetchMovies();

  const allMedias = [...movies, ...series];

  return (
    <MediaContext.Provider
      value={{ movies, series, allMedias, loading, error, loadMore }}
    >
      {children}
    </MediaContext.Provider>
  );
}

export default MediaContext;
