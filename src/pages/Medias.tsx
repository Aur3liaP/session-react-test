import CardContainer from "../components/CardContainer";
import { useOutletContext } from "react-router";
import type { OutletType } from "../types/OutletType";

export default function Medias() {
    const { allMedias} =
    useOutletContext<OutletType>();
  return (
    <div className="min-h-screen mt-10">
    <h2 className="text-white text-3xl py-6 text-center">Tous les films & séries</h2>
      <CardContainer datas={allMedias}/>
    </div>
  );
}
