import { useState } from "react";
import { type Movies } from "../lib/mockMovies";
import HeartSvg from "./HeartSvg";

interface CardProps {
  movie: Movies; 
}

export default function Card({movie} : CardProps) {
  const [liked, setLiked] = useState<boolean>(false);

  function handleLikeClick(event: React.MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation();
    setLiked(!liked);
  }

  return (
    <>
        <div
          className="relative w-50 h-60 overflow-hidden group cursor-pointer"
        >
          <img
            className="w-full h-full object-cover"
            src="/film.webp"
            alt="Affiche du film"
          />
          

{/* Bouton Like avec SVG */}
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
            onChange={() => {}}
            aria-label="Like"
          />
         <HeartSvg/> 
        </div>
      </button>


          <div className="absolute inset-0 bg-black/70 flex items-center justify-center transition-all duration-300 group-hover:translate-y-full">
            <h3 className="text-white text-center text-2xl font-bold">
              {movie.nom}
            </h3>
          </div>
        </div>
    </>
  );
}
