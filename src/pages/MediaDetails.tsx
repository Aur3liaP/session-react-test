import { useParams } from "react-router";
import type { MoviesType } from "../types/MoviesType";
import { getImageUrl } from "../utils/getImageUrl";
import { useContext } from "react";
import MediaContext from "../services/context/MediaProvider";

export default function MediaDetails() {
  const { allMedias } = useContext(MediaContext);
  const { id } = useParams();
  const data: MoviesType | undefined = allMedias.find(
    (item) => item.id == Number(id)
  );

  console.log(data);
  if (!data) {
    return (
      <div className="min-h-screen mt-12">
        <p className="text-center">Informations du film non trouvées</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen pt-12 w-8/10 mx-auto">
      <div className="bg-white/20 mt-2 p-6 rounded-md shadow-lg">
        <h1 className="text-3xl font-bold mb-4 text-white">
          {data.title || data.name}
        </h1>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/3">
            <img
              className="w-full max-w-100 h-auto rounded-md shadow-lg object-cover mx-auto"
              src={getImageUrl(data.poster_path)}
              alt={data.title}
            />
          </div>

          <div className="w-full md:w-2/3 space-y-4">
            <div className="flex items-center gap-2">
              <div className="rating rating-sm">
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= Math.round(data.vote_average / 2);
                  return (
                    <input
                      key={star}
                      type="radio"
                      name="rating-2"
                      className={`mask mask-star-2 ${
                        filled ? "bg-yellow-400" : "bg-gray-400"
                      }`}
                      checked={filled}
                      readOnly
                    />
                  );
                })}
              </div>
              <span className="text-lg font-semibold">
                {data.vote_average?.toFixed(1)}/10
              </span>
            </div>

            <p className="text-gray-300 text-justify">{data.overview}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
