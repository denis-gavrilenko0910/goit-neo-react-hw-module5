import { useEffect, useState, Suspense } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";
import { fetchMovieDetails } from "../../services/tmdbApi";
import style from "./MovieDetailsPage.module.css";

function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();

  const [backLinkHref] = useState(() => location.state ?? "/movies");
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getMovieDetails() {
      try {
        const data = await fetchMovieDetails(movieId);

        setMovie(data);
        setError(false);
      } catch {
        setError(true);
      }
    }

    getMovieDetails();
  }, [movieId]);

  if (error) {
    return <p>Something went wrong. Please try again later.</p>;
  }

  if (!movie) {
    return <p>Loading...</p>;
  }

  return (
    <main className={style.page}>
      <Link to={backLinkHref}>Go back</Link>

      <div>
        {movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            width="300"
          />
        )}

        <div>
          <h1>{movie.title}</h1>

          <p>User score: {Math.round(movie.vote_average * 10)}%</p>

          <h2>Overview</h2>
          <p>{movie.overview}</p>

          <h2>Genres</h2>
          <p>{movie.genres.map((genre) => genre.name).join(", ")}</p>
        </div>
      </div>

      <div>
        <h2>Additional information</h2>

        <ul>
          <li>
            <NavLink to="cast">Cast</NavLink>
          </li>
          <li>
            <NavLink to="reviews">Reviews</NavLink>
          </li>
        </ul>
      </div>

      <Suspense fallback={<p>Loading...</p>}>
        <Outlet />
      </Suspense>
    </main>
  );
}

export default MovieDetailsPage;
