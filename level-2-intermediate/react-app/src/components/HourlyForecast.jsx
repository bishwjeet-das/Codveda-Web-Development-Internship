import WeatherIcon from "./WeatherIcon.jsx";
import { formatTemp, getWeatherInfo } from "../utils/weatherApi.js";

export default function HourlyForecast({ data, unit }) {
  const { hourly, current } = data;
  if (!hourly?.time?.length) return null;

  // Match the current hour timestamp prefix to show the next 12 hours cleanly
  const currentPrefix = current.time.slice(0, 13);
  const startIndex = Math.max(
    0,
    hourly.time.findIndex((t) => t.startsWith(currentPrefix))
  );

  const items = hourly.time.slice(startIndex, startIndex + 12).map((timeStr, offset) => {
    const idx = startIndex + offset;
    const hourNum = Number(timeStr.slice(11, 13));
    const displayHour =
      offset === 0
        ? "Now"
        : `${hourNum % 12 === 0 ? 12 : hourNum % 12} ${hourNum >= 12 ? "PM" : "AM"}`;

    return {
      key: timeStr,
      time: displayHour,
      temp: hourly.temperature_2m[idx],
      rain: hourly.precipitation_probability?.[idx] ?? 0,
      info: getWeatherInfo(hourly.weather_code[idx], hourly.is_day?.[idx] ?? 1),
      isNow: offset === 0,
    };
  });

  return (
    <section className="panel-card" aria-label="Hourly forecast">
      <h3 className="panel-title">Next 12 Hours</h3>
      <div className="hourly-strip">
        {items.map((item) => (
          <div className={`hourly-item ${item.isNow ? "now" : ""}`} key={item.key}>
            <span className="hourly-time">{item.time}</span>
            <WeatherIcon type={item.info.icon} size={34} />
            <strong className="hourly-temp">{formatTemp(item.temp, unit)}</strong>
            <span className="hourly-rain">{item.rain}%</span>
          </div>
        ))}
      </div>
    </section>
  );
}
