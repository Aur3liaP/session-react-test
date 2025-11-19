import "./App.css";
import Movies from "./components/Movies";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { useState } from "react";
import { type MoviesType } from "./lib/mockMovies";

function App() {
  const [watchlist, setWatchlist] = useState<MoviesType[]>([]);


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
      <Navbar />
      <Hero />
      <Movies 
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
    </>
  );
}

export default App;
