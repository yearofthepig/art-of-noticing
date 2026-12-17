# The Art of Noticing

An installable, offline web app (PWA) with 26 seasonal photo-and-journaling challenges, in English and German. Everything stays on the device: no accounts, no server, no analytics.

## Run it

It is plain HTML, CSS and JavaScript. There is no build step.

- **Locally:** serve the folder over HTTP, for example `python3 -m http.server 8000`, then open http://localhost:8000. Service workers do not work from `file://`.
- **GitHub Pages:** Settings, Pages, deploy from branch `main`, folder `/ (root)`. The app then runs at `https://<user>.github.io/<repo>/`.
- **Netlify Drop or Cloudflare Pages:** drag the folder in.

Open the hosted link on your phone and choose "Add to Home Screen".

## Updating

When you change any file, bump `CACHE_NAME` in `sw.js` (for example `aon-cache-v2`). Users then see "New version available".

## Contents

- `index.html`, `app.js`, `style.css`: the app
- `tasks.json`: the 26 challenges (EN/DE)
- `sw.js`, `manifest.webmanifest`: offline and install support
- `vendor/`: jsPDF 4.2.1 (MIT)
- `fonts/`: Nunito and Fraunces (SIL OFL), Latin subset
- `icons/`: app icons
