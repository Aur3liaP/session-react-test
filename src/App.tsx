import "./App.css";
import Movies from "./components/Movies";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { useState } from "react";
import { mockMovies, type MoviesType } from "./lib/mockMovies";
import WatchlistPanel from "./components/WatchlistPanel";
import ScrollToTopButton from "./components/ScrollToTopButton";

function App() {
  const [watchlist, setWatchlist] = useState<MoviesType[]>([]);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);


  function addToWatchlist(movie :MoviesType) {
    setWatchlist(prevMovies => [...prevMovies, movie])
  }

  function removeFromWatchlist(movieId :number) {
    setWatchlist(prevMovies => prevMovies.filter(m => m.id !== movieId))
  }

  function isInWatchlist(movieId :number) {
    return watchlist.some(m => m.id === movieId)
  }

  return (
    <>
      <Navbar 
        openWatchlist={() => setIsWatchlistOpen(true)}
        watchlistCount={watchlist.length}
      />
      <Hero />
      <Movies 
        movies={mockMovies}
        titleText="Nos supers films ✨:"
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
      <Movies 
        movies={mockMovies}
        titleText="Le top des series du moment 🚀:"
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />

      {isWatchlistOpen && (
      <WatchlistPanel 
        onClose={() => setIsWatchlistOpen(false)}
        watchlist={watchlist}
        removeFromWatchlist={removeFromWatchlist}
      />
      )}

      <ScrollToTopButton/>
    </>
  );
}

export default App;
