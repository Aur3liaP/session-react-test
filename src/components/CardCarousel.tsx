import Card from "./Card";
import { useRef } from "react";
import CarouselButton from "./CarouselButton";
import type { MoviesType } from "../types/MoviesType";

type CardCarouselProps = {
  datas : MoviesType[]
  titleText : string
};

export default function CardCarousel({datas, titleText} : CardCarouselProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="p-6">
      <h2 className="text-white text-3xl py-6">{titleText}</h2>

      <div className="relative">
        <CarouselButton direction="left" carouselRef={carouselRef} />

        <div ref={carouselRef} className=" flex space-x-4 p-4 overflow-hidden">
          {datas && datas.map((item) => (
            <div key={item.id} className="">
              <Card
                datas={item}
              />
            </div>
          ))}
        </div>

        <CarouselButton direction="right" carouselRef={carouselRef} />
      </div>
    </div>
  );
}
