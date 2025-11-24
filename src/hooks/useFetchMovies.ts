import { useEffect, useState } from "react";
import type { MoviesType } from "../types/MoviesType";
import { tmdb } from "../api/tmdb";

export function useFetchMovies() {
  const [movies, setMovies] = useState<MoviesType[]>([]);
  const [series, setSeries] = useState<MoviesType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  function fetchData(page : number) {

    const moviesRequest = tmdb.get(`/movie/popular?language=fr-FR&page=${page}`);
    const seriesRequest = tmdb.get(`/tv/popular?language=fr-FR&page=${page}`);

    Promise.all([moviesRequest, seriesRequest])
      .then(([moviesRes, seriesRes]) => {
        if (page === 1) {
          setMovies(moviesRes.data.results);
          setSeries(seriesRes.data.results);
        } else {
          setMovies((prev) => [...prev, ...moviesRes.data.results]);
          setSeries((prev) => [...prev, ...seriesRes.data.results]);
        }
        setError(null);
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
    fetchData(page);
  }, [page]);

  function loadMore() {
    setPage((prev) => prev+1)
    
    console.log(page)
  }

  return { movies, series, loading, error, loadMore };
}