# Lindy Rutten — portfolio

Responsive React + JavaScript + SCSS implementation of the supplied portfolio reference.

## Run
Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

## Production
```sh
npm run build
npm run preview
```

Deploy the `dist` folder to a static host. Use an HTTP server to view the production build rather than opening index.html directly.

## Customize
- Components and content: `src/main.jsx`
- Responsive styles: `src/styles.scss`
- Artwork: `public/images/`
- Vite settings: `vite.config.js`

Header, Hero, About, Projects, ProjectDialog, and Contact are separate React components. Project cards open accessible native dialogs with Escape and outside-click dismissal. Includes mobile navigation, reduced-motion support, focus styles, and telephone/email links.

## Reference limitations
The Figma file could not be accessed. Portrait, mountain landscape, botanical decorations and watercolor textures now use the separately supplied original images. All 17 uploaded assets are included, including alternative portrait and mountain versions. Project thumbnails and logo still use screenshot crops because separate originals were not supplied. Typography uses system cursive fallbacks; exact Figma fonts were not supplied. About copy preserves the repeated text in the reference. Project detail text is intentionally minimal pending actual case studies. LinkedIn is displayed as text because no verified profile URL was supplied. Project category labels are editable presentation labels inferred from the imagery, not verified project specifications.

## Put on GitHub
Create an empty GitHub repository, then run in this folder:

```sh
git init
git add .
git commit -m "Build Lindy portfolio"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

No external repository has been created. Source and prebuilt `dist` are included in the downloadable ZIP; dependencies are excluded.
