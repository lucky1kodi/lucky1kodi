# Vinay Raju — Portfolio

A static portfolio made with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure
- `style.css` — visual styling
- `script.js` — public GitHub repository loading and LinkedIn link
- `assets/title-image.webp` — supplied title artwork

## Configure
Open `script.js` and change:
- `GITHUB_USERNAME` to your public GitHub username.
- `LINKEDIN_REVIEWS_URL` to the public LinkedIn post or reviews page.

No credentials, API tokens, OAuth, backend, or database are required.

## Run locally
Open `index.html` in a browser. For local testing, a simple static server is more reliable:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish
Upload the contents of this folder to a static host such as GitHub Pages. Keep the `assets` folder beside `index.html`.

## Notes
- GitHub repositories are fetched through GitHub's anonymous public API and are subject to its rate limits.
- The background YouTube video is muted because browsers generally restrict autoplay with sound.
- LinkedIn reviews are linked, not scraped or imported.
- Google Fonts are optional; the CSS includes generic fallbacks.