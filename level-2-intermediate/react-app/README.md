# SkyCast — React Weather Application

A component-based weather dashboard built with **React** and **Vite** as **Level 2 — Task 3** of the **Codveda Technology Web Development Internship**.

> **Note:** Vite is used as the modern React build tool (replacing the deprecated `create-react-app` scaffolding while keeping the same component, props, and state architecture).

## Preview

![SkyCast React Weather Dashboard](screenshots/skycast-dashboard.jpg)

## Objectives Covered

- **Modern React Setup** using Vite (`@vitejs/plugin-react`).
- **Component-Based Architecture** splitting the interface into focused, reusable components.
- **Props & State Management** using `useState`, `useEffect`, `useCallback`, and `useRef`.
- **Live External API Integration** powered by the free, no-key [Open-Meteo API](https://open-meteo.com/) (Geocoding + Forecast).

## Features

- Live weather conditions with dynamic theme accents (`clear`, `cloudy`, `rain`, `storm`, `snow`).
- Worldwide **city search** with debounced autocomplete suggestions and keyboard `Escape` dismissal.
- **Popular & Recent City Chips** persisted in browser `localStorage`.
- **°C / °F Unit Toggle** persisted in `localStorage`, converting temperatures and wind speed instantly.
- **Next 12 Hours** horizontal scrollable forecast strip.
- **7-Day Forecast** panel with scaled visual temperature range bars.
- **Atmospheric Conditions Grid** displaying Feels Like, Humidity, Wind Speed, UV Index, Pressure, and Cloud Cover.
- Clean loading, updating, and error retry states.
- Custom inline SVG weather icons mapped from WMO weather codes.

## Component Architecture

| File                                | Responsibility                                                      |
| ----------------------------------- | ------------------------------------------------------------------- |
| `src/App.jsx`                       | Root state owner (city, weather data, unit, loading/error, refresh) |
| `src/components/Header.jsx`         | Brand title, °C / °F unit toggle, and manual refresh button         |
| `src/components/SearchBar.jsx`      | Debounced city search autocomplete + quick/recent city chips        |
| `src/components/CurrentWeather.jsx` | Hero temperature card, location, local time, and condition summary  |
| `src/components/HourlyForecast.jsx` | Next 12 hours forecast strip                                        |
| `src/components/MetricsGrid.jsx`    | 6-card grid of atmospheric metrics                                  |
| `src/components/DailyForecast.jsx`  | 7-day forecast rows with temperature range bars                     |
| `src/components/WeatherIcon.jsx`    | Reusable SVG weather icon component mapped by WMO weather code      |
| `src/utils/weatherApi.js`           | Open-Meteo fetch helpers, WMO mapping, and unit formatters          |
| `src/utils/storage.js`              | Safe `localStorage` helpers for unit and recent cities              |

## Project Structure

```text
react-app/
├── screenshots/
│   └── skycast-dashboard.jpg
├── src/
│   ├── components/
│   │   ├── CurrentWeather.jsx
│   │   ├── DailyForecast.jsx
│   │   ├── Header.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── MetricsGrid.jsx
│   │   ├── SearchBar.jsx
│   │   └── WeatherIcon.jsx
│   ├── utils/
│   │   ├── storage.js
│   │   └── weatherApi.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

```bash
cd level-2-intermediate/react-app
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Technologies Used

- React 18
- Vite 6
- Open-Meteo Weather & Geocoding APIs
- CSS3 (CSS Grid, Flexbox, Custom Properties)
- LocalStorage API

## Author

**Bishwjeet Das**

- Email: bis51991214@gmail.com
- GitHub: [bishwjeet-das](https://github.com/bishwjeet-das)

---

Developed as part of the Codveda Technology Web Development Internship.
