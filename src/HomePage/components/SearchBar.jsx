import { useState, useRef, useEffect } from "react";
import debounce from "lodash/debounce";

function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");
  const debouncedSearch = useRef(null);

  useEffect(() => {
    // debounce on search query
    debouncedSearch.current = debounce((query) => {
      onSearch(query);
    }, 600);

    return () => {
      debouncedSearch.current.cancel();
    };
  }, []); // runs only once

  useEffect(() => {
    if (value.trim() !== "") {
      debouncedSearch.current(value);
    }
  }, [value]);

  return (
    <div className="container mt-3">
      <input
        type="text"
        className="form-control"
        placeholder="Search movies..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
