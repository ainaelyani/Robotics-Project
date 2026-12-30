# Frames & Orientation: CSC4702 Group Project (Deliverable 2)

React + Vite site. `npm run build` bundles everything into **one file, `dist/index.html`**,
which opens offline by double-clicking (no internet or server needed).

## Run / build
```bash
npm install        # first time only
npm run dev        # live preview at http://localhost:5173
npm run build      # produces dist/index.html (submit / open this)
```

## Where each member edits
| What | File |
|---|---|
| Team names, matric numbers, **video links** | `src/data/site.js` |
| Home page | `src/pages/Home.jsx` |
| Interactive Learning page | `src/pages/Interactive.jsx` |
| Video 1: Junior School | `src/pages/Junior.jsx` |
| Video 2: High School (simulator, worked example, challenge) | `src/pages/HighSchool.jsx`, `src/pages/highschool/` |
| Video 3: Undergraduate | `src/pages/Undergraduate.jsx` |
| Reflection / Acknowledgment | `src/pages/Reflection.jsx` |
| Styles | `src/styles.css` |

Placeholders are shown with a dashed "PLACEHOLDER" box (`<Placeholder>` component). Replace them with your content.

## Adding your video
In `src/data/site.js`, set `src` for your video:
- **Local file (works offline):** put the MP4 in `public/assets/` (e.g. `public/assets/video1.mp4`) and set `src: 'assets/video1.mp4'`.
  After `npm run build` it is copied to `dist/assets/`. Keep `dist/assets/` next to `dist/index.html`.
- **YouTube (unlisted is fine):** `src: 'https://youtu.be/XXXXXXXXXXX'`. This needs internet to play.
- Leave `src: ''` to show the "coming soon" placeholder.
