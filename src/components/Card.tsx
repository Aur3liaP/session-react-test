import { useNavigate, useOutletContext } from "react-router";
import HeartSvg from "./svg/HeartSvg";
import "./svg/HeartSvg.css";
import type { MoviesType } from "../types/MoviesType";
import type { OutletType } from "../types/OutletType";
import { getImageUrl } from "../utils/getImageUrl";

type CardProps = {
  datas: MoviesType;
}

export default function Card({ datas}: CardProps) {
    const { addToWatchlist, removeFromWatchlist, isInWatchlist } =
    useOutletContext<OutletType>();
  const navigate = useNavigate();
  const liked = isInWatchlist(datas.id)

  function handleLikeClick(event : React.MouseEvent): void {
    event.stopPropagation();
    if(liked) {
      removeFromWatchlist(datas.id)
    }
    else {
      addToWatchlist(datas)
    }
  }

  function handleClick() : void{
    navigate(`/movies/${datas.id}`)
    window.scrollTo(0, 0);
  }

  return (
    <>
      <div onClick={handleClick} className="relative w-55 h-full overflow-hidden group cursor-pointer">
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
              onChange={() =>{}}
            />
            <HeartSvg />
          </div>
        </button>

        <div className="absolute inset-0 bg-black/70 flex items-center justify-center transition-all duration-300 group-hover:translate-y-full">
          <h3 className="text-center text-2xl font-bold">
            {datas.title || datas.name}
          </h3>
        </div>
      </div>
    </>
  );
}
