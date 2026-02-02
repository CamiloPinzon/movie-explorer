import { Movie } from "../types/movie";

type State = {
  movies: Movie[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
};

type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Movie[]; hasMore: boolean }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "RESET" }
  | { type: "NEXT_PAGE" }
  | { type: "CLEAR_ERROR" };

const initialState: State = {
  movies: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: false,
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
    case "CLEAR_ERROR":
      return { ...state, error: null };
    case "NEXT_PAGE":
      return { ...state, page: state.page + 1 };
    case "RESET":
      return initialState;
  }
}

export { reducer, initialState };
export type { State, Action };
