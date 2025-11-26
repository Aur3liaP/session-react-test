import { createContext, useState, type ReactNode } from "react";
import type { MoviesType } from "../types/MoviesType";



interface IWatchlistContext{
    children : ReactNode
}

interface IContext{
    watchlist : MoviesType[]
    isWatchlistOpen : boolean
    setIsWatchlistOpen: (isOpen: boolean) => void; 
    addToWatchlist: (movie: MoviesType) => void;
    removeFromWatchlist: (movieId: number) => void;
    isInWatchlist: (movieId: number) => boolean;
    watchlistCount : number
}

const WatchlistContext = createContext<IContext>({
  watchlist: [],
  isWatchlistOpen: false,
  setIsWatchlistOpen: () => {},
  addToWatchlist: () => {},
  removeFromWatchlist: () => {},
  isInWatchlist: () => false,
  watchlistCount : 0
})

export function WatchlistProvider({children}: IWatchlistContext) {    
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

        const watchlistCount = watchlist.length;

  return (
<WatchlistContext.Provider value={{ watchlist,
    isWatchlistOpen,
    setIsWatchlistOpen,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    watchlistCount}}>
    {children}
</WatchlistContext.Provider>
)
}

export default WatchlistContext;