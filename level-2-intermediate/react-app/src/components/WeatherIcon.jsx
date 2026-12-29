// Reusable inline SVG weather icon component driven by props
export default function WeatherIcon({ type = "cloudy", size = 48 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    className: "weather-svg",
  };

  switch (type) {
    case "clear-day":
      return (
        <svg {...props}>
          <circle cx="32" cy="32" r="13" fill="#FFB347" />
          <g stroke="#FFB347" strokeWidth="3.2" strokeLinecap="round">
            <line x1="32" y1="7" x2="32" y2="13" />
            <line x1="32" y1="51" x2="32" y2="57" />
            <line x1="7" y1="32" x2="13" y2="32" />
            <line x1="51" y1="32" x2="57" y2="32" />
            <line x1="14.3" y1="14.3" x2="18.6" y2="18.6" />
            <line x1="45.4" y1="45.4" x2="49.7" y2="49.7" />
            <line x1="49.7" y1="14.3" x2="45.4" y2="18.6" />
            <line x1="18.6" y1="45.4" x2="14.3" y2="49.7" />
          </g>
        </svg>
      );

    case "clear-night":
      return (
        <svg {...props}>
          <path
            d="M41.5 14.2A19 19 0 1 0 49.8 40a15 15 0 0 1-8.3-25.8Z"
            fill="#C7D2FE"
          />
          <circle cx="46" cy="18" r="2" fill="#E0E7FF" />
          <circle cx="52" cy="26" r="1.5" fill="#E0E7FF" />
        </svg>
      );

    case "partly-cloudy-day":
      return (
        <svg {...props}>
          <circle cx="24" cy="24" r="10" fill="#FFB347" />
          <g stroke="#FFB347" strokeWidth="2.6" strokeLinecap="round">
            <line x1="24" y1="8" x2="24" y2="11" />
            <line x1="8" y1="24" x2="11" y2="24" />
            <line x1="12.7" y1="12.7" x2="14.8" y2="14.8" />
            <line x1="35.3" y1="12.7" x2="33.2" y2="14.8" />
          </g>
          <path
            d="M21 48h26a9 9 0 0 0 1.4-17.9A12.5 12.5 0 0 0 24.7 28a8.5 8.5 0 0 0-3.7 20Z"
            fill="#E2E8F0"
          />
        </svg>
      );

    case "partly-cloudy-night":
      return (
        <svg {...props}>
          <path
            d="M28 11a11 11 0 1 0 5.5 15 9 9 0 0 1-5.5-15Z"
            fill="#A5B4FC"
          />
          <path
            d="M21 48h26a9 9 0 0 0 1.4-17.9A12.5 12.5 0 0 0 24.7 28a8.5 8.5 0 0 0-3.7 20Z"
            fill="#CBD5E1"
          />
        </svg>
      );

    case "rain":
      return (
        <svg {...props}>
          <path
            d="M17 38h30a9 9 0 0 0 1.2-17.9A13 13 0 0 0 23.4 18 9 9 0 0 0 17 38Z"
            fill="#CBD5E1"
          />
          <g stroke="#38BDF8" strokeWidth="3" strokeLinecap="round">
            <line x1="22" y1="45" x2="19" y2="54" />
            <line x1="33" y1="45" x2="30" y2="54" />
            <line x1="44" y1="45" x2="41" y2="54" />
          </g>
        </svg>
      );

    case "storm":
      return (
        <svg {...props}>
          <path
            d="M17 36h30a9 9 0 0 0 1.2-17.9A13 13 0 0 0 23.4 16 9 9 0 0 0 17 36Z"
            fill="#94A3B8"
          />
          <path
            d="M34 36l-7 13h6l-3 10 11-15h-6l4-8h-5Z"
            fill="#FACC15"
          />
        </svg>
      );

    case "snow":
      return (
        <svg {...props}>
          <path
            d="M17 37h30a9 9 0 0 0 1.2-17.9A13 13 0 0 0 23.4 17 9 9 0 0 0 17 37Z"
            fill="#E2E8F0"
          />
          <g fill="#BAE6FD">
            <circle cx="22" cy="46" r="2.8" />
            <circle cx="32" cy="51" r="2.8" />
            <circle cx="42" cy="46" r="2.8" />
          </g>
        </svg>
      );

    case "fog":
      return (
        <svg {...props}>
          <g stroke="#94A3B8" strokeWidth="3.6" strokeLinecap="round">
            <line x1="12" y1="22" x2="52" y2="22" />
            <line x1="16" y1="32" x2="48" y2="32" />
            <line x1="10" y1="42" x2="54" y2="42" />
          </g>
        </svg>
      );

    default:
      return (
        <svg {...props}>
          <path
            d="M17 44h30a9.5 9.5 0 0 0 1.3-18.9A13.5 13.5 0 0 0 22.8 23 9.5 9.5 0 0 0 17 44Z"
            fill="#CBD5E1"
          />
        </svg>
      );
  }
}
