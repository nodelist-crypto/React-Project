import "../css/Favorite.css"
import { useMovieContext } from "../context/MovieContext"
import MovieCard from "../component/MovieCard"; 
function Favorite() {
    const {favorites} = useMovieContext();

    if(favorites){
        return <div className = "favorites"> 
        <h2>My Favorite Movies</h2>
        <div className="movies-grid">
            {favorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
        </div>
    }
    return ( 
      <div className="favorites-empty">
        <h1>
            You have no favorite movies yet. Add some to see them here!
        </h1>
       
        </div>
    );

}

export default Favorite;
