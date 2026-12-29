import WeatherIcon from "./WeatherIcon.jsx";
import { formatTemp, getWeatherInfo } from "../utils/weatherApi.js";

export default function CurrentWeather({ city, data, unit, lastUpdated }) {
  const { current, daily, timezone } = data;
  const info = getWeatherInfo(current.weather_code, current.is_day);

  const todayMax = daily?.temperature_2m_max?.[0];
  const todayMin = daily?.temperature_2m_min?.[0];
  const rainChance = daily?.precipitation_probability_max?.[0] ?? 0;

  let localTime = "";
  try {
    localTime = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      hour: "numeric",
      minute: "2-digit",
      timeZone: timezone,
    }).format(new Date());
  } catch {
    localTime = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  return (
    <section className={`current-card theme-${info.theme}`} aria-label="Current weather">
      <div className="current-main">
        <div className="location-block">
          <div className="location-badge">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{[city.admin1, city.country].filter(Boolean).join(", ") || "Selected Location"}</span>
          </div>
          <h2>{city.name}</h2>
          <p className="local-time">{localTime}</p>
        </div>

        <div className="temp-display">
          <WeatherIcon type={info.icon} size={86} />
          <div className="temp-value">
            <span className="temp-number">{formatTemp(current.temperature_2m, unit)}</span>
            <span className="temp-condition">{info.label}</span>
          </div>
        </div>
      </div>

      <div className="current-footer">
        <div className="summary-pill">
          <span>High / Low</span>
          <strong>
            {formatTemp(todayMax, unit)} / {formatTemp(todayMin, unit)}
          </strong>
        </div>
        <div className="summary-pill">
          <span>Feels Like</span>
          <strong>{formatTemp(current.apparent_temperature, unit)}</strong>
        </div>
        <div className="summary-pill">
          <span>Rain Chance</span>
          <strong>{rainChance}%</strong>
        </div>
        {lastUpdated && (
          <div className="updated-note">Updated {lastUpdated}</div>
        )}
      </div>
    </section>
  );
}
