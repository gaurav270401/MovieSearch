import { useEffect, useRef } from "react";


function MovieModal({ movie, onClose }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const modalElement = modalRef.current;
    const modal = new window.bootstrap.Modal(modalElement);

    modal.show();

    modalElement.addEventListener("hidden.bs.modal", onClose);

    return () => {
      modalElement.removeEventListener("hidden.bs.modal", onClose);
      modal.hide();

      document.body.classList.remove("modal-open");
      document.body.style.removeProperty("padding-right");

      const backdrop = document.querySelector(".modal-backdrop");
      if (backdrop) backdrop.remove();
    };
  }, []);

  return (
    <div className="modal fade" tabIndex="-1" ref={modalRef}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">{movie.Title}</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          <div className="modal-body text-center">

            {/* Poster */}
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="img-fluid mb-3"
              style={{ borderRadius: "8px" }}
            />

            {/* Details */}
            <p><strong>Title:</strong> {movie.Title}</p>
            <p><strong>Type:</strong> {movie.Type}</p>
            <p><strong>Year:</strong> {movie.Year}</p>
            <p><strong>imdbID:</strong> {movie.imdbID}</p>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default MovieModal;
