import { Movie } from "../../types/movie";
import OptimizedImage from "../OptimizedImage/OptimizedImage";

type MovieCardProps = {
  movie: Movie;
  onSelect?: (id: string) => void;
};

export default function MovieCard({ movie, onSelect }: MovieCardProps) {
  return (
    <article
      onClick={() => onSelect?.(movie.imdbID)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${movie.Title}`}
    >
      <OptimizedImage
        src={movie.Poster}
        alt={`Poster of ${movie.Title}`}
        width={200}
        height={300}
        priority={false}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </article>
  );
}
