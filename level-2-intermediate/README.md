<div align="center">

# Level 2 — Intermediate

**Responsive Web Design (Flexbox & Grid) & React Front-End Application**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![React](https://img.shields.io/badge/React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite%206-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)](#contributions)

*Codveda Technology Web Development Internship · Level 2 Summary*

</div>

---

## Contributions

| Task | Project | Highlights | Details |
| :--- | :--- | :--- | :--- |
| **Task 1** | **INSIGHT. — Multi-Tab Responsive Blog** | 5 accessible tabs (`Home`, `Articles`, `Gallery`, `Explore`, `About`), Flexbox + CSS Grid layouts, 3D editorial depth, category filtering, Article Reader Modal, Gallery Lightbox, and validated newsletter form | [`responsive-design/README.md`](responsive-design/README.md) |
| **Task 3** | **SkyCast — React Weather Dashboard** | Component-based React 18 + Vite 6 app with Open-Meteo live API, debounced city search, `localStorage` recent cities & `°C/°F` toggle, 12-hour strip, 6-metric grid, 7-day range bars, and 10s timeout handling | [`react-app/README.md`](react-app/README.md) |

---

## Task 1 Preview — INSIGHT. Multi-Tab Blog

### Explore Categories — 4-Column CSS Grid
![INSIGHT Explore Categories](responsive-design/screenshots/explore-categories.png)

### About Insight — Flexbox Split & `2×2` Stats Grid
![INSIGHT About Section](responsive-design/screenshots/about-section.png)

### Weekly Digest — Newsletter Form
![INSIGHT Newsletter Digest](responsive-design/screenshots/newsletter-digest.jpg)

---

## Task 3 Overview — SkyCast React App

- **Architecture:** `App.jsx` orchestrating reusable components (`Header`, `SearchBar`, `CurrentWeather`, `HourlyForecast`, `MetricsGrid`, `DailyForecast`, `WeatherIcon`).
- **Live Data:** Free, no-key [Open-Meteo](https://open-meteo.com/) Geocoding & Forecast APIs with 10-second timeout protection and retry state.
- **Persistence:** `localStorage` helpers for saving temperature unit preference (`°C` / `°F`) and recent searched cities.

```bash
cd level-2-intermediate/react-app
npm install
npm run dev
```

---

## Folder Structure

```text
level-2-intermediate/
├── react-app/                       # Task 3 — SkyCast React Weather Dashboard
│   ├── src/
│   │   ├── components/
│   │   └── utils/
│   ├── package.json
│   └── README.md
├── responsive-design/               # Task 1 — INSIGHT. Responsive Blog Website
│   ├── css/
│   ├── js/
│   ├── screenshots/
│   │   ├── about-section.png
│   │   ├── explore-categories.png
│   │   └── newsletter-digest.jpg
│   ├── index.html
│   └── README.md
└── README.md
```

---

## Related Documentation

- Full Level 2 specification: [`../documentation/LEVEL_2_INTERMEDIATE.md`](../documentation/LEVEL_2_INTERMEDIATE.md)
- Repository overview: [`../README.md`](../README.md)

<div align="center">
  <sub>Completed by <strong>Bishwjeet Das</strong> · Codveda Technology Web Development Internship</sub>
</div>
