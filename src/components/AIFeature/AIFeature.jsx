import { useState } from "react";
import "./AIFeature.css"

export function AIFeature({setMovies, mood, setMood, setAiLoading}) {

  const [errorMessage, setErrorMessage] = useState("")
  const getAIRecommendations = async () => {

     if (mood === "") {
      setErrorMessage("Please Enter your Mood");
      return;
    }

    setErrorMessage("");

    setAiLoading(true);

    const response = await fetch(`https://movie-backend-5097.onrender.com/recommendations?mood=${mood}`);
    const data = await response.json();
    const text = data.text;
    const movieNames = text.split("\n");

    const results = await Promise.all(
      movieNames.map((movie) => {
        return fetch(
          `https://movie-backend-5097.onrender.com/movies?s=${movie}`,
        ).then((res) => res.json());
      }),
    );

    const allMovies = results.flatMap((result) => result.Search || []);
    setMovies(allMovies);
    setAiLoading(false);
  };


  return (
    <div className="ai-feature">
      <div className="ai-search-position">
      <input
        onChange={(event) => {
          setMood(event.target.value);
          setErrorMessage("")
        }}
        type="search"
        className="search-bar"
        placeholder="Enter your mood"
        value={mood}
        onKeyDown={async (event) => {
          if (event.key === "Enter") {
            await getAIRecommendations();
            await setMood("");
          }
        }}
      />
      </div>
      <button
        className="ai-search-button"
        onClick={async () => {
          await getAIRecommendations();
          await setMood("");
        }}
      >
        Search
      </button>

      <div>{errorMessage && <div className="error-message">{errorMessage}</div>}</div>
    </div>
  );
}
