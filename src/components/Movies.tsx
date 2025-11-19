import Card from "./Card";
import { mockMovies, type MoviesType } from "../lib/mockMovies";

type MoviesProps = {
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
}

export default function Movies(props : MoviesProps) {
  return (
    <>
      <div className="p-6">
        <h2 className="text-white text-3xl py-6">Nos supers films ✨:</h2>
        <div className="flex flex-wrap gap-10 justify-center px-10">
        {mockMovies.map((movie) => (
        <Card 
        key={movie.id} 
        movie={movie} 
        addToWatchlist={props.addToWatchlist}
        removeFromWatchlist={props.removeFromWatchlist}
        isInWatchlist={props.isInWatchlist}
        />
      ))}

        </div>
      </div>
    </>
  );
}
