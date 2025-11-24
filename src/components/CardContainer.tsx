
import type { MoviesType } from "../types/MoviesType";
import Card from "./Card";

type CardContainerProps = {
  datas : MoviesType[]
};

export default function CardContainer({datas} : CardContainerProps) {

  return (
  <div className=" flex flex-wrap justify-center gap-6 p-4">
    {datas && datas.map((data) => (
      <div key={data.id} className="">
        <Card
          datas={data}
        />
      </div>
    ))}
  </div>
  )
}