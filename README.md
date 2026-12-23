<div align="center">
  <img src="src/app/icon.svg" alt="Shiori" width="84" height="84" />

  # 栞 Shiori

  A tracker for everything you watch and read, kept on your own device.

  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
  [![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js&logoColor=white)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
  [![PWA Ready](https://img.shields.io/badge/PWA-installable-5A0FC8?logo=pwa&logoColor=white)](#)
  [![No account required](https://img.shields.io/badge/account-not%20required-brightgreen)](#)

  [Website](https://shiori-landing.vercel.app) | [Open the app](https://shiorii.vercel.app) | [Download for Windows](https://shiori-landing.vercel.app/download) | [Download for Android](https://shiori-landing.vercel.app/download/android) | [Docs](https://shiori-landing.vercel.app/docs)

</div>

<p align="center">
  <b>English</b> |
  <a href="docs/i18n/README.ur.md">اردو</a> |
  <a href="docs/i18n/README.hi.md">हिन्दी</a> |
  <a href="docs/i18n/README.es.md">Español</a> |
  <a href="docs/i18n/README.zh-CN.md">简体中文</a> |
  <a href="docs/i18n/README.ar.md">العربية</a> |
  <a href="docs/i18n/README.fr.md">Français</a> |
  <a href="docs/i18n/README.pt-BR.md">Português</a>
</p>

Shiori (栞, "bookmark") keeps the anime, manga, manhwa and manhua you follow on one shelf. You can import your lists from the services you already use, and everything is stored in your own browser. There is no account and no tracking.

![Shiori dashboard](docs/screenshot.png)

## Features

- Import your lists from AniList (a username is enough), MyAnimeList and Kitsu, or read a Mihon or Tachiyomi backup in your browser. The same series from two services becomes one entry.
- A library with a tab per type, status filters, sorting, search, a grid or list view, favorites and a +1 button for progress.
- Series pages with synopsis, tags, characters and voice actors, related series, recommendations, community ratings and content notes. Chapter lists come live from a handful of scanlation sites, and you can mark everything up to a chapter as read.
- Ratings out of 10 with halves, reviews in markdown, and quick notes.
- Stats: totals, days watched, score distribution, genres and types, an activity heatmap and a yearly wrap-up.
- Lists you fill yourself, and smart lists that fill themselves from a filter.
- An updates feed that checks your reading list for new chapters, with optional background checks and notifications.
- AniList sync that only sends, and only when you ask: progress, score and dates, for one series or many.
- Discover shows this season's anime and what is trending on AniList, and adds it to your Planning shelf.
- `Ctrl+K` jumps to any series and changes its progress from where you are.
- A calendar of air times with countdowns for the shows in your library.
- A private shelf behind a PIN, which locks again when the browser closes.
- Six themes: Midnight Ink, Washi Paper, Manga Panel, Sakura Dream, Neon Tokyo and Zen Garden.
- Maintenance tools that repair covers, fix types, merge duplicates and link local entries to AniList.
- It installs as an app, and can save a daily JSON backup to a folder you choose.

## How it works

<p align="center">
  <img src="docs/how-it-works.svg" alt="Lists from AniList, MyAnimeList and Kitsu are matched by id, stored inside your browser, and sent back to AniList only when sync is on.">
</p>

1. Shiori is a web app. The Windows and Android downloads open the same app in a window of its own.
2. Your library lives in IndexedDB, a database inside your browser. Each browser, and each installed app, has its own.
3. Titles, covers and air dates come from AniList when you search, add or open a series.
4. An import is matched against the ids AniList, MyAnimeList and Kitsu give a series, which is how duplicates are avoided.
5. Your progress leaves the browser only if you use AniList sync or export a backup.

## Run it yourself

```bash
git clone https://github.com/Abudora-0/shiori.git
cd shiori
npm install
npm run dev      # http://localhost:3000
```

```bash
npm test          # unit tests (vitest)
npm run build     # production build
```

Everything lives in IndexedDB, scoped to your browser. Export a JSON backup from
**Settings** before clearing site data or switching browsers.

### Connecting MyAnimeList

Register a free API client at [myanimelist.net/apiconfig](https://myanimelist.net/apiconfig)
(App Type: *other*), paste the Client ID into **Settings**, then import from the
**Import** page.

## Tech stack

Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Dexie (IndexedDB), TanStack Query, Zustand and Motion.

## Contributing

Bug reports, ideas and pull requests are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to send one, and the [code of conduct](CODE_OF_CONDUCT.md) applies to everyone taking part. Please report security problems the way [SECURITY.md](SECURITY.md) describes.

## License

Released under the [MIT License](LICENSE).
