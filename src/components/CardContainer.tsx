import type { MoviesType } from "../types/MoviesType";
import Card from "./Card";

type CardContainerProps = {
  datas : MoviesType[],
  loading : boolean
};

export default function CardContainer({datas, loading} : CardContainerProps) {

  return (
    <>
    {loading 
      ? 
       <div className=" flex flex-wrap justify-center gap-6 p-4">
        {Array.from({ length: 20 }).map((_, index) => (
          <div key={index} className="skeleton w-50 h-75"></div>
        ))}
      </div>
      :
  <div className=" flex flex-wrap justify-center gap-6 p-4">
    {datas && datas.map((data) => (
      <div key={data.id} className="">
        <Card
          datas={data}
        />
      </div>
    ))}
  </div>
  }
  </>
  )
}