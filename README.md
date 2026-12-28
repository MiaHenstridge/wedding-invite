# Wedding invite

Static site built with [Astro](https://astro.build), hosted on GitHub Pages.

```
.github/workflows/deploy.yml   Builds and publishes on every push to main
backend/                       RSVP / guestbook storage (not part of the site)
public/audio/                  Background music, served as is
src/
  data/wedding.ts              ALL text, in Vietnamese and English
  i18n.ts                      Picks the language, formats dates
  styles/theme.css             Colours and fonts
  pages/index.astro            Section order (both languages)
  pages/en/index.astro         English address, /en/
  components/sections/         One file per section
  components/Monogram.astro     Initials in an oval (from your names)
  components/overlays/         Envelope opening, music button
  scripts/                     Browser code: guest name, countdown
  assets/photos/               cover/, couple/, gallery/ (resized at build)
  assets/fonts/                one folder per font (connected in styles/fonts.css)
  assets/decor/flowers/        corners/, dividers/, accents/, backgrounds/
  layouts/BaseLayout.astro     <head>, link preview tags
```

## Run

```
npm install
npm run dev
```

## Publish

1. Push this folder to the `main` branch of a GitHub repository.
2. In the repository: Settings > Pages > Source: **GitHub Actions**.
3. Run the workflow again from the Actions tab if the first run failed before step 2.

Personal links: add `?to=Anh%20Minh` to the site address, or `en/?to=Minh` for the English version.
Group links: `?to=Nhóm%20bạn%20cấp%203&group=1`. Each person then types their own name in the RSVP form.
RSVP and guestbook setup: see `backend/README.md`.

## Still to build

Search for `TODO` in `src/`.
