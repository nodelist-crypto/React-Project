import "../css/Home.css";
import MovieCard from "../component/MovieCard";
import React, { useState, useEffect } from "react";
import { getPopularMovies, searchMovies } from "../services/api.js";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (error) {
        console.error("Error fetching popular movies:", error);
        setError("Failed to load popular movies. Please try again later.");
      } finally {
        setLoading(false);
        console.log("Finished fetching popular movies.");
      }
    };
    loadPopularMovies();
  }, []);

  const handleSearch = async(e) => {

    e.preventDefault();

    if(!searchQuery.trim()) return
    if(loading) return;
  
    setLoading(true);

    try {
      const searchedResults = await searchMovies(searchQuery);
      if( searchedResults && searchedResults.length > 0)
        {      
        setMovies(searchedResults);
        setError(null);}
        else{
              setMovies([]);
        setError("No movie found");

        }
    }
    catch (error) {
        console.error("Error searching movies:", error);
        setError("Failed to search movies. Please try again later.");

    }
    finally {
        setLoading(false);
    }  


};
  return (
    <div className="home">
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchQuery}
          className="search-input"
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button className="search-button" type="submit">
          Search
        </button>
      </form>


      {error && <p className="error-message">{error}</p>}

{loading?<p>Loading movies...</p>: <div className="movies-grid">
        {movies.map(
          (movie) =>
            movie.title.toLowerCase().startsWith(searchQuery) && (
              <MovieCard key={movie.id} movie={movie} />
            )
        )}
      </div>}
     
    </div>
  );
}

export default Home;
