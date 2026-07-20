import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieCast } from "../../services/tmdbApi";
import style from "./MovieCast.module.css";

function MovieCast() {
  const { movieId } = useParams();

  const [cast, setCast] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function getMovieCast() {
      try {
        const data = await fetchMovieCast(movieId);

        setCast(data);
        setError(false);
      } catch {
        setError(true);
      }
    }

    getMovieCast();
  }, [movieId]);

  if (error) {
    return <p>Something went wrong. Please try again later.</p>;
  }

  if (cast.length === 0) {
    return <p>We don't have any information about the cast.</p>;
  }

  return (
    <ul className={style.list}>
      {cast.map((actor) => (
        <li key={actor.cast_id}>
          {actor.profile_path && (
            <img
              src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
              alt={actor.name}
              width="100"
            />
          )}

          <p>{actor.name}</p>
          <p>Character: {actor.character}</p>
        </li>
      ))}
    </ul>
  );
}

export default MovieCast;
