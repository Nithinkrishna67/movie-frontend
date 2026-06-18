import { useState } from 'react'
import "./Header.css"

export function Header({setMovies, setIsLoading, search, setSearch, showMovies, setShowMovies}) {
  const [errorFunction, setErrorFunction] = useState("");
  
  const movieShowButton = () => {
    setShowMovies(!showMovies);
  }

  const searchMovies = async () => {
    if (search === "") {
      setErrorFunction("Enter a Movie name");
      return;
    }

    setErrorFunction("");
    setIsLoading(true);
    const response = await fetch(`https://movie-backend-5097.onrender.com/movies?s=${search}`,
    );
    const data = await response.json();
    setMovies(data.Search || []);
    setIsLoading(false);
    setSearch("");
  };

  return (
    <>
      <div className="top-container">
      <div className="search-position">
        <input
          type="search"
          className="search-bar"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setErrorFunction("");
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              searchMovies();
            }
          }}
          placeholder="Enter movie name"
          size="24"
        />
        {errorFunction && <div className='error-message'>{errorFunction}</div>}
        </div>
        <button className="search-button" onClick={searchMovies}>
          <img src="search-icon.png" className="search-icon"></img>
        </button>
        <button
          className={showMovies ? "movie-stop-button" : "movie-show-button"}
          onClick={movieShowButton}
        >
          {showMovies ? "Stop Movies" : "Show Movies"}
        </button>
      </div>
      
    </>
  );
}
