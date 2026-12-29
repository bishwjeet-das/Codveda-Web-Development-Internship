import WeatherIcon from "./WeatherIcon.jsx";
import { convertTemp, formatTemp, getWeatherInfo } from "../utils/weatherApi.js";

export default function DailyForecast({ data, unit }) {
  const { daily } = data;
  if (!daily?.time?.length) return null;

  const weekMin = Math.min(...daily.temperature_2m_min);
  const weekMax = Math.max(...daily.temperature_2m_max);

  const days = daily.time.map((dateStr, idx) => {
    const date = new Date(`${dateStr}T00:00:00`);
    const dayLabel =
      idx === 0
        ? "Today"
        : date.toLocaleDateString("en-US", { weekday: "short" });

    const low = daily.temperature_2m_min[idx];
    const high = daily.temperature_2m_max[idx];
    const convMin = convertTemp(weekMin, unit);
    const convMax = convertTemp(weekMax, unit);
    const convSpan = Math.max(convMax - convMin, 1);

    const leftPct = ((convertTemp(low, unit) - convMin) / convSpan) * 100;
    const widthPct = Math.max(
      12,
      ((convertTemp(high, unit) - convertTemp(low, unit)) / convSpan) * 100
    );

    return {
      key: dateStr,
      day: dayLabel,
      info: getWeatherInfo(daily.weather_code[idx], 1),
      low,
      high,
      rain: daily.precipitation_probability_max?.[idx] ?? 0,
      leftPct: Math.min(leftPct, 100 - widthPct),
      widthPct: Math.min(widthPct, 100),
    };
  });

  return (
    <section className="panel-card" aria-label="7-day forecast">
      <h3 className="panel-title">7-Day Forecast</h3>
      <div className="daily-list">
        {days.map((item) => (
          <div className="daily-row" key={item.key}>
            <span className="daily-day">{item.day}</span>
            <div className="daily-condition">
              <WeatherIcon type={item.info.icon} size={30} />
              <span className="daily-rain">{item.rain > 0 ? `${item.rain}%` : "—"}</span>
            </div>
            <span className="daily-low">{formatTemp(item.low, unit)}</span>
            <div className="temp-bar-track" aria-hidden="true">
              <div
                className="temp-bar-fill"
                style={{
                  left: `${item.leftPct}%`,
                  width: `${item.widthPct}%`,
                }}
              />
            </div>
            <span className="daily-high">{formatTemp(item.high, unit)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
