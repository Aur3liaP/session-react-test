import { useNavigate } from "react-router";
import { type MoviesType } from "../lib/mockMovies";
import HeartSvg from "./svg/HeartSvg";
import "./svg/HeartSvg.css";

type CardProps = {
  movie: MoviesType;
  addToWatchlist: (movie: MoviesType) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;
}

export default function Card({ movie, addToWatchlist, removeFromWatchlist, isInWatchlist}: CardProps) {
  const navigate = useNavigate();
  const liked = isInWatchlist(movie.id)

  function handleLikeClick(event : React.MouseEvent): void {
    event.stopPropagation();
    if(liked) {
      removeFromWatchlist(movie.id)
    }
    else {
      addToWatchlist(movie)
    }
  }

  function handleClick() : void{
    navigate(`/movies/${movie.id}`)

  }

  return (
    <>
      <div onClick={handleClick} className="relative w-50 h-60 overflow-hidden group cursor-pointer">
        <img
          className="w-full h-full object-cover"
          src="/film.webp"
          alt="Affiche du film"
        />

        <button
          onClick={handleLikeClick}
          className="absolute top-2 right-2 z-10 focus:outline-none"
        >
          <div className="heart-container">
            <input
              id={`checkbox-${movie.id}`}
              className="checkbox"
              type="checkbox"
              checked={liked}
              aria-label="Like"
            />
            <HeartSvg />
          </div>
        </button>

        <div className="absolute inset-0 bg-black/70 flex items-center justify-center transition-all duration-300 group-hover:translate-y-full">
          <h3 className="text-center text-2xl font-bold">
            {movie.nom}
          </h3>
        </div>
      </div>
    </>
  );
}
