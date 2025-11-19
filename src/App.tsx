import "./App.css";
import CardContainer from "./components/CardContainer";
import Hero from "./components/Hero";
import Navigationbar from "./components/Navigationbar";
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
      <Navigationbar 
        openWatchlist={() => setIsWatchlistOpen(true)}
        watchlistCount={watchlist.length}
      />
      <Hero />
      <CardContainer 
        movies={mockMovies}
        titleText="Nos supers films ✨:"
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
      <CardContainer 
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
