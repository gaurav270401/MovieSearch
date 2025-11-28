// Pagination to show all results
function Pagination({ currentPage, totalPages, onPageChange }) {
  const pageNumbers = [];

  // Show only around current page: (current-2) to (current+2) 
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, currentPage + 2);

  for (let i = start; i <= end; i++) {
    pageNumbers.push(i);
  }

  return (
    <nav className="d-flex justify-content-center mt-4">
      <ul className="pagination">

        {/* Previous */}
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          >
            &laquo;
          </button>
        </li>

        {/* Page Numbers */}
        {pageNumbers.map((num) => (
          <li key={num} className={`page-item ${currentPage === num ? "active" : ""}`}>
            <button className="page-link" onClick={() => onPageChange(num)}>
              {num}
            </button>
          </li>
        ))}

        {/* Next */}
        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
          >
            &raquo;
          </button>
        </li>

      </ul>
    </nav>
  );
}

export default Pagination;
