"use client";

import { useReducer, useRef } from "react";
import { reducer, initialState } from "./state/movieReducer";

import { searchMovies } from "./services/movies";
import { Movie } from "./types/movie";

import SearchBar from "./components/SearchBar/SearchBar";
import MovieList from "./components/MovieList/MovieList";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";

export default function Home() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const queryRef = useRef("");

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;

    queryRef.current = query;
    dispatch({ type: "FETCH_START" });

    try {
      const data = await searchMovies(query, 1);

      if (data.Response === "False") {
        throw new Error(data.Error);
      }

      dispatch({
        type: "FETCH_SUCCESS",
        payload: data.Search as Movie[],
      });
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload: "Failed to fetch movies",
      });
    }
  };

  return (
    <main>
      <SearchBar onSearch={handleSearch} />
      {state.loading && <Loader />}
      {state.error && <ErrorMessage message={state.error} />}
      <MovieList movies={state.movies} />
    </main>
  );
}
