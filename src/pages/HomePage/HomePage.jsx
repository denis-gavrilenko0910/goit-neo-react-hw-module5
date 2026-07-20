import { useState, useEffect } from "react";
import { fetchTrendingMovies } from "../../services/tmdbApi";
import MovieList from "../../components/MovieList/MovieList";
import style from "./HomePage.module.css";

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getTrendingMovies = async () => {
      try {
        setIsLoading(true);
        setError(false);
        const data = await fetchTrendingMovies();
        setMovies(data);
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getTrendingMovies();
  }, []);

  return (
    <main className={style.page}>
      <h1>Trending today</h1>

      {isLoading && <p>Loading...</p>}
      {error && (
        <p>Something went wrong. Error: {error}. Please try again later.</p>
      )}
      {!isLoading && !error && <MovieList movies={movies} />}
    </main>
  );
};

export default HomePage;
