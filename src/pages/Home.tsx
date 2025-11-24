import { useOutletContext } from "react-router";
import CardCarousel from "../components/CardCarousel";
import Hero from "../components/Hero";
import type { OutletType } from "../types/OutletType";

export default function Home() {
  const { movies, series } =
    useOutletContext<OutletType>();

    console.log("les series dans home : " + series)

  return (
    <>
      <Hero />
      <CardCarousel
        datas={movies}
        titleText="Nos supers films ✨:"
      />
      <CardCarousel
        datas={series}
        titleText="Le top des series du moment 🚀:"
      />
    </>
  );
}
