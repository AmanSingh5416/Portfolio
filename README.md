# Aman Singh — Portfolio Website

> A bold, animated single-page portfolio for a MERN Stack Developer. Built with vanilla HTML, CSS, and JavaScript — powered by GSAP and Lenis.

---

## ✨ Features

- **Preloader Animation** — Name reveal with a loading bar that wipes up before the page enters
- **Custom Cursor** — Dual-layer cursor (dot + ring) with hover expansion effect
- **Hero Entrance** — Staggered text line animations triggered after preload
- **Smooth Scrolling** — Lenis-powered buttery scroll throughout the page
- **Horizontal Pinned Scroller** — Projects section scrolls horizontally as you scroll down (GSAP ScrollTrigger)
- **Parallax Background Text** — "MERN" ghost text parallaxes on the hero
- **ScrollTrigger Reveals** — About, Skills, and Contact sections animate in on scroll
- **Auto-hiding Nav** — Navbar hides on scroll down, reappears on scroll up
- **Responsive Design** — Mobile-friendly layout with media queries

---

## 🗂️ File Structure

```
portfolio/
├── index.html      # Markup & page structure
├── style.css       # All styles, CSS variables, animations
├── main.js         # GSAP animations, Lenis scroll, cursor logic
└── README.md       # You are here
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure & semantics |
| CSS3 | Styling, layout, CSS variables, keyframes |
| JavaScript (ES6+) | Interactivity & logic |
| [GSAP 3](https://greensock.com/gsap/) | Animations & ScrollTrigger |
| [Lenis](https://github.com/studio-freight/lenis) | Smooth scrolling |
| Google Fonts | Syne (display) + Space Mono (body) |

---

## 🚀 Getting Started

### Run Locally

No build tools or npm required. Just open the file:

```bash
# Clone or download the project
git clone https://github.com/your-username/portfolio.git
cd portfolio

# Open in browser
open index.html
# or just double-click index.html
```

> ⚠️ Keep all three files (`index.html`, `style.css`, `main.js`) in the **same folder** — they reference each other by relative path.

---

## 🌐 Deploy for Free

### Option 1 — Netlify (Drag & Drop, Easiest)
1. Go to [netlify.com](https://netlify.com) and sign up free
2. Drag your entire project folder onto the Netlify dashboard
3. Your site is live instantly at a `*.netlify.app` URL

### Option 2 — Vercel (CLI, Fastest)
```bash
npm i -g vercel
cd portfolio
vercel
```
Follow the prompts — live in ~30 seconds at a `*.vercel.app` URL.

### Option 3 — GitHub Pages (Free Forever)
1. Push the project to a GitHub repository
2. Go to **Settings → Pages → Branch: main → Save**
3. Live at `https://your-username.github.io/portfolio`

---

## 🎨 Customization

### Colors
Edit the CSS variables at the top of `style.css`:

```css
:root {
  --bg: #0a0a0a;        /* Background */
  --fg: #f0ece3;        /* Foreground / text */
  --accent: #ff4d00;    /* Primary accent (orange-red) */
  --accent2: #ffe600;   /* Secondary accent (yellow) */
  --muted: #444;        /* Muted text */
  --card-bg: #111;      /* Card backgrounds */
  --border: #222;       /* Border color */
}
```

### Personal Info
Update these in `index.html`:

- **Email** — Find `mailto:aman@example.com` and replace
- **GitHub** — Find `https://github.com/` and add your username
- **LinkedIn** — Find `https://linkedin.com/` and add your profile URL
- **Resume link** — Find `<a href="#" class="contact-link">↓ Resume</a>` and add your PDF link
- **Stats** — Update Years Coding, Projects Built, Happy Clients numbers in the About section
- **Projects** — Edit the 5 project cards in the `#horizTrack` section with your real projects

### Adding More Projects
Copy and paste a project card block inside `#horizTrack` in `index.html`:

```html
<div class="project-card">
  <div>
    <div class="project-num">06 / 06</div>
    <div class="project-title">Your Project<br>Name Here</div>
    <div class="project-desc">Short description of what the project does.</div>
  </div>
  <div class="project-tags">
    <span>React</span><span>Node</span><span>MongoDB</span>
  </div>
</div>
```

---

## 📦 External CDN Dependencies

These are loaded via CDN — no installation needed:

```html
<!-- GSAP Animation Library -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

<!-- Lenis Smooth Scroll -->
<script src="https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js"></script>

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
```

---

## 📄 License

This project is open source and free to use for personal portfolios. Feel free to fork, modify, and make it your own.

---

<p align="center">Built with 🔥 by <strong>Aman Singh</strong> — MERN Stack Developer</p>
