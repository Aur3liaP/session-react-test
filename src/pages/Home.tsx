import { useOutletContext } from "react-router";
import CardContainer from "../components/CardContainer";
import Hero from "../components/Hero";
import type { OutletType } from "../types/OutletType";

export default function Home() {
  const { mockMovies, addToWatchlist, removeFromWatchlist, isInWatchlist } =
    useOutletContext<OutletType>();

  return (
    <>
      <Hero />
      <CardContainer
        movies={mockMovies}
        titleText="Nos supers films ✨:"
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
      <CardContainer
        movies={mockMovies}
        titleText="Le top des series du moment 🚀:"
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
    </>
  );
}
