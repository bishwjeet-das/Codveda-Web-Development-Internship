import { useEffect, useRef, useState } from "react";
import { QUICK_CITIES, searchCities } from "../utils/weatherApi.js";

export default function SearchBar({ selectedCity, recentCities, onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchError, setSearchError] = useState("");
  const containerRef = useRef(null);

  // Debounced geocoding lookup
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchError("");
      setIsSearching(false);
      return undefined;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      setSearchError("");
      try {
        const matches = await searchCities(trimmed, controller.signal);
        setResults(matches);
        setIsOpen(true);
      } catch (err) {
        if (err.name !== "AbortError") {
          setSearchError(err.message);
        }
      } finally {
        setIsSearching(false);
      }
    }, 320);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleChoose = (city) => {
    onSelectCity(city);
    setQuery("");
    setResults([]);
    setIsOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (results.length > 0) {
      handleChoose(results[0]);
      return;
    }

    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    setIsSearching(true);
    setSearchError("");
    try {
      const matches = await searchCities(trimmed);
      setResults(matches);
      if (matches.length > 0) {
        handleChoose(matches[0]);
      } else {
        setIsOpen(true);
      }
    } catch (err) {
      setSearchError(err.message);
      setIsOpen(true);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const chipCities = recentCities.length > 0 ? recentCities : QUICK_CITIES.slice(0, 5);

  return (
    <section className="search-section" aria-label="Search locations">
      <div className="search-wrapper" ref={containerRef}>
        <form className="search-form" onSubmit={handleSubmit} role="search">
          <svg
            className="search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length > 0 && setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search any city worldwide (e.g., Delhi, Tokyo, London)..."
            aria-label="Search city"
            autoComplete="off"
          />

          {isSearching && <span className="search-spinner" aria-hidden="true" />}
        </form>

        {isOpen && (query.trim().length >= 2 || searchError) && (
          <div className="search-dropdown" role="listbox" aria-label="City suggestions">
            {searchError && <p className="dropdown-empty error">{searchError}</p>}

            {!searchError && !isSearching && results.length === 0 && (
              <p className="dropdown-empty">No matching cities found.</p>
            )}

            {results.map((city) => (
              <button
                key={`${city.latitude}-${city.longitude}-${city.name}`}
                type="button"
                className="dropdown-item"
                role="option"
                onClick={() => handleChoose(city)}
              >
                <span className="city-primary">{city.name}</span>
                <span className="city-secondary">
                  {[city.admin1, city.country].filter(Boolean).join(", ")}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="chips-row">
        <span className="chips-label">
          {recentCities.length > 0 ? "Recent:" : "Popular:"}
        </span>
        <div className="chips-list">
          {chipCities.map((city) => {
            const isSelected =
              city.name === selectedCity.name && city.country === selectedCity.country;
            return (
              <button
                key={`${city.name}-${city.country}`}
                type="button"
                className={`city-chip ${isSelected ? "active" : ""}`}
                onClick={() => handleChoose(city)}
              >
                {city.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
