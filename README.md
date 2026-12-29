# Suyash Ghunake — AI Engineer Portfolio

A minimal editorial portfolio built with **React**, **Vite**, **JavaScript** and **plain CSS**. No TypeScript, Tailwind or UI libraries.

## Style Rules

- **Colour palette:** defined once in `src/styles/theme.css` (`--bg-canvas`, `--text-display`, `--accent-primary`, `--btn-text`, `--text-heading`, `--text-body`, `--border-subtle`, `--neutral-mid`, `--neutral-dark`).
- **Fonts:** `Anton` for uppercase headlines and `Manrope` for all other text.
- **Look:** generous spacing, thin hairline dividers, pill buttons and no gradients.

## Project Structure

```text
public/
  images/
    suyash-portrait.svg   # Transparent-background portrait placeholder
src/
  sections/               # One JSX file and one CSS file per section
    Navbar.jsx / Navbar.css
    Home.jsx / Home.css
    About.jsx / About.css         (placeholder title only)
    Skills.jsx / Skills.css       (placeholder title only)
    Projects.jsx / Projects.css   (placeholder title only)
    Experience.jsx / Experience.css (placeholder title only)
    Contact.jsx / Contact.css     (placeholder title only)
  styles/
    theme.css             # Colours, fonts and layout variables
    global.css            # Base resets and shared classes
  content.js              # All text, links and image paths in one file
  App.jsx                 # Places sections in order
  main.jsx                # React entry point
index.html                # Page shell and Google Fonts links
```

## 1. How to Run the Site

Make sure [Node.js](https://nodejs.org/) is installed, then run:

```bash
# Install dependencies (only needed once)
npm install

# Start the local development server
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

To build for production and preview the built site:

```bash
npm run build
npm run preview
```

## 2. How to Change Text and Links

All visible text, navigation links, button labels and image paths live in **`src/content.js`**. Edit any value there and save — the layout files do not need to change.

For example:

```js
export const homeContent = {
  headline: 'AI ENGINEER',
  name: 'Suyash Ghunake',
  subtitle: 'Smarter Systems',
  description: 'I build RAG, search and LLM applications with reliable backends.',
  ctaButton: {
    label: 'View Projects',
    href: '#projects',
  },
};
```

## 3. How to Add Your Black-and-White Photo

1. Export your portrait photo with the **background removed** as a transparent **PNG** or **WebP** (for example `suyash-portrait.png`).
2. Save it inside **`public/images/`**.
3. Open **`src/content.js`** and update `homeContent.portrait.src`:

```js
portrait: {
  src: '/images/suyash-portrait.png',
  alt: 'Black-and-white portrait of Suyash Ghunake',
},
```

The CSS in `Home.css` automatically applies black-and-white styling (`filter: grayscale(100%) contrast(1.06)`), keeps the photo anchored flush to the bottom edge, and layers it in front of the `AI ENGINEER` headline.

## 4. How to Change Colours and Fonts

All colours and fonts are defined once in **`src/styles/theme.css`**:

```css
:root {
  --bg-canvas: #E5E8CE;
  --text-display: #789575;
  --accent-primary: #394D38;
  --btn-text: #E5E8CE;
  --text-heading: #3E523C;
  --text-body: #546952;
  --border-subtle: #C4CAAE;
  --neutral-mid: #6E726A;
  --neutral-dark: #252A24;
  --font-display: 'Anton', Impact, 'Arial Narrow', sans-serif;
  --font-body: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

If you change font families, also update the Google Fonts `<link>` in **`index.html`**.

## 5. How to Fill In or Add a New Section

### Filling in an existing placeholder section
Each section below Home (`About`, `Skills`, `Projects`, `Experience`, `Contact`) already has its own `.jsx` and `.css` file in `src/sections/`. When you are ready to build one:
1. Add the section's text and links to its object in `src/content.js`.
2. Build its markup inside `src/sections/<Name>.jsx`.
3. Style it inside `src/sections/<Name>.css` using only the CSS variables defined in `src/styles/theme.css`.

### Adding a brand-new section
1. Add its content object to `src/content.js` (and optionally add a link to `navLinks`).
2. Create `src/sections/MySection.jsx` and `src/sections/MySection.css`.
3. Import `MySection` in `src/App.jsx` and place `<MySection />` inside `<main>`.
