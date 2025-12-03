import { useState } from "react";
import type { MoviesType } from "../types/MoviesType";
import { tmdb } from "../services/api/tmdb";
import {useQuery} from '@tanstack/react-query'

export function useFetchMovies() {
  const [movies, setMovies] = useState<MoviesType[]>([]);
  const [series, setSeries] = useState<MoviesType[]>([]);
  const [page, setPage] = useState(1);

  
  const {data, isError, isLoading, refetch} = useQuery({
    staleTime: 10000, // Relancer la requête toutes les ms
    enabled: true, // la requête part à la naissance du composant comme avec useEffect - si false utiliser onClick={() => refetch()}
    queryKey: ["medias", page], //nom donné à la requête - visible dans devtool
    queryFn: () => fetchData(page)  //fonction de fetch 
  })

  async function fetchData(page: number) {
const [moviesRes, seriesRes] = await Promise.all([
      tmdb.get(`/movie/popular?language=fr-FR&page=${page}`),
      tmdb.get(`/tv/popular?language=fr-FR&page=${page}`)
    ]);
    
    const newData = {
      movies: moviesRes.data.results as MoviesType[],
      series: seriesRes.data.results as MoviesType[]
    };

    // Accumulation ici
    if (page === 1) {
      setMovies(newData.movies);
      setSeries(newData.series);
    } else {
      setMovies((prev) => [...prev, ...newData.movies]);
      setSeries((prev) => [...prev, ...newData.series]);
    }

    return newData;
  }


  function loadMore() {
    setPage((prev) => prev+1)
    
    console.log(page)
  }

  return { movies, series, loading:isLoading, error:isError, loadMore, data, refetch };
}
