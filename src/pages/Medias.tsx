import CardContainer from "../components/CardContainer";
import { useOutletContext } from "react-router";
import type { OutletType } from "../types/OutletType";

export default function Medias() {
    const { allMedias, loading, loadMore} = useOutletContext<OutletType>();
  return (
    <div className="min-h-screen mt-10">
    <h2 className="text-white text-3xl py-6 text-center">Tous les films & séries</h2>
      <CardContainer datas={allMedias} loading={loading}/>

      <div className="flex justify-center py-8">
        <button className="btn btn-primary" disabled={loading} onClick={loadMore}>
          {loading ? "Chargement..." : "Voir plus"}
        </button>
      </div>
    </div>
  );
}
