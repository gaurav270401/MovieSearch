import MovieCard from './MovieCard.jsx';

function MovieGrid({ movies, onMovieClick }) {
  return (
    <div className="container-md mt-4">
      <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-sm-3 g-2">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            onClick={() => onMovieClick(movie)}
            className="col"
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieGrid;
