import { useState } from "react";
import type { MoviesType } from "../lib/mockMovies";
import Navigationbar from "../components/Navigationbar";
import WatchlistPanel from "../components/WatchlistPanel";
import ScrollToTopButton from "../components/ScrollToTopButton";
import { mockMovies } from "../lib/mockMovies";
import { Outlet } from "react-router";

export default function Layout() {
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

  return (
    <>
      <Navigationbar
        openWatchlist={() => setIsWatchlistOpen(true)}
        watchlistCount={watchlist.length}
      />
      <Outlet context={{mockMovies, addToWatchlist, removeFromWatchlist, isInWatchlist}}/>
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
