# Farooq Ahmed portfolio
Requires Node 22.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview   # check the production build

## Publish
1. Create a public GitHub repository named exactly `farooqchachar.github.io`.
2. Push these files (including `.github`) to `main`.
3. In Settings > Pages, set Source to **GitHub Actions**.
4. Watch the Actions tab. The site appears at `https://farooqchachar.github.io/`.

This is the GitHub user site, so `base` in `vite.config.js` is `/`. Other repositories with Pages appear at `https://farooqchachar.github.io/<repo>/` and need `base: '/<repo>/'` in their own Vite config.

## To supply
- **Profile photo:** `public/profile.jpg` (square, 800px+). The tab icons `favicon-32.png`, `favicon-64.png`, `favicon-192.png` and `apple-touch-icon.png` are round crops of it; recreate them if you change the photo.
- **Project images:** put them in `public/projects/` and set `image` in `src/data/projects.js`. Knowledge Streams and BusPro have generated covers until you add one. Use `fit:'contain'` for logos.
- **Colours:** edit the CSS variables at the top of `src/index.css` (`--acc` is the lime accent).
- To update the CV, replace `public/Farooq-Ahmed-CV.pdf`.

## CV
`public/Farooq-Ahmed-CV.pdf` is printed from `cv/cv.html`. To change it, edit the HTML, then print it to PDF with Chrome (A4, margins **Default**, **Background graphics** on, headers and footers off), or run:

    "C:/Program Files/Google/Chrome/Application/chrome.exe" --headless --no-pdf-header-footer --allow-file-access-from-files --print-to-pdf=public/Farooq-Ahmed-CV.pdf cv/cv.html
