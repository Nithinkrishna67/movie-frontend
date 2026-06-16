import { useState, useEffect } from "react";
import { Header } from "./components/Header/Header";
import { Movies } from "./components/Movies/Movies";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showMovies, setShowMovies] = useState(true);

  useEffect(() => {
    fetch(`https://movie-backend-5097.onrender.com/movies?s=movie`).then(
      (response) => {
        response.json().then((data) => {
          setMovies(data.Search || []);
          setIsLoading(false);
        });
      },
    );
  }, []);
  return (
    <>
      <Header
        setMovies={setMovies}
        setIsLoading={setIsLoading}
        search={search}
        setSearch={setSearch}
        showMovies={showMovies}
        setShowMovies={setShowMovies}
      />
      <Movies
        movies={movies}
        isLoading={isLoading}
        showMovies={showMovies}
      />
    </>
  );
}

export default App;
