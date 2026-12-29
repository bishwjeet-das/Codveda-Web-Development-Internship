# Codveda Technology — Level 2 (Intermediate)

**Internship Domain:** Web Development  
**Duration:** 27 December 2026 – 27 January 2027  
**Level:** 2 — Intermediate  
**Selected Tasks:** Task 1 and Task 3

---

## 1. Selected Assignments

| Task   | Project                                      | Folder                                  | Status    |
| ------ | -------------------------------------------- | --------------------------------------- | --------- |
| Task 1 | Responsive Web Design with Flexbox and Grid  | `level-2-intermediate/responsive-design` | Completed |
| Task 3 | Introduction to Front-End Frameworks (React) | `level-2-intermediate/react-app`         | Completed |

---

## 2. Task 1 — Responsive Web Design with Flexbox and Grid (`INSIGHT.`)

### Objective

Build a responsive editorial blog and visual gallery webpage layout using CSS Flexbox and Grid that adapts smoothly across desktop, tablet, and mobile devices.

### Implemented Features

- **Flexbox Layouts:** Fixed glassmorphic navigation bar, hero structure, section headings, category filter pills, article card interiors, about split layout, newsletter bar, and footer.
- **CSS Grid Layouts:** Featured multi-column article feed with a spanning card (`grid-column: span 2`), asymmetric perspectives photo gallery (`span 2` rows/columns), 4-column category grid, and 2x2 stats grid.
- **Responsive Breakpoints:** Desktop (`> 1024px`), tablet (`<= 1024px`), and mobile (`<= 768px` and `<= 480px`) with an accessible mobile hamburger menu.
- **Interactive Enhancements:**
  - Accessible 6-tab navigation (`Home`, `Articles`, `Gallery`, `3D Gravity`, `Explore`, `About`) with hash routing, arrow-key support, and 3D enter transitions.
  - Pure CSS 3D rotating cube showcase in the hero and subtle 3D tilt-on-hover cards across tabs.
  - Dedicated **3D Gravity Lab** tab with perspective-projected falling cubes, octahedrons, and spheres, dynamic floor shadows, Earth/Moon/Zero-G/Reverse presets, click-to-spawn, cursor repulsion, and shockwave burst.
  - Global **`DROP 3D`** mode that collapses the active tab's DOM elements with 3D gravity, bounce, tumbling spin, and drag-and-throw physics.
  - Category filter tabs, accessible article reader modal, gallery lightbox, and newsletter validation.

### Technology Stack

- HTML5
- CSS3 (Flexbox, Grid, Custom Properties, Media Queries)
- Vanilla JavaScript (ES6+)
- Google Fonts (`Space Grotesk` & `Inter`)

### Project Structure

```text
level-2-intermediate/responsive-design/
├── assets/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
└── README.md
```

---

## 3. Task 3 — Introduction to Front-End Frameworks (`SkyCast`)

### Objective

Build a component-based weather dashboard application using React to demonstrate components, props, state management, and live API integration.

### Implemented Features

- **Modern React + Vite Setup:** Clean project architecture using React 18 and Vite 6.
- **Reusable Components:** `Header`, `SearchBar`, `CurrentWeather`, `HourlyForecast`, `MetricsGrid`, `DailyForecast`, and `WeatherIcon`.
- **State & Persistence:** React hooks (`useState`, `useEffect`, `useCallback`, `useRef`) plus `localStorage` persistence for temperature unit (`°C` / `°F`) and recent searched cities.
- **Live Data Integration:** Free, no-key Open-Meteo Geocoding & Forecast APIs with debounced city search autocomplete, dynamic weather themes, loading indicators, and error retry state.
- **Visualizations:** 12-hour scrollable forecast strip, 6-metric atmospheric grid, and 7-day forecast rows with scaled gradient temperature bars.

### Technology Stack

- React 18
- Vite 6
- Open-Meteo Weather & Geocoding APIs
- CSS3 (CSS Grid, Flexbox, Custom Properties)
- LocalStorage API

### Project Structure

```text
level-2-intermediate/react-app/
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

---

## 4. Progress Log

| Date       | Activity                             | Notes                                                        |
| ---------- | ------------------------------------ | ------------------------------------------------------------ |
| 29/12/2026 | Completed Task 1 (`INSIGHT.`)        | Responsive Flexbox & Grid blog, gallery, modals & validation |
| 29/12/2026 | Completed Task 3 (`SkyCast`)         | React + Vite weather app with Open-Meteo live API            |
| 29/12/2026 | Verified build and updated docs      | Level 2 documentation and tracker updated                    |

---

**Author:** Bishwjeet Das  
**GitHub:** [Codveda-Web-Development-Internship](https://github.com/bishwjeet-das/Codveda-Web-Development-Internship)
