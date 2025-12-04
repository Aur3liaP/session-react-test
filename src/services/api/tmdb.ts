import axios from "axios";

const API_TOKEN = import.meta.env.VITE_API_TOKEN || "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlZDI4ODc3ODhkZTdlZjdkM2UyNjc3NWUyMGNhYjM2NCIsIm5iZiI6MTc2Mzk3NjUyMS41Miwic3ViIjoiNjkyNDI1NDk0MzY5NzI2ZDIyZGQ0ZWVmIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.ahp0gWrgBKALs2zhZI4WdGnEQFE8Nwy_ucZ66xlXEpY";

export const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_TOKEN}`,
  },
});