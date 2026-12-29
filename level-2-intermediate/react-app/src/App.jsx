import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CurrentWeather from "./components/CurrentWeather.jsx";
import MetricsGrid from "./components/MetricsGrid.jsx";
import HourlyForecast from "./components/HourlyForecast.jsx";
import DailyForecast from "./components/DailyForecast.jsx";
import { DEFAULT_CITY, fetchWeather } from "./utils/weatherApi.js";
import {
  loadRecentCities,
  loadUnit,
  saveRecentCity,
  saveUnit,
} from "./utils/storage.js";

export default function App() {
  const [unit, setUnit] = useState(() => loadUnit());
  const [recentCities, setRecentCities] = useState(() => loadRecentCities());
  const [selectedCity, setSelectedCity] = useState(
    () => loadRecentCities()[0] || DEFAULT_CITY
  );
  const [loadedCity, setLoadedCity] = useState(
    () => loadRecentCities()[0] || DEFAULT_CITY
  );
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);

  // Fetch live weather whenever city or manual refresh changes
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetchWeather(selectedCity, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setWeatherData(data);
          setLoadedCity(selectedCity);
          setLastUpdated(
            new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          );
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to fetch weather data.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [selectedCity, refreshTick]);

  const handleUnitChange = useCallback((nextUnit) => {
    setUnit(nextUnit);
    saveUnit(nextUnit);
  }, []);

  const handleSelectCity = useCallback((city) => {
    setSelectedCity(city);
    setRecentCities((prev) => saveRecentCity(city, prev));
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshTick((tick) => tick + 1);
  }, []);

  return (
    <div className="app-shell">
      <div className="bg-ambient" aria-hidden="true" />

      <div className="app-container">
        <Header
          unit={unit}
          onUnitChange={handleUnitChange}
          onRefresh={handleRefresh}
          isRefreshing={loading}
        />

        <SearchBar
          selectedCity={selectedCity}
          recentCities={recentCities}
          onSelectCity={handleSelectCity}
        />

        <main className="dashboard-main">
          {error && (
            <div className="state-banner error" role="alert">
              <p>{error}</p>
              <button type="button" onClick={handleRefresh}>
                Try Again
              </button>
            </div>
          )}

          {loading && !weatherData && (
            <div className="loading-state" role="status" aria-live="polite">
              <div className="loader-ring" />
              <p>Fetching live forecast for {selectedCity.name}...</p>
            </div>
          )}

          {weatherData && (
            <div className={`dashboard-grid ${loading ? "is-updating" : ""}`}>
              <div className="primary-column">
                <CurrentWeather
                  city={loadedCity}
                  data={weatherData}
                  unit={unit}
                  lastUpdated={lastUpdated}
                />
                <HourlyForecast data={weatherData} unit={unit} />
                <MetricsGrid data={weatherData} unit={unit} />
              </div>

              <div className="secondary-column">
                <DailyForecast data={weatherData} unit={unit} />
              </div>
            </div>
          )}
        </main>

        <footer className="app-footer">
          <p>
            Built with React &amp; Vite &middot; Live data by{" "}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open-Meteo
            </a>
          </p>
          <p>
            &copy; 2026 Bishwjeet Das &middot; Codveda Web Development Internship (Level 2 — Task 3)
          </p>
        </footer>
      </div>
    </div>
  );
}
