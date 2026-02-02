import { Movie } from "../types/movie";

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_OMDB_BASE_URL;

type SearchResponse = {
  Search?: Movie[];
  totalResults?: string;
  Response?: "True" | "False";
  Error?: string;
};

export async function searchMovies(
  query: string,
  page = 1,
  signal?: AbortSignal,
) {
  const res = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}`,
    { signal },
  );

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }

  const json: SearchResponse = await res.json();

  if (json.Response === "False") {
    throw new Error(json.Error || "Unknown API error");
  }

  if (!Array.isArray(json.Search)) {
    throw new Error("Invalid API response format");
  }

  return {
    results: json.Search,
    total: Number(json.totalResults) || 0,
  };
}
