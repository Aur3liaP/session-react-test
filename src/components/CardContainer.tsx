import type { MoviesType } from "../lib/mockMovies";
import Card from "./Card";

type CardContainerProps = {
  movies: MoviesType[];
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
};

export default function CardContainer(props: CardContainerProps) {
  return (
  <div className=" flex flex-wrap justify-center gap-6 p-4">
    {props.movies && props.movies.map((movie) => (
      <div key={movie.id} className="">
        <Card
          movie={movie}
          addToWatchlist={props.addToWatchlist}
          removeFromWatchlist={props.removeFromWatchlist}
          isInWatchlist={props.isInWatchlist}
        />
      </div>
    ))}
  </div>
  )
}