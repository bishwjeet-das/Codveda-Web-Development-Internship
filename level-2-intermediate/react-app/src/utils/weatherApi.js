// Open-Meteo free weather API helpers (no API key required)

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export const DEFAULT_CITY = {
  name: "Kolkata",
  admin1: "West Bengal",
  country: "India",
  latitude: 22.5726,
  longitude: 88.3639,
};

export const QUICK_CITIES = [
  DEFAULT_CITY,
  {
    name: "Bengaluru",
    admin1: "Karnataka",
    country: "India",
    latitude: 12.9716,
    longitude: 77.5946,
  },
  {
    name: "Mumbai",
    admin1: "Maharashtra",
    country: "India",
    latitude: 19.076,
    longitude: 72.8777,
  },
  {
    name: "London",
    admin1: "England",
    country: "United Kingdom",
    latitude: 51.5072,
    longitude: -0.1276,
  },
  {
    name: "Tokyo",
    admin1: "Tokyo",
    country: "Japan",
    latitude: 35.6762,
    longitude: 139.6503,
  },
  {
    name: "New York",
    admin1: "New York",
    country: "United States",
    latitude: 40.7128,
    longitude: -74.006,
  },
];

// Maps WMO weather codes to human labels, icon types, and UI themes
export function getWeatherInfo(code, isDay = 1) {
  const map = {
    0: { label: isDay ? "Clear Sky" : "Clear Night", icon: isDay ? "clear-day" : "clear-night", theme: "clear" },
    1: { label: "Mainly Clear", icon: isDay ? "partly-cloudy-day" : "partly-cloudy-night", theme: "clear" },
    2: { label: "Partly Cloudy", icon: isDay ? "partly-cloudy-day" : "partly-cloudy-night", theme: "cloudy" },
    3: { label: "Overcast", icon: "cloudy", theme: "cloudy" },
    45: { label: "Foggy", icon: "fog", theme: "cloudy" },
    48: { label: "Rime Fog", icon: "fog", theme: "cloudy" },
    51: { label: "Light Drizzle", icon: "rain", theme: "rain" },
    53: { label: "Moderate Drizzle", icon: "rain", theme: "rain" },
    55: { label: "Dense Drizzle", icon: "rain", theme: "rain" },
    56: { label: "Freezing Drizzle", icon: "rain", theme: "snow" },
    57: { label: "Heavy Freezing Drizzle", icon: "rain", theme: "snow" },
    61: { label: "Light Rain", icon: "rain", theme: "rain" },
    63: { label: "Moderate Rain", icon: "rain", theme: "rain" },
    65: { label: "Heavy Rain", icon: "rain", theme: "rain" },
    66: { label: "Freezing Rain", icon: "snow", theme: "snow" },
    67: { label: "Heavy Freezing Rain", icon: "snow", theme: "snow" },
    71: { label: "Light Snow", icon: "snow", theme: "snow" },
    73: { label: "Moderate Snow", icon: "snow", theme: "snow" },
    75: { label: "Heavy Snow", icon: "snow", theme: "snow" },
    77: { label: "Snow Grains", icon: "snow", theme: "snow" },
    80: { label: "Light Showers", icon: "rain", theme: "rain" },
    81: { label: "Moderate Showers", icon: "rain", theme: "rain" },
    82: { label: "Violent Showers", icon: "storm", theme: "storm" },
    85: { label: "Light Snow Showers", icon: "snow", theme: "snow" },
    86: { label: "Heavy Snow Showers", icon: "snow", theme: "snow" },
    95: { label: "Thunderstorm", icon: "storm", theme: "storm" },
    96: { label: "Thunderstorm & Hail", icon: "storm", theme: "storm" },
    99: { label: "Severe Thunderstorm", icon: "storm", theme: "storm" },
  };

  return map[code] || { label: "Partly Cloudy", icon: "cloudy", theme: "cloudy" };
}

export function formatTemp(celsius, unit = "C") {
  if (celsius === undefined || celsius === null || Number.isNaN(celsius)) return "--";
  const value = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°`;
}

export function convertTemp(celsius, unit = "C") {
  return unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
}

export function formatWind(kmh, unit = "C") {
  if (kmh === undefined || kmh === null) return "--";
  if (unit === "F") {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function getUvLabel(uv) {
  if (uv === undefined || uv === null) return "";
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very High";
  return "Extreme";
}

const REQUEST_TIMEOUT_MS = 10000;

async function fetchWithTimeout(url, externalSignal) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(new Error("TIMEOUT")), REQUEST_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort(externalSignal?.reason);
  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timeoutId);
      const abortErr = new Error("Aborted");
      abortErr.name = "AbortError";
      throw abortErr;
    }
    externalSignal.addEventListener("abort", onExternalAbort, { once: true });
  }

  try {
    return await fetch(url, { signal: controller.signal });
  } catch (err) {
    if (controller.signal.aborted && !externalSignal?.aborted) {
      throw new Error("Request timed out. Please check your connection and try again.");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener("abort", onExternalAbort);
    }
  }
}

export async function searchCities(query, signal) {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;
  const res = await fetchWithTimeout(url, signal);
  if (!res.ok) {
    throw new Error("Unable to search cities right now.");
  }

  const data = await res.json();
  return (data.results || []).map((item) => ({
    name: item.name,
    admin1: item.admin1 || "",
    country: item.country || "",
    latitude: item.latitude,
    longitude: item.longitude,
  }));
}

export async function fetchWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "cloud_cover",
      "surface_pressure",
      "wind_speed_10m",
    ].join(","),
    hourly: [
      "temperature_2m",
      "precipitation_probability",
      "weather_code",
      "is_day",
      "uv_index",
    ].join(","),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max",
      "uv_index_max",
      "sunrise",
      "sunset",
    ].join(","),
    timezone: "auto",
    forecast_days: "7",
  });

  const res = await fetchWithTimeout(`${FORECAST_URL}?${params.toString()}`, signal);
  if (!res.ok) {
    throw new Error("Could not load weather data. Please try again.");
  }

  return res.json();
}
