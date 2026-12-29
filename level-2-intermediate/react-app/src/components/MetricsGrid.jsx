import { formatTemp, formatWind, getUvLabel } from "../utils/weatherApi.js";

function MetricCard({ label, value, detail, icon }) {
  return (
    <div className="metric-card">
      <div className="metric-head">
        <span className="metric-icon" aria-hidden="true">
          {icon}
        </span>
        <span className="metric-label">{label}</span>
      </div>
      <strong className="metric-value">{value}</strong>
      <span className="metric-detail">{detail}</span>
    </div>
  );
}

export default function MetricsGrid({ data, unit }) {
  const { current, daily } = data;
  const maxUv = daily?.uv_index_max?.[0] ?? 0;

  const metrics = [
    {
      label: "Feels Like",
      value: formatTemp(current.apparent_temperature, unit),
      detail: "Apparent temperature",
      icon: "🌡️",
    },
    {
      label: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      detail: current.relative_humidity_2m > 70 ? "Humid air" : "Comfortable",
      icon: "💧",
    },
    {
      label: "Wind Speed",
      value: formatWind(current.wind_speed_10m, unit),
      detail: current.wind_speed_10m > 25 ? "Breezy" : "Calm breeze",
      icon: "💨",
    },
    {
      label: "UV Index",
      value: maxUv.toFixed(1),
      detail: `Peak ${getUvLabel(maxUv)}`,
      icon: "☀️",
    },
    {
      label: "Pressure",
      value: `${Math.round(current.surface_pressure)} hPa`,
      detail: "Surface pressure",
      icon: "🧭",
    },
    {
      label: "Cloud Cover",
      value: `${current.cloud_cover}%`,
      detail: current.cloud_cover > 65 ? "Mostly cloudy" : "Clear patches",
      icon: "☁️",
    },
  ];

  return (
    <section className="metrics-section" aria-label="Weather metrics">
      <h3 className="panel-title">Atmospheric Conditions</h3>
      <div className="metrics-grid">
        {metrics.map((item) => (
          <MetricCard
            key={item.label}
            label={item.label}
            value={item.value}
            detail={item.detail}
            icon={item.icon}
          />
        ))}
      </div>
    </section>
  );
}
