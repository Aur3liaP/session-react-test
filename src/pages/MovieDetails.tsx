import { useOutletContext, useParams } from "react-router"
import type { MoviesType } from "../types/MoviesType"
import type { OutletType } from "../types/OutletType";

export default function MovieDetails() {
    const { movies } = useOutletContext<OutletType>();
  const {id} = useParams()
  const movie: MoviesType | undefined = movies.find((item) => item.id == Number(id))

console.log(movie)
  if (!movie){
    return (
      <div className="min-h-screen mt-12">
        <p className="text-center">Informations du film non trouvées</p>
      </div>
    )
  }
  return (
  <div className="min-h-screen mt-12">
      {movie.title}
  </div>
  )
}