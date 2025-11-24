import type { MoviesType } from "../types/MoviesType";
import { getImageUrl } from "../utils/getImageUrl";

type WatchListCardProps = {
  data: MoviesType;
  removeFromWatchlist: (movieId: number) => void;
};

export default function WatchListCard({
  data,
  removeFromWatchlist,
}: WatchListCardProps) {
  return (
    <>
      <div
        key={data.id}
        className="flex items-center gap-3 bg-gray-200 p-3 rounded"
      >
        <img
          src={getImageUrl(data.poster_path)}
          alt={data.title}
          className="w-16 h-full object-cover rounded"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-black">{data.title || data.name}</h3>
        </div>
        <button
          onClick={() => removeFromWatchlist(data.id)}
          className="text-red-500 hover:font-bold"
        >
          ✕
        </button>
      </div>
    </>
  );
}
