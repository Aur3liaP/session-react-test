import { useOutletContext } from "react-router";
import CardContainer from "../components/CardContainer";
import type { OutletType } from "../types/OutletType";

export default function Movies() {
  const { mockMovies, addToWatchlist, removeFromWatchlist, isInWatchlist } =
    useOutletContext<OutletType>();
  return (
    <div className="min-h-screen mt-10">
    <h2 className="text-white text-3xl py-6 text-center">Tous les films</h2>
      <CardContainer
        movies={mockMovies}
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
    </div>
  );
}
