import { useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar.jsx";
import MovieGrid from "../components/MovieGrid.jsx";
import MovieModal from "../components/MovieModal.jsx";
import Pagination from "../components/Pagination.jsx";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const fetchMovies = async (searchQuery, page = 1) => {
  setLoading(true);

  try {
    const res = await axios.get(
      `https://www.omdbapi.com/?apikey=${apiKey}&s=${searchQuery}&page=${page}`
    );

    if (res.data.Response === "True") {
      setMovies(res.data.Search);

      const total = Math.ceil(res.data.totalResults / 10); // FIXED
      setTotalPages(total);
    } else {
      setMovies([]);
      console.warn("OMDB Error:", res.data.Error);
    }
  } catch (err) {
    console.error("Network/API Error:", err);
    setMovies([]);
  } finally {
    setLoading(false);
  }
};


  const handleSearch = (text) => {
    if (!text) return;
    setQuery(text);
    setCurrentPage(1);
    setSearched(true);
    fetchMovies(text, 1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchMovies(query, page);
  };

  return (
    <div className="container mt-4 px-0">

      {/* ---------------- HEADER ---------------- */}
      <header className="text-center mb-5">
        <h1 className="fw-bold text-primary">🎬 MovieSearch World</h1>
        <p className="text-muted">
          Discover movies instantly — search, explore, enjoy!
        </p>
      </header>

      {/* Search bar */}
      <div className="mb-4">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* ---------------- LOADING ---------------- */}
      {loading && (
        <div className="d-flex justify-content-center align-items-center py-5">
          <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} />
        </div>
      )}

      {/* ---------------- MOVIES GRID ---------------- */}
      {!loading && (
        <>
          <div className="mb-4">
            <MovieGrid movies={movies} onMovieClick={handleMovieClick} />
          </div>

          {searched && movies.length === 0 && (
            <h4 className="text-center mt-4 text-muted">
              No Results Found 🙁
            </h4>
          )}
        </>
      )}

      {/* ---------------- PAGINATION ---------------- */}
      {searched && movies.length > 0 && (
        <div className="d-flex justify-content-center mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}

      {/* ---------------- MODAL ---------------- */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default HomePage;
