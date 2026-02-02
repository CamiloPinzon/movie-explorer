import { memo } from "react";

import MovieCard from "../MovieCard/MovieCard";
import { Movie } from "../../types/movie";

type MovieListProps = {
  movies: Movie[];
};

const MovieList = memo(function MovieList({ movies }: MovieListProps) {
  if (!movies.length) {
    return <p>No movies found</p>;
  }

  return (
    <section>
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </section>
  );
});

export default MovieList;
