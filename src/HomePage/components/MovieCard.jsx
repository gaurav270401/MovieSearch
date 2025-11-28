function MovieCard({ movie }) {
  const poster = movie.Poster !== "N/A" ? movie.Poster : "/no-image.png";

  return (
    <div className="card h-100 rounded-4 shadow-sm">

      {/* FIXED HEIGHT POSTER FRAME — FULL CARD WIDTH */}
      <div
        className="w-100 bg-light rounded-top-4 overflow-hidden d-flex justify-content-center align-items-center"
        style={{ height: "260px" }}
      >
        <img
          src={poster}
          alt={movie.Title}
          loading="lazy"
          style={{
            width: "100%",        // takes the full width of the card
            height: "100%",       // fills the fixed height
            objectFit: "cover",   // crop perfectly without distortion
            objectPosition: "center"
          }}
        />
      </div>

      <div className="card-body text-center">
        <h6 className="card-title fw-semibold">{movie.Title}</h6>
        <p className="text-muted small">{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
