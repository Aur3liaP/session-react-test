import CardCarousel from "../components/CardCarousel";
import Hero from "../components/Hero";
import MediaContext from "../context/MediaProvider";
import { useContext } from "react";

export default function Home() {
    const {movies, series} = useContext(MediaContext);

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
