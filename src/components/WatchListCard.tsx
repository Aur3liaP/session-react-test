import type { MoviesType } from "../lib/mockMovies";

type WatchListCardProps = {
  movie: MoviesType;
  removeFromWatchlist: (movieId: number) => void;
};

export default function WatchListCard({
  movie,
  removeFromWatchlist,
}: WatchListCardProps) {
  return (
    <>
      <div
        key={movie.id}
        className="flex items-center gap-3 bg-gray-200 p-3 rounded"
      >
        <img
          src="/film.webp"
          alt={movie.nom}
          className="w-16 h-20 object-cover rounded"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-black">{movie.nom}</h3>
        </div>
        <button
          onClick={() => removeFromWatchlist(movie.id)}
          className="text-red-500 hover:text-red-700"
        >
          ✕
        </button>
      </div>
    </>
  );
}
