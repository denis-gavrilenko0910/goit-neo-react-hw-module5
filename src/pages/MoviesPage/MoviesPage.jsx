import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieList from "../../components/MovieList/MovieList";
import { searchMovies } from "../../services/tmdbApi";
import style from "./MoviesPage.module.css";

function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";

  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!query) {
      return;
    }

    async function getMovies() {
      try {
        const data = await searchMovies(query);

        setMovies(data);
        setError(false);
      } catch {
        setError(true);
      }
    }

    getMovies();
  }, [query]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const queryValue = form.elements.query.value.trim();

    if (!queryValue) {
      return;
    }

    setSearchParams({ query: queryValue });
  };

  return (
    <main className={style.page}>
      <form onSubmit={handleSubmit}>
        <input
          key={query}
          type="text"
          name="query"
          defaultValue={query}
          placeholder="Search movies"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p>Something went wrong. Please try again later.</p>}

      {query && movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}

export default MoviesPage;
