import { useState } from "react";
import Navigationbar from "../components/Navigationbar";
import WatchlistPanel from "../components/WatchlistPanel";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { Outlet } from "react-router";
import { useFetchMovies } from "../hooks/useFetchMovies";
import type { MoviesType } from "../types/MoviesType";

export default function Layout() {
  const { movies, series, loading, error } = useFetchMovies();

  const [watchlist, setWatchlist] = useState<MoviesType[]>([]);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

  function addToWatchlist(movie: MoviesType) {
    setWatchlist((prevMovies) => [...prevMovies, movie]);
  }

  function removeFromWatchlist(movieId: number) {
    setWatchlist((prevMovies) => prevMovies.filter((m) => m.id !== movieId));
  }

  function isInWatchlist(movieId: number) {
    return watchlist.some((m) => m.id === movieId);
  }

  const allMedias = [...movies, ...series];

  return (
    <>
      <Navigationbar
        openWatchlist={() => setIsWatchlistOpen(true)}
        watchlistCount={watchlist.length}
      />
      <Outlet context={{movies, series, allMedias, loading, error, addToWatchlist, removeFromWatchlist, isInWatchlist}}/>
      {isWatchlistOpen && (
        <WatchlistPanel
          onClose={() => setIsWatchlistOpen(false)}
          watchlist={watchlist}
          removeFromWatchlist={removeFromWatchlist}
        />
      )}

      <ScrollToTopButton />
    </>
  );
}
