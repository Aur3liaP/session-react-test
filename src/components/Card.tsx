import { useNavigate } from "react-router";
import HeartSvg from "./svg/HeartSvg";
import "./svg/HeartSvg.css";
import type { MoviesType } from "../types/MoviesType";
import { getImageUrl } from "../utils/getImageUrl";
import { useWatchlistStore } from "../services/stores/watchlistStore";

type CardProps = {
  datas: MoviesType;
};

export default function Card({ datas }: CardProps) {
  const {addToWatchlist, isInWatchlist, removeFromWatchlist} = useWatchlistStore()

  const navigate = useNavigate();
  const liked = isInWatchlist(datas.id);

  function handleLikeClick(event: React.MouseEvent): void {
    event.stopPropagation();
    if (liked) {
      removeFromWatchlist(datas.id);
    } else {
      addToWatchlist(datas);
      console.log("watchlist " , datas)
    }
  }

  function handleClick(): void {
    navigate(`/movies/${datas.id}`);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <div
        onClick={handleClick}
        className="relative w-55 h-full overflow-hidden group cursor-pointer"
      >
        <img
          className="w-full h-full object-cover"
          src={getImageUrl(datas.poster_path)}
          alt={datas.title}
        />

        <button
          onClick={handleLikeClick}
          className="absolute top-2 right-2 z-10 focus:outline-none"
        >
          <div className="heart-container">
            <input
              id={`checkbox-${datas.id}`}
              className="checkbox"
              type="checkbox"
              checked={liked}
              aria-label="Like"
              onChange={() => {}}
            />
            <HeartSvg />
          </div>
        </button>

        <div className="absolute inset-0 bg-black/70 flex items-center justify-center transition-all duration-300 translate-y-full group-hover:translate-y-0">
          <h3 className="text-center text-2xl font-bold">
            {datas.title || datas.name}
          </h3>
        </div>
      </div>
    </>
  );
}
