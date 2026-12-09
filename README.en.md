[🇮🇹 Italiano](README.md) | 🇬🇧 English

# PAGINA DI PRESENTAZIONE - Personal portfolio

This repository contains the source code of the personal portfolio of **Lisa Irene Sciacca**, a Full Stack AI Developer student. The site is a single page presenting who I am, my skills and goals, my experience, my projects and how to contact me. It is meant for anyone who wants to know about my path and for whoever reviews the course project, and it is available in Italian and English with a high-readability theme.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css&logoColor=white) ![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Google Fonts](https://img.shields.io/badge/Google_Fonts-4285F4?style=flat-square&logo=googlefonts&logoColor=white)

---

> 🟡 **Project status:** home page complete and working; the `progetti.html` page is still under construction and the email and Discord links are placeholders. This file is updated as the project goes on.

## 📑 Table of contents

- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [How to Run the Project Locally](#-how-to-run-the-project-locally)
- [Project structure](#-project-structure)
- [Architecture, Responsive Design and Media Queries](#-architecture-responsive-design-and-media-queries)
- [DOM tree](#-dom-tree)
- [How it works](#-how-it-works)
- [Look and feel](#-look-and-feel)
- [Extras and details](#-extras-and-details)
- [Code conventions](#-code-conventions)
- [FAQ](#-faq)
- [Troubleshooting](#-troubleshooting)
- [Made by](#-made-by)

### ✨ Features

The site is written in plain HTML, CSS and JavaScript, with no frameworks or build step:

- **Hero**: a very large "Welcome" title, a short introduction, two buttons to Projects and Contacts, and my photo inside an arch-shaped window.
- **Skills and goals**: two panels with a column grid, switched with tabs (ARIA `tablist` pattern) that can also be used with the arrow keys, `Home` and `End`.
- **Experience**: a timeline (`ol.timeline`) of study and work experience, from the most recent to the oldest.
- **Projects**: six placeholder cards in a grid (3 columns on desktop, 2 on mobile) with image zoom and the project name on hover; the link goes to `progetti.html`.
- **Contacts**: a `mailto:` button and icons to GitHub, LinkedIn and Discord.
- **IT / EN language switch**: client-side translation of text, `aria-label`, `alt` and `title`, with the choice remembered in `localStorage`.
- **Accessible theme**: a switch (`role="switch"`) with high contrast, larger text and thicker borders.
- **Keyboard and screen reader accessibility**: skip link, clearly visible focus, sections labelled with `aria-labelledby` and an `aria-live` announcement when the language changes.

## 🛠️ Technologies Used

- **HTML5**: Semantic structure (`header`, `nav`, `main`, `section`, `figure`, `footer`) and ARIA attributes.
- **CSS3**: Custom properties, OKLCH colours, Grid, Flexbox, `clamp()`, media queries and themes through `data-theme`.
- **JavaScript (ES6+)**: Theme, tabs and translation, without libraries.
- **Google Fonts**: Atkinson Hyperlegible Next (400, 500, 700) and Cormorant Garamond (600, 700).

## 🚀 How to Run the Project Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/lisasciacca/Pagina-di-presentazione.git
   ```

2. **Open the site**:
   Open `index.html` in your browser or use an extension such as **Live Server** in VS Code. Nothing needs to be installed. Fonts are loaded from Google Fonts, so you need an internet connection to see them.

---

## 📁 Project structure

```text
.
├── css/
│   └── style.css                 styles, variables, themes and media queries
├── img/
│   ├── MyPhoto.png               photo in the arch window
│   ├── logo-placeholder.svg      placeholder logo in the header
│   ├── progetto-placeholder.svg  placeholder image for the project cards
│   └── sfondoLuna.jpg            image currently unused
├── js/
│   └── script.js                 theme, tabs and language switch
├── index.html                    main page (one-page)
├── progetti.html                 projects page, under construction
├── README.md                     documentation (Italian)
└── README.en.md                  documentation (English)
```

---

## 📱 Architecture, Responsive Design and Media Queries

The architecture is **one-page** for the home, plus a second page (`progetti.html`) that is still empty. The layout is fluid: titles and spacing use `clamp()` and relative units, and there are only a few breakpoints:

- **Mobile (≤720px)**: everything centred, single-column hero, projects grid on 2 columns, navbar with Projects and Contacts.
- **Tablet (721px - 900px)**: navbar hidden (logo and tools remain), two-column hero, skills on 2 columns.
- **Desktop (>900px)**: skills on 3 columns, projects grid on 3 columns.

Other media queries: `(hover: none)` to show project names even without hover, and `prefers-reduced-motion: reduce` to turn animations off.

---

## 🌳 DOM tree

* **`<body>`**:
  * `a.skip-link`: "Vai al contenuto" link to `#main`.
  * **`<header class="site-header">`**:
    * `a.logo`, `<nav>` with Projects and Contacts (hidden from 721px up) and `.header-tools` with `#langSwitch` and `#themeSwitch`.
  * **`<main id="main">`**:
    * **Hero (`#hero`)**: `h1#hero-title`, `.hero-lead`, `.hero-actions` with the two buttons and `figure.arch` with the photo.
    * **Skills (`#competenze`)**: `#skillsTabs` (tabs, hidden until the JS runs), `#panel-competenze` and `#panel-obiettivi`.
    * **Experience (`#esperienze`)**: `ol.timeline` with six entries.
    * **Projects (`#progetti`)**: `ul.projects-grid` with six `a.project` pointing to `progetti.html`.
    * **Contacts (`#contatti`)**: invitation, `mailto:` button and social links.
  * **`<footer>`**
  * `p#annuncio`: `aria-live` message, visible only to screen readers (`.sr-only`).

---

## ⚙️ How it works

`js/script.js` is a single self-invoking function split into three parts:

1. **Theme**: `applicaTema()` sets `data-theme` on `<html>` (`standard` or `accessibile`) and updates `aria-checked` on `#themeSwitch`. The choice is saved in `localStorage` under the key `tema`. A script in the `<head>` applies it before rendering to avoid flashes, and if nothing is saved it uses the accessible theme when the system asks for more contrast (`prefers-contrast: more`).
2. **Skills / Goals tabs**: the tabs are hidden by default and the JS reveals them, so without JavaScript both panels stay visible. It handles clicks, arrow keys, `Home` and `End`, the roving `tabindex` and the `hidden` attribute of the panels.
3. **Language switch**: the Italian text stays in the HTML. The `EN` dictionary maps each Italian sentence to its English translation; `raccogli()` stores the original texts of elements, `aria-label`, `alt` and `title`, and `applicaLingua()` replaces or restores them. The choice is saved in `localStorage` under the key `lingua` and announced in `#annuncio`.

---

## 🎨 Look and feel

The standard theme is light and delicate, with an almost white background tinted lilac, dark purple text and two accents: a deep purple (`oklch(48% 0.2 300)`) and a pink (`oklch(72% 0.14 350)`). All colours are in OKLCH and defined as CSS variables. The accessible theme switches to black, white and yellow (`oklch(90% 0.18 100)`) with cyan as the second accent, increases the text scale (`--font-scale` 1.15) and thickens the borders. In the standard theme headings use Cormorant Garamond, elegant and fairy-tale like; body text and the accessible theme's headings use Atkinson Hyperlegible Next, designed for maximum readability. Buttons have no background: they are links with an underline that expands on hover and focus.

---

## 💿 Extras and details

- **Accessible theme** Switch in the header that brings high contrast, larger text and thick borders; it also follows the system preference. Handled by html, css and js.
- **IT / EN language switch** Discreet text button in the header, with a spoken announcement of the change. Handled by html and js.
- **Animated underline on buttons** The line under the buttons grows on hover and keyboard focus; in the accessible theme it is always visible. Handled by css.
- **Skip link and visible focus** Link to skip the header and a clear outline on active elements. Handled by html and css.
- **Reduced motion** With `prefers-reduced-motion` animations are turned off. Handled by css.
- **Arch window** The photo is cropped inside an arch-shaped frame. Handled by css.

---

## 📝 Code conventions

- **camelCase** for variables and functions: `applicaTema()`, `applicaLingua()`.
- **UPPER_CASE** for fixed data, such as the `EN` dictionary and the `ATTRIBUTI` list.
- **Classic JavaScript** (`var` and `function`) inside a self-invoking function, with `try / catch` around `localStorage`; no `innerHTML`.
- **Class and id names** in lowercase with hyphens, such as `skills-cols` and `hero-actions`; comments in Italian.

---

## ❓ FAQ

**How do I change the language?**
With the `IT / EN` button at the top right. The choice is saved in the browser.

**How do I turn on the accessible theme?**
With the switch next to the language button. If the system asks for more contrast, the theme starts already on.

**Why is the Projects page empty?**
It is under construction: for now the six cards are placeholders and all lead to `progetti.html`.

**Can I use the site without JavaScript?**
Yes: the text stays in Italian, the theme is the standard one and the Skills and Goals sections are both visible.

---

## 🔧 Troubleshooting

| Problem | Solution |
| :--- | :--- |
| Fonts do not change and titles look like system fonts | Check your internet connection (fonts come from Google Fonts) and hard reload with `Ctrl + Shift + R`. |
| Language or theme are not remembered | The browser may be blocking `localStorage` (private mode or cookies disabled): allow it for the site. |
| The email button opens no program | The `mailto:` link is still a placeholder: replace it with your address in `index.html`. |
| The Discord icon goes nowhere | Its `href` is `#`: replace it with your profile. |
| A sentence stays in Italian when the language is English | It is missing from the `EN` dictionary in `js/script.js`: add the Italian / English pair. |

---

## 👥 Made by

| Person | Role |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | README, HTML, CSS, JavaScript |
