import { useEffect, useState } from "react";
import type { MoviesType } from "../types/MoviesType";

export function useFetchMovies() {
  const [movies, setMovies] = useState<MoviesType[]>([]);
  const [series, setSeries] = useState<MoviesType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_TOKEN = import.meta.env.VITE_TMDB_API_TOKEN;

  useEffect(() => {
    async function loadData() {
      try {
        const options = {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${API_TOKEN}`,
          },
        };

        setLoading(true);

        const moviesRes = await fetch(
          "https://api.themoviedb.org/3/movie/popular?language=fr-FR&page=1",
          options
        );
        const seriesRes = await fetch(
          "https://api.themoviedb.org/3/tv/popular?language=fr-FR&page=1",
          options
        );

        const moviesData = await moviesRes.json();
        const seriesData = await seriesRes.json();

        setMovies(moviesData.results);
        setSeries(seriesData.results);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les données TMDB.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [API_TOKEN]);

  return { movies, series, loading, error };
}
