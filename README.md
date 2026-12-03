# ECHO: Twitter-style Frontend Clone

**Live demo:** https://xechox.netlify.app

ECHO is a Twitter-inspired frontend project built with **HTML, CSS, vanilla JavaScript, and Vite**. I built it to practice JavaScript modules, DOM updates, event delegation, and interactive UI behavior.

## Features

- Post new tweets (whitespace-only posts are rejected)
- Like and unlike tweets
- Retweet and undo retweets
- Show and hide replies
- Profile pictures and seeded example tweets
- Unique IDs for new tweets using `crypto.randomUUID()`
- Dynamic text is escaped before rendering as HTML

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Open the local URL that Vite prints. To check the production build:

```bash
npm run build
npm run preview
```

## Deploy

The site is a static build, so any static host works. The live demo runs on Netlify:

1. Import the repo on Netlify.
2. Set the build command to `npm run build` and the publish directory to `dist`.
3. Add the environment variable `NODE_VERSION` = `22`.

Netlify redeploys automatically after each push to `main`.

## Project structure

- `index.html`: page layout
- `index.css`: styles
- `index.js`: feed rendering and interaction handlers
- `data.js`: starter tweets and replies
- `public/images/`: profile pictures (served as-is in the build)
- `vite.config.js`: relative asset paths, so the site works on a root domain or a subfolder

## Limitations

This is a frontend-only learning project, not a production social network. Tweets and interaction state reset when the page refreshes. There is no authentication, backend, or database.

## Built for practice

I built ECHO as a hands-on exercise to strengthen my frontend JavaScript skills.