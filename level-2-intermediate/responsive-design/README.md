# INSIGHT — Responsive Web Design (Flexbox & CSS Grid)

A responsive editorial blog and visual perspectives website developed as **Level 2 — Task 1** of the **Codveda Technology Web Development Internship**.

## Objectives Covered

- **CSS Flexbox** for page alignment and single-axis layout components (navigation bar, hero structure, section headers, filter pills, article card interiors, about split layout, newsletter bar, footer).
- **CSS Grid** for two-dimensional editorial layouts (featured multi-column article feed with a spanning hero card, asymmetric perspectives photo gallery, responsive category cards, and statistics grid).
- **Full Responsiveness** across desktop (`> 1024px`), tablet (`<= 1024px`), and mobile (`<= 768px` and `<= 480px`) viewports.

## Features

- Fixed glassmorphic navigation bar that transitions smoothly on scroll with active section highlighting.
- Accessible mobile hamburger menu (`aria-expanded`, slide-down drawer, Escape support).
- Full-viewport dark hero section with subtle CSS grid overlay and ambient floating glow effects.
- Interactive **Category Filter Bar** (`All Stories`, `Technology`, `Productivity`, `Learning`, `Design`).
- Clicking any **Category Card** filters the articles feed and scrolls smoothly to the section.
- Interactive **Article Reader Modal** with full story content, tags, Escape key support, backdrop close, and focus restoration.
- Asymmetric **Perspectives Photo Gallery** with an interactive keyboard-accessible **Lightbox** (Arrow Left / Right / Escape).
- **Newsletter Subscription Form** with client-side email validation and live status feedback.
- Scroll reveal animations powered by `IntersectionObserver` (respects `prefers-reduced-motion`).

## Layout Architecture

| Section              | Primary Layout System             |
| -------------------- | --------------------------------- |
| Navigation Bar       | Flexbox                           |
| Hero Section         | Flexbox (with CSS Grid overlay)   |
| Featured Articles    | CSS Grid (with spanning card)     |
| Perspectives Gallery | Asymmetric CSS Grid (`span 2`)    |
| Explore Categories   | CSS Grid (`4 -> 2 -> 1` columns)  |
| About & Stats        | Flexbox split + 2x2 CSS Grid      |
| Newsletter & Footer  | Flexbox                           |

## Technologies Used

- HTML5 (semantic landmarks & ARIA attributes)
- CSS3 (Flexbox, Grid, Custom Properties, Media Queries, Transitions)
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

Open `index.html` directly in any modern browser, or serve it locally with a static server (e.g. VS Code Live Server or `npx serve`).

## Author

**Bishwjeet Das**

- Email: bis51991214@gmail.com
- GitHub: [bishwjeet-das](https://github.com/bishwjeet-das)

---

Developed as part of the Codveda Technology Web Development Internship.
