# Eleventy Migration Plan

## Current State
- Single-page static site with custom `build.js` script
- `templates/index.html` with `{{placeholder}}` syntax
- `lang/en.json` and `lang/fr.json` for translations
- GitHub Actions workflow deploys `_site/` to Pages

## Target Structure

```
cornerstone/
├── .github/workflows/deploy.yml    ← updated (npx eleventy)
├── .gitignore                      ← updated (node_modules, _site)
├── .eleventy.js                    ← NEW: Eleventy config
├── package.json                    ← updated (eleventy dependency + scripts)
├── src/
│   ├── _data/
│   │   ├── en.json                 ← moved from lang/en.json
│   │   └── fr.json                 ← moved from lang/fr.json
│   ├── _includes/
│   │   ├── base.html               ← NEW: main layout (head, scripts, tailwind config)
│   │   ├── nav.html                ← NEW: shared navigation bar
│   │   └── footer.html             ← NEW: shared footer
│   ├── en/
│   │   ├── en.json                 ← NEW: { "lang": "en" } directory data file
│   │   └── index.html              ← English home page content
│   ├── fr/
│   │   ├── fr.json                 ← NEW: { "lang": "fr" } directory data file
│   │   └── index.html              ← French home page content
│   ├── css/
│   │   └── styles.css              ← moved from css/styles.css
│   ├── js/
│   │   └── main.js                 ← moved from js/main.js
│   └── assets/                     ← moved from assets/
│       ├── favicon.ico
│       ├── images/
│       └── logos/
├── CNAME                           ← stays at root (copied to _site by config)
```

## Output (_site/)

```
_site/
├── index.html                      ← English home (cornerstoneinstitute.ca/)
├── fr/
│   └── index.html                  ← French home (cornerstoneinstitute.ca/fr/)
├── css/styles.css
├── js/main.js
├── assets/
│   ├── favicon.ico
│   ├── images/
│   └── logos/
└── CNAME
```

## Step-by-Step Plan

### Step 1: Install Eleventy
- `npm install @11ty/eleventy --save-dev`
- Update `package.json` scripts:
  - `"build": "npx @11ty/eleventy"`
  - `"dev": "npx @11ty/eleventy --serve"`

### Step 2: Create `.eleventy.js` config
- Set input directory to `src/`
- Set output directory to `_site/`
- Add passthrough copy for `css/`, `js/`, `assets/`
- Copy `CNAME` from root to `_site/`
- Register a custom `i18n` filter or global data function that loads the correct JSON based on `lang`
- Set Nunjucks as the HTML template engine

### Step 3: Create layouts
- **`src/_includes/base.html`**: Full HTML skeleton — `<head>`, meta tags, Google Analytics, Tailwind config, Font Awesome, `{% include "nav.html" %}`, `{{ content | safe }}`, `{% include "footer.html" %}`, scripts
- **`src/_includes/nav.html`**: Navigation bar with language toggle (uses `i18n` data)
- **`src/_includes/footer.html`**: Footer (uses `i18n` data)

### Step 4: Move translation data
- Move `lang/en.json` → `src/_data/en.json`
- Move `lang/fr.json` → `src/_data/fr.json`
- Create `src/en/en.json` with `{ "lang": "en" }` (Eleventy directory data file)
- Create `src/fr/fr.json` with `{ "lang": "fr" }` (Eleventy directory data file)
- In `.eleventy.js`, add a computed data function that loads `src/_data/{{ lang }}.json` as `i18n`

### Step 5: Create page content files
- **`src/en/index.html`**: English home page, front matter `layout: base.html`, body is only the section content (hero, about, mission, support, contact)
- **`src/fr/index.html`**: French home page, identical structure, same `{{ i18n.key }}` references — loads French data automatically because it's in the `fr/` directory

### Step 6: Move static assets
- Move `css/` → `src/css/`
- Move `js/` → `src/js/`
- Move `assets/` → `src/assets/`

### Step 7: Update GitHub Actions workflow
- Change build command from `node build.js` to `npm run build`
- Add `npm ci` step (since we now have a real dependency)

### Step 8: Update .gitignore
- Add `node_modules/`
- Keep `_site/`

### Step 9: Clean up old files
- Delete `build.js`
- Delete `templates/` directory
- Delete `lang/` directory
- Delete root `index.html` (no longer used)
- Delete `create_favicon.py` and `extract_colors.py` (optional, unrelated to build)

### Step 10: Test
- Run `npm run dev` → verify http://localhost:8080 (English) and http://localhost:8080/fr/ (French)
- Verify all images, CSS, JS load on both language versions
- Verify language toggle links work
- Verify contact form works
- Verify `hreflang` tags are present

## How i18n Works in This Setup

Each page in `src/en/` automatically gets `lang: "en"` from the directory data file. The `.eleventy.js` config has a computed data function that does:

```js
eleventyComputed: {
    i18n: (data) => require(`./src/_data/${data.lang}.json`)
}
```

In any template, you use `{{ i18n.hero_title }}` and it resolves to the correct language.

## How to Add a New Page (e.g., Statement of Faith)

1. Add translation keys to `src/_data/en.json` and `src/_data/fr.json`
2. Create `src/en/statement-of-faith.html`:
   ```html
   ---
   layout: base.html
   ---
   <section class="pt-32 pb-20">
       <h1>{{ i18n.sof_title }}</h1>
       <p>{{ i18n.sof_p1 }}</p>
   </section>
   ```
3. Create `src/fr/statement-of-faith.html` (identical content — `{{ i18n.sof_title }}` loads French automatically)
4. It appears at `/statement-of-faith/` and `/fr/statement-of-faith/`

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local dev server with hot reload (http://localhost:8080) |
| `npm run build` | Generate `_site/` for production |
