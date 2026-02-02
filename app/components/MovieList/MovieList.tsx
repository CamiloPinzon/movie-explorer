import MovieCard from "../MovieCard/MovieCard";
import { Movie } from "../../types/movie";

type MovieListProps = {
  movies: Movie[];
};

export default function MovieList({ movies }: MovieListProps) {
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
}
