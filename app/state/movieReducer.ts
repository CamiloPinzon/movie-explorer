import { Movie } from "../types/movie";

type State = {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  page: number;
};

type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Movie[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "LOAD_MORE" };

const initialState: State = {
  movies: [],
  loading: false,
  error: null,
  page: 1,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      const uniqueMovies = Array.from(
        new Map(action.payload.map((movie) => [movie.imdbID, movie])).values(),
      );
      return {
        ...state,
        loading: false,
        movies: uniqueMovies,
      };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "LOAD_MORE":
      return { ...state, page: state.page + 1 };
  }
}

export { reducer, initialState };
export type { State, Action };
