# SBHS Robotics

The website for the robotics club at South Brunswick High School, VEX team 750.

**Live site:** https://sbrobotics.vercel.app

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # builds the site into ./dist
npm run preview   # serves ./dist
```

If npm can't find `astro`, there's probably a `:` somewhere in your folder path. Run it directly instead:

```sh
node node_modules/astro/astro.js dev
```

## Where things are

```text
api/              Asks VEX Events how many teams have signed up
brand/            Logo files (SVG and PNG)
public/           Icons and the link preview image
scripts/          Tells search engines when pages change
src/
  assets/         Photos and the logo used on the site
  components/     Pieces shared between pages
  data/           Rosters, awards, tournaments, and links
  layouts/        The shell around every page
  lib/            Turns the data into what the pages show
  pages/          One file per page
  styles/         Colors, type, and spacing
```

## Updating it

Almost everything on the site comes from `src/data`. Copy an entry that's already there and change it.

| To change | Edit |
| --- | --- |
| Rosters and leadership | `roster.json` |
| Seasons and team names | `seasons.json` |
| Awards | `achievements.json` |
| State awards and Worlds by year | `milestones.ts` |
| Tournaments we host | `hostedEvents.json` |
| The tournament map | `venue.ts` |
| Photos | `photos.ts`, with the files in `src/assets/photos` |
| Email, menu, and social links | `site.ts` |

Seasons use the year they end in, so `"2026"` is the 2025–26 season. Counts and totals update on their own.

To take down someone's page, add their name to `noMemberPage` in `site.ts`.

The sign-up count on the competition page is live once a VEX Events API key is saved in Vercel as `VEX_EVENTS_TOKEN`. Until then it shows `signedUp` from `hostedEvents.json`. Never put the key in this repo.

Pushing to `main` updates the live site.
