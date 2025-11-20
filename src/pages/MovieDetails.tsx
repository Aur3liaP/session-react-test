import { useParams } from "react-router"
import { mockMovies, type MoviesType } from "../lib/mockMovies"

export default function MovieDetails() {
  const {id} = useParams()
  const movie: MoviesType | undefined = mockMovies.find((item) => item.id == Number(id))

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
      {movie.nom}
  </div>
  )
}