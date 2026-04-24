# Portfolio — Valentina Rey Cabas Miranda

Personal portfolio built with HTML, CSS and vanilla JavaScript.

---

## Project structure

```
├── index.html          # Main portfolio page
├── hobbies.html        # Hobbies and interests page
├── script.js           # JavaScript interactivity
├── styles.css          # Main stylesheet
├── styles_min.css      # Minified stylesheet
└── images/             # Site images
```

---

## Pages

**index.html**

Includes a fixed header with navigation, a temporary welcome banner, a hero section with an interactive button, an about me section with a two-column grid and expandable extra info, a project grid linked to GitHub, a contact form, and a footer.

**hobbies.html**

Includes a card grid with six hobbies (Photography, Reading, Hiking, Music, Personal Projects and Family), a photo mosaic gallery built with Flexbox and CSS Grid, and a link back to the main portfolio.

---

## JavaScript

| Function | Description |
|---|---|
| `ShowWelcome()` | Shows a welcome banner on page load and hides it after 3 seconds. |
| `ShowMenu()` | Opens and closes the mobile navigation menu. |
| `ChangeParagraph()` | Toggles the hero paragraph text on button click. |
| `ToggleExtra()` | Shows or hides the extra info block in the About section. |

---

## Styles

The CSS uses custom properties for consistent theming. The main ones are `--bg-primary`, `--accent`, `--text-primary` and `--text-muted`. Fonts are Playfair Display for headings and DM Sans for body text, both from Google Fonts.

The layout is responsive with two breakpoints: tablet (768px–991px) and mobile (up to 575px), where the hamburger menu activates and grids collapse to a single column.

---

## Usage

Open `index.html` directly in any modern browser. No server or external dependencies needed. Make sure the `images/` folder contains `1.jpg` through `4.jpg`.

---

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, custom properties, media queries)
- Vanilla JavaScript

---

Valentina Rey Cabas Miranda — Riwi, Barranquilla, 2026.
