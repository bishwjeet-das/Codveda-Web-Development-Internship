<div align="center">

# INSIGHT.

**A modern, multi-tab responsive blog website crafted with CSS Flexbox, Grid & subtle 3D depth.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Design-Responsive-FF5A1F?style=for-the-badge)](#responsive-breakpoints)
[![Codveda Internship](https://img.shields.io/badge/Codveda-Level%202%20%C2%B7%20Task%201-22C55E?style=for-the-badge)](https://github.com/bishwjeet-das/Codveda-Web-Development-Internship)

*Built as **Level 2 — Task 1 (Responsive Web Design with Flexbox and Grid)** of the Codveda Technology Web Development Internship.*

</div>

---

## Visual Preview

### Explore Categories — 4-Column CSS Grid
> Interactive topic cards with subtle 3D tilt and accent hover state. Clicking any category switches directly to the **Articles** tab pre-filtered to that topic.

![INSIGHT Explore Categories Tab](screenshots/explore-categories.png)

### About Insight — Flexbox Split & Stats Grid
> Clean multi-tab pill navigation bar (`HOME`, `ARTICLES`, `GALLERY`, `EXPLORE`, `ABOUT`) paired with a Flexbox split layout and a `2×2` CSS Grid highlights panel.

![INSIGHT About Tab and Stats Grid](screenshots/about-section.png)

### Weekly Digest — Newsletter Subscription
> Accessible subscription form with client-side email validation, live status feedback, and quick jump access via the header **SUBSCRIBE ↗** button.

![INSIGHT Weekly Digest Newsletter](screenshots/newsletter-digest.jpg)

---

## Key Features

- **5 Accessible Blog Tabs** — `Home`, `Articles`, `Gallery`, `Explore`, and `About` with ARIA `tablist` / `tab` / `tabpanel` roles, URL hash routing (`#home`, `#articles`, `#gallery`, `#categories`, `#about`), and `ArrowLeft` / `ArrowRight` keyboard navigation.
- **Editorial Dark Theme & 3D Depth** — Obsidian dark palette (`#050505` / `#111111`) with energetic orange accents (`#FF5A1F`), smooth perspective tab transitions, subtle 3D tilt-on-hover cards, and a pure CSS 3D rotating cube (`FLEX / GRID / TECH / UX / BLOG / CSS`) in the hero.
- **Featured Articles Feed** — Multi-column CSS Grid with a spanning hero article card, category filter pills (`All Stories`, `Technology`, `Productivity`, `Learning`, `Design`), and a keyboard-accessible **Article Reader Modal**.
- **Perspectives Gallery** — Asymmetric CSS Grid photo gallery with a full **Lightbox** modal supporting `ArrowLeft`, `ArrowRight`, and `Escape`.
- **Newsletter Form Validation** — Instant inline error/success messaging with `aria-live="polite"` feedback.
- **Motion & Accessibility** — Respects `prefers-reduced-motion`, restores keyboard focus when closing modals, and clears modal scroll locks automatically on tab or hash changes.

---

## Layout Architecture (Flexbox + Grid)

| Section              | Layout System                    | Adaptation Across Viewports                  |
| -------------------- | -------------------------------- | -------------------------------------------- |
| Navigation Bar       | **Flexbox** (pill tab group)     | Collapses to hamburger drawer at `≤ 900px`   |
| Hero Section         | **Flexbox** + pure CSS 3D cube   | Stacks vertically & centers at `≤ 900px`     |
| Quick Tab Portals    | **CSS Grid**                     | `4 → 2 → 1` columns                          |
| Featured Articles    | **CSS Grid** (`span 2` hero card)| `3 → 2 → 1` columns                          |
| Perspectives Gallery | **Asymmetric CSS Grid**          | `4 → 2 → 1` columns                          |
| Explore Categories   | **CSS Grid**                     | `4 → 2 → 1` columns                          |
| About & Stats        | **Flexbox** split + **CSS Grid** | Stacks split layout; stats `2×2 → 1` column  |
| Newsletter & Footer  | **Flexbox**                      | Stacks cleanly on tablet & mobile            |

---

## Responsive Breakpoints

```text
Desktop   > 1060px   Full multi-column grids, pill tab bar, 3D editorial cube
Tablet    ≤ 1060px   2-column grids, stacked About & Newsletter layouts
Compact   ≤  900px   Hamburger mobile navigation drawer, centered hero layout
Mobile    ≤  680px   Single-column feeds, stacked cards & footer links
Small     ≤  480px   Full-width hero CTAs & single-column stats panel
```

---

## Project Structure

```text
responsive-design/
├── assets/
├── css/
│   └── style.css                # Design tokens, Flexbox/Grid layouts, 3D transitions & media queries
├── js/
│   └── script.js                # Tab router, filters, modals, lightbox, 3D tilt & form validation
├── screenshots/
│   ├── about-section.png
│   ├── explore-categories.png
│   └── newsletter-digest.jpg
├── index.html                   # Semantic HTML5 & accessible tab/modal markup
└── README.md
```

---

## Run Locally

No build step required — simply clone the repo and open `index.html` in any modern browser:

```bash
git clone https://github.com/bishwjeet-das/Codveda-Web-Development-Internship.git
cd Codveda-Web-Development-Internship/level-2-intermediate/responsive-design
```

Open `index.html` directly (or launch with **VS Code Live Server**).

---

## Author

**Bishwjeet Das**  
Email: [bis51991214@gmail.com](mailto:bis51991214@gmail.com) · GitHub: [@bishwjeet-das](https://github.com/bishwjeet-das)

---

<div align="center">
  <sub>Developed as part of the <strong>Codveda Technology Web Development Internship</strong> (27 Dec 2026 – 27 Jan 2027).</sub>
</div>
