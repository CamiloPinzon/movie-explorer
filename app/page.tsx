"use client";

import { useReducer, useRef, useCallback } from "react";
import { reducer, initialState } from "./state/movieReducer";

import { searchMovies } from "./services/movies";

import SearchBar from "./components/SearchBar/SearchBar";
import MovieList from "./components/MovieList/MovieList";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";

export default function Home() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const queryRef = useRef("");
  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const handleSearch = useCallback(async (query: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(async () => {
      if (!query.trim()) {
        dispatch({
          type: "FETCH_ERROR",
          payload: "Please enter a search term",
        });
        return;
      }

      abortRef.current?.abort();

      const controller = new AbortController();
      abortRef.current = controller;

      queryRef.current = query;

      dispatch({ type: "RESET" });
      dispatch({ type: "FETCH_START" });

      try {
        const { results, total } = await searchMovies(
          query,
          1,
          controller.signal,
        );

        dispatch({
          type: "FETCH_SUCCESS",
          payload: results,
          hasMore: results.length < total,
        });
      } catch (error) {
        dispatch({
          type: "FETCH_ERROR",
          payload:
            error instanceof Error
              ? error.message
              : "Unexpected error occurred",
        });
      }
    }, 500);
  }, []);

  const loadMore = async () => {
    if (state.loading || !state.hasMore) return;

    dispatch({ type: "FETCH_START" });

    try {
      const nextPage = state.page + 1;

      const { results, total } = await searchMovies(queryRef.current, nextPage);

      dispatch({ type: "NEXT_PAGE" });

      dispatch({
        type: "FETCH_SUCCESS",
        payload: results,
        hasMore: state.movies.length + results.length < total,
      });
    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload:
          error instanceof Error
            ? error.message
            : "Failed to load more results",
      });
    }
  };

  const handleClearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  return (
    <main>
      <SearchBar onSearch={handleSearch} />

      {state.loading && <Loader />}

      {state.error && (
        <ErrorMessage message={state.error} onClose={handleClearError} />
      )}

      <MovieList movies={state.movies} />

      {state.hasMore && !state.loading && (
        <button onClick={loadMore}>Load more</button>
      )}
    </main>
  );
}
