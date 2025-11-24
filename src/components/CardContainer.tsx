import { useOutletContext } from "react-router";
import type { OutletType } from "../types/OutletType";
import Card from "./Card";

export default function CardContainer() {
  const { movies} =
    useOutletContext<OutletType>();
  return (
  <div className=" flex flex-wrap justify-center gap-6 p-4">
    {movies && movies.map((movie) => (
      <div key={movie.id} className="">
        <Card
          datas={movie}
        />
      </div>
    ))}
  </div>
  )
}