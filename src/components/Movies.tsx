import Card from "./Card";
import { type MoviesType } from "../lib/mockMovies";
import { useRef } from "react";

type MoviesProps = {
  movies : MoviesType[]
  titleText : string
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
};

export default function Movies(props: MoviesProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="p-6">
      <h2 className="text-white text-3xl py-6">{props.titleText}</h2>

      <div className="relative">
        <button
          onClick={scrollLeft}
          className="btn btn-circle absolute left-0 top-1/2 -translate-y-1/2 z-10"
        >
          ❮
        </button>

        <div ref={carouselRef} className=" flex space-x-4 p-4 overflow-hidden">
          {props.movies.map((movie) => (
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

        <button
          onClick={scrollRight}
          className="btn btn-circle absolute right-0 top-1/2 -translate-y-1/2 z-10"
        >
          ❯
        </button>
      </div>
    </div>
  );
}
