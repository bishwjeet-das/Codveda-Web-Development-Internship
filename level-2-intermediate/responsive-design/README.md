# INSIGHT — Multi-Tab Responsive 3D Gravity Website

A multi-tab responsive website combining **CSS Flexbox**, **CSS Grid**, **CSS 3D transforms**, and an interactive **3D gravity falling physics engine** — developed as **Level 2 — Task 1** of the **Codveda Technology Web Development Internship**.

## Objectives Covered

- **CSS Flexbox** for single-axis alignment (pill tab navigation bar, hero layout, controls toolbar, newsletter box, footer).
- **CSS Grid** for two-dimensional responsive layouts (portal cards, featured articles with spanning hero card, asymmetric photo gallery, category cards, stats grid).
- **Full Responsiveness** across desktop (`> 1060px`), tablet (`<= 1060px` / `<= 900px`), and mobile (`<= 680px` / `<= 480px`) viewports.

## New Multi-Tab & 3D Gravity Features

### 1. Accessible Multi-Tab Navigation (6 Tabs)
Switch seamlessly between views with hash-synced URLs (`#home`, `#articles`, `#gallery`, `#gravity`, `#categories`, `#about`), keyboard arrow support, and 3D perspective tab transitions:
- **Home** — Hero layout featuring a pure CSS **3D rotating cube** (`FLEX / GRID / 3D / UX / JS / CSS`) and quick tab portal cards.
- **Articles** — Category-filtered CSS Grid feed with 3D hover tilt and accessible Article Reader Modal.
- **Gallery** — Asymmetric photo gallery with 3D hover tilt and keyboard-accessible Lightbox.
- **3D Gravity Lab** — Full-screen HTML5 Canvas **3D perspective physics engine** where shaded cubes, octahedrons, and spheres tumble and fall under gravity onto a 3D wireframe floor grid with dynamic shadows, cursor repulsion, click-to-spawn, **Earth / Moon / Zero-G / Reverse** presets, **Shockwave**, and **+ Spawn 10** burst controls.
- **Explore** — Topic cards that switch straight to the Articles tab pre-filtered by category.
- **About** — Project overview, 2x2 stats grid, and validated newsletter subscription form.

### 2. Global `DROP 3D` Gravity Mode
Click **`⚡ DROP 3D`** in the header (on **any** tab) to collapse that tab's live cards and sections under real-time gravity physics with floor/wall bounces, 3D tumbling (`translate3d`, `rotateX/Y/Z`), and **drag-and-throw** pointer interaction. Press **`RESET 3D`**, **`R`**, **`Esc`**, or switch tabs to smoothly float every element back to its exact position.

## Technologies Used

- HTML5 (semantic landmarks, ARIA `tablist` / `tab` / `tabpanel` roles, modal accessibility)
- CSS3 (Flexbox, Grid, CSS 3D Transforms, Perspective, Custom Properties, Media Queries)
- Vanilla JavaScript (ES6+, HTML5 Canvas 3D Projection & Physics Engine)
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

Open `index.html` directly in any modern browser — zero build step or external physics libraries required.

## Author

**Bishwjeet Das**

- Email: bis51991214@gmail.com
- GitHub: [bishwjeet-das](https://github.com/bishwjeet-das)

---

Developed as part of the Codveda Technology Web Development Internship.
