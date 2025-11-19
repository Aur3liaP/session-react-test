import type { MoviesType } from "../lib/mockMovies";
import WatchListCard from "./WatchListCard";

interface WatchlistPanelProps {
  onClose: () => void;
  watchlist: MoviesType[];
  removeFromWatchlist: (movieId: number) => void;
}

export default function WatchlistPanel({
  onClose,
  watchlist,
  removeFromWatchlist,
}: WatchlistPanelProps) {
  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      <div className="fixed top-0 right-0 h-full w-80 bg-[#252525] shadow-xl z-50 overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Ma Watchlist</h2>
            <button onClick={onClose} className="text-2xl hover:text-red-500">
              ×
            </button>
          </div>

          {watchlist.length === 0 ? (
            <p className="text-gray-400">Aucun film dans la watchlist</p>
          ) : (
            <div className="space-y-4">
              {watchlist.map((movie) => (
                <WatchListCard movie={movie} removeFromWatchlist={removeFromWatchlist} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
