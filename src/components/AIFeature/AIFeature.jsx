export function AIFeature({setMovies, mood, setMood, setAiLoading}) {
  const getAIRecommendations = async () => {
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
    <div>
      <input
        onChange={(event) => {
          setMood(event.target.value);
        }}
        type="search"
        placeholder="Enter your mood"
        value={mood}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            getAIRecommendations();
            setMood("");
          }
        }}
      />
      <button
        onClick={() => {
          getAIRecommendations();
          setMood("");
        }}
      >
        Search
      </button>
    </div>
  );
}
