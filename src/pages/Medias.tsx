import CardContainer from "../components/CardContainer";
import MediaContext from "../services/context/MediaProvider";
import { useContext } from "react";

export default function Medias() {
  const { allMedias, loading, loadMore } = useContext(MediaContext);

  return (
    <div className="min-h-screen mt-10">
      <h2 className="text-white text-3xl py-6 text-center">
        Tous les films & séries
      </h2>
      <CardContainer datas={allMedias} loading={loading} />

      <div className="flex justify-center py-8">
        <button
          className="btn btn-primary"
          disabled={loading}
          onClick={loadMore}
        >
          {loading ? "Chargement..." : "Voir plus"}
        </button>
      </div>
    </div>
  );
}
