import Card from "./Card";
import { mockMovies } from "../lib/mockMovies";

export default function Movies() {
  return (
    <>
      <div className="p-6">
        <h2 className="text-white text-3xl py-6">Nos supers films ✨:</h2>
        <div className="flex flex-wrap gap-10 justify-center px-10">
        {mockMovies.map((movie) => (
        <Card key={movie.id} movie={movie} />
      ))}

        </div>
      </div>
    </>
  );
}
