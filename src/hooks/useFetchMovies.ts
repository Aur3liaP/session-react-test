import { useEffect, useState } from "react";
import type { MoviesType } from "../types/MoviesType";
import { tmdb } from "../api/tmdb";

export function useFetchMovies() {
  const [movies, setMovies] = useState<MoviesType[]>([]);
  const [series, setSeries] = useState<MoviesType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function fetchData() {
    const moviesRequest = tmdb.get("/movie/popular?language=fr-FR&page=1");
    const seriesRequest = tmdb.get("/tv/popular?language=fr-FR&page=1");

    Promise.all([moviesRequest, seriesRequest])
      .then(([moviesRes, seriesRes]) => {
        console.log(seriesRes.data.results)
        setMovies(moviesRes.data.results);
        setSeries(seriesRes.data.results);
      })
      .catch((err) => {
        console.error(err);
        setError("Impossible de récupérer les données TMDB.");
      })
      .finally(() => {
        setLoading(false);
      });
    }

useEffect(() => {
    fetchData();
  }, []);

  return { movies, series, loading, error };
}