import Card from "./Card";
import { type MoviesType } from "../lib/mockMovies";
import { useRef } from "react";
import CarouselButton from "./CarouselButton";

type CardCarouselProps = {
  movies : MoviesType[]
  titleText : string
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
};

export default function CardCarousel({movies, titleText, addToWatchlist, removeFromWatchlist, isInWatchlist}: CardCarouselProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="p-6">
      <h2 className="text-white text-3xl py-6">{titleText}</h2>

      <div className="relative">
        <CarouselButton direction="left" carouselRef={carouselRef} />

        <div ref={carouselRef} className=" flex space-x-4 p-4 overflow-hidden">
          {movies && movies.map((movie) => (
            <div key={movie.id} className="">
              <Card
                movie={movie}
                addToWatchlist={addToWatchlist}
                removeFromWatchlist={removeFromWatchlist}
                isInWatchlist={isInWatchlist}
              />
            </div>
          ))}
        </div>

        <CarouselButton direction="right" carouselRef={carouselRef} />
      </div>
    </div>
  );
}
