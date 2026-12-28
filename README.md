# Alex Wu — personal site

Portfolio site for Alex Wu. Next.js (App Router), TypeScript, and Tailwind CSS. Dark audio / waveform direction. Published at [https://alexdwu3.github.io](https://alexdwu3.github.io).

## Preview

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run check
npm run build
npm run sync:gallery
```

`npm run build` writes a static export to `./out`. Preview that folder with any static file server.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home: V2 hero, AT&T case study, crate stepper, 2026 training preview, experience, about. |
| `/work` | Case studies, including a redacted AT&T release-management portal card |
| `/work/dj-crate` | DJ Crate Pipeline |
| `/work/applied-ai-dashboards` | Applied AI workflows and the live workout breakdown |
| `/workouts` | Full 2026 workout breakdown |
| `/workouts/2026` | Redirects to `/workouts` |
| `/gallery` | Public photo gallery synced from a shared album |
| `/photos` | Redirects to `/gallery` |
| `/resume.pdf` | Resume download |

## Deploy on GitHub Pages

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow installs dependencies, runs `npm run build`, and deploys the `./out` directory to [https://alexdwu3.github.io](https://alexdwu3.github.io).

[`.github/workflows/sync-gallery.yml`](.github/workflows/sync-gallery.yml) refreshes the photo gallery from the public shared album every 6 hours, and can also be run manually. When that workflow commits new gallery files, the Pages deploy runs from `workflow_run` because commits made with `GITHUB_TOKEN` do not retrigger `on: push`.

One-time setup: on GitHub, open Settings → Pages → Build and deployment → Source and choose **GitHub Actions**. The workflow can publish only after Pages uses GitHub Actions rather than a branch.

Canonical and Open Graph URLs default to `https://alexdwu3.github.io`. Set `NEXT_PUBLIC_SITE_URL` to override that at build time. The workflow already sets it to the Pages URL.

## Privacy

Activity titles in the published workout data are generic. City and county names from the original Garmin titles were removed. Strava URLs are not in the site data and are not rendered unless you opt in.

To turn Strava links back on locally:

1. Copy `src/data/strava-ids.example.json` to `src/data/private/strava-ids.json`. That folder is gitignored.
2. Map each lift id (`l-2026-01-07-000`, and so on) to its Strava activity id.
3. Set `NEXT_PUBLIC_SHOW_STRAVA_LINKS=true` in `.env.local`.
4. Restart the dev server or rebuild.

With the flag off, or without the private file, the pages render the same log and simply omit the links. Do not commit `src/data/private/`.

## Facts on the site

Work history, dates, and metrics come from the master resume. Workout totals come from the 2026 log (January 1–December 26): Garmin cardio, one hills run, and 60 Hevy strength sessions. Purchase counts for the DJ library are not published, because they were not confirmed. Grok Bot is credited as the platform the dashboards run on.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- No chart library. Charts and the calendar are local SVG and CSS, so the pages stay light.
