import "./Movies.css"

export function Movies({ movies, isLoading, showMovies, aiLoading}) {
  
  
  return (
    <>
      {isLoading || aiLoading ? (
        <p className="movies-loading">{aiLoading ? "AI is thinking..." : "Movies Loading..."}</p>
      ) : (
        <div className="container-1">
          <>
            {showMovies &&
              movies.map((movie) => {
                return (
                  <div key={movie.imdbID}>
                    <img src={movie.Poster} height="200" width="180" />
                    <div className="movie-title">
                      Title: <span>{movie.Title}</span>
                    </div>
                    <div className="movie-year">
                      Year: <span>{movie.Year}</span>
                    </div>
                  </div>
                );
              })}
          </>
        </div>
      )}
    </>
  );
}
