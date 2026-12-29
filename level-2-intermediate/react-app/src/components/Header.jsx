export default function Header({ unit, onUnitChange, onRefresh, isRefreshing }) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="5" fill="currentColor" />
            <path
              d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M19.07 4.93l-2.12 2.12M7.05 16.95l-2.12 2.12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <div>
          <h1>
            SKYCAST<span>.</span>
          </h1>
          <p className="brand-subtitle">Live React Weather Dashboard</p>
        </div>
      </div>

      <div className="header-controls">
        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button
            type="button"
            className={unit === "C" ? "active" : ""}
            aria-pressed={unit === "C"}
            onClick={() => onUnitChange("C")}
          >
            °C
          </button>
          <button
            type="button"
            className={unit === "F" ? "active" : ""}
            aria-pressed={unit === "F"}
            onClick={() => onUnitChange("F")}
          >
            °F
          </button>
        </div>

        <button
          type="button"
          className="refresh-btn"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh weather data"
          title="Refresh weather data"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={isRefreshing ? "spin" : ""}
          >
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
          <span>Refresh</span>
        </button>
      </div>
    </header>
  );
}
