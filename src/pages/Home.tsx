import { useOutletContext } from "react-router";
import CardCarousel from "../components/CardCarousel";
import Hero from "../components/Hero";
import type { OutletType } from "../types/OutletType";

export default function Home() {
  const { mockMovies, addToWatchlist, removeFromWatchlist, isInWatchlist } =
    useOutletContext<OutletType>();

  return (
    <>
      <Hero />
      <CardCarousel
        movies={mockMovies}
        titleText="Nos supers films ✨:"
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
      <CardCarousel
        movies={mockMovies}
        titleText="Le top des series du moment 🚀:"
        addToWatchlist={addToWatchlist}
        removeFromWatchlist={removeFromWatchlist}
        isInWatchlist={isInWatchlist}
      />
    </>
  );
}
