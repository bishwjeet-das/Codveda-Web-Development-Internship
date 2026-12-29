# INSIGHT — Multi-Tab Responsive Blog Website

A modern multi-tab responsive blog website built with **CSS Flexbox**, **CSS Grid**, and subtle **3D depth effects** as **Level 2 — Task 1** of the **Codveda Technology Web Development Internship**.

## Objectives Covered

- **CSS Flexbox** for single-axis alignment (pill tab navigation bar, hero layout, category filters, card interiors, newsletter box, footer).
- **CSS Grid** for two-dimensional responsive layouts (quick-access tab cards, featured articles with a spanning hero card, asymmetric perspectives gallery, category cards, stats grid).
- **Full Responsiveness** across desktop (`> 1060px`), tablet (`<= 1060px` / `<= 900px`), and mobile (`<= 680px` / `<= 480px`) viewports.

## Features

- **5 Accessible Blog Tabs** (`Home`, `Articles`, `Gallery`, `Explore`, `About`) with hash-synced URLs (`#home`, `#articles`, `#gallery`, `#categories`, `#about`), keyboard arrow navigation, and smooth 3D perspective tab transitions.
- **Editorial Hero** featuring a pure CSS 3D rotating cube (`FLEX / GRID / TECH / UX / BLOG / CSS`) and subtle ambient lighting.
- **Subtle 3D Tilt-on-Hover** across article, gallery, category, and stat cards (respects `prefers-reduced-motion`).
- **Featured Articles** with category filter pills (`All Stories`, `Technology`, `Productivity`, `Learning`, `Design`) and an accessible **Article Reader Modal**.
- **Perspectives Gallery** built with an asymmetric CSS Grid and a keyboard-accessible **Lightbox** (`ArrowLeft` / `ArrowRight` / `Escape`).
- **Explore Topics** cards that jump straight to the filtered **Articles** tab.
- **Newsletter Subscription** form inside the **About** tab with client-side email validation and live status feedback (accessible via the header **SUBSCRIBE** button).

## Layout Architecture

| Section              | Primary Layout System             |
| -------------------- | --------------------------------- |
| Navigation Bar       | Flexbox (pill tab group)          |
| Hero Section         | Flexbox + pure CSS 3D cube        |
| Quick Tab Portals    | CSS Grid (`4 -> 2 -> 1` columns)  |
| Featured Articles    | CSS Grid (with spanning card)     |
| Perspectives Gallery | Asymmetric CSS Grid (`span 2`)    |
| Explore Categories   | CSS Grid (`4 -> 2 -> 1` columns)  |
| About & Stats        | Flexbox split + 2x2 CSS Grid      |
| Newsletter & Footer  | Flexbox                           |

## Technologies Used

- HTML5 (semantic landmarks, ARIA `tablist` / `tab` / `tabpanel` roles)
- CSS3 (Flexbox, Grid, CSS 3D Transforms, Custom Properties, Media Queries)
- Vanilla JavaScript (ES6+)
- Google Fonts (`Space Grotesk` & `Inter`)

## Project Structure

```text
responsive-design/
├── assets/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
└── README.md
```

## How to Run

Open `index.html` directly in any modern browser, or serve it locally with a static server (e.g. VS Code Live Server).

## Author

**Bishwjeet Das**

- Email: bis51991214@gmail.com
- GitHub: [bishwjeet-das](https://github.com/bishwjeet-das)

---

Developed as part of the Codveda Technology Web Development Internship.
