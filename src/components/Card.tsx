import { mockMovies } from "../lib/mockMovies";


export default function Card() {

  return (
    <>
    {mockMovies.map((movie => ( 
      <div key={movie.id} className="relative w-50 h-60 overflow-hidden group cursor-pointer">
        <img
          className="w-full h-full object-cover"
          src="/film.webp"
          alt="Affiche du film"
        />
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center transition-all duration-300 group-hover:translate-y-full">
          <h3 className="text-white text-center text-2xl font-bold">{movie.nom}</h3>
        </div>
      </div>
      )))}
    </>
  );
}
