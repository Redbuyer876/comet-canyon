# Comet Canyon

A browser speed platformer in four chapters, eight levels and eight bosses so far.

- **Chapter 1** (levels 1 to 3): Zuzu the comet fell out of the night sky; run him home through three storm bosses before the sun comes up.
- **Chapter 2** (levels 4 and 5): Zuzu travels to the Crystal Planet and Pizza World to save his friends Samir and Aron. Each level is about two and a half times as long as a Chapter 1 level, and each has a Star Form gem: for 8 seconds Zuzu runs faster, nothing can hurt him, and touching the boss hurts it. Chapter 2 opens on the title screen once level 3 is finished.
- **Chapter 3** (levels 6 and 7): in Jamaica the player plays as Samir, who rescues his Grandma and Grandpa from the Big Creepy Spider in the mountains; on the Snow Planet Zuzu saves his mom Ali and his dad Ra Ra from the Snow Riddler, whose hat makes snowmen. Both levels are as long as Chapter 2's and have Star Form. Chapter 3 opens on the title screen once level 5 is finished.
- **Chapter 4** (levels 8 to 10; level 8 is built, 9 and 10 are to come): level 8 is Green Hell, a dark, slimy planet. Hopping green blobs take the place of the Drizzles, slime bogs slow Zuzu to a wade, and the boss is the Giant Green Blob. Chapter 4 opens on the title screen once level 7 is finished.

Play it at https://playcometcanyon.com.

The whole game is one file, `public/index.html`. There is nothing to build or install. A small Cloudflare worker, `src/worker.js`, keeps the world leaderboard and the notes for Zayn.

## Play it locally

Open `public/index.html` in a browser. Everything works except the World leaderboard and the notes, which need the worker.

To run the worker too, use `npx wrangler dev` and open http://localhost:8787. The first time, create the local test database with `npx wrangler d1 migrations apply comet-canyon --local`.

## Updating the live site

The site is hosted on Cloudflare Workers. Only the `public/` folder is published as files; nothing else in this repo is served. Requests to `/api/*` run `src/worker.js`; everything else is a plain static file. The settings are in `wrangler.jsonc`.

1. Change `public/index.html`.
2. Commit and push to `main`.
3. Cloudflare builds and deploys the push on its own, usually within a minute. A refresh shows the change.

The repo is connected to the `comet-canyon` Worker in the Cloudflare dashboard (Workers & Pages → comet-canyon → Settings → Builds). Build history and logs are under the Worker's Deployments tab.

To deploy by hand instead, run `npx wrangler deploy` from this folder. The first time on a new computer, run `npx wrangler login` and approve it in the browser.

## Chip in (tips)

The game is free to play. The **Chip in** buttons on the title screen (top right and under Start run) and on the results screen open a panel where a player picks an amount (it starts at $1) and pays with Cash App, Venmo or PayPal.

The settings are near the top of the script in `public/index.html`, in the `TIP` block:

| Setting | What it is |
| --- | --- |
| `live` | `true` = the pay buttons open Cash App and Venmo. `false` = demo mode: they open nothing and the panel is marked DEMO. |
| `cashtag` | Cash App $cashtag, with the `$` |
| `venmo` | Venmo username, without the `@` |
| `paypal` | PayPal.me name, the part after `paypal.me/`. Empty hides the PayPal button. |
| `amounts` | The dollar choices offered |
| `amount` | The choice selected when the panel opens |
| `note` | The note filled in on Venmo |
| `blurb` | The sentence shown at the top of the panel |

Tips are live with the real handles: `$ZaynsCometCanyon` on Cash App, `@ZaynsCometCanyon` on Venmo and `paypal.me/ZaynsCometCanyon` on PayPal.

Link formats used:

- Cash App: `https://cash.app/$cashtag/AMOUNT`
- Venmo: `https://venmo.com/USERNAME?txn=pay&amount=AMOUNT&note=NOTE`
- PayPal: `https://paypal.me/NAME/AMOUNTUSD`

## Notes for Zayn

After a player taps Cash App, Venmo or PayPal, the Chip in panel invites them to leave Zayn a note. The pay apps cannot send anyone back, so the game does it: when its tab shows again, or reloads, within 30 minutes of the tap, the Chip in panel opens at the note form. Sending a note or closing the panel stops it. Everyone sees the newest notes under the pay buttons. Notes go up straight away; the worker refuses rude words, put-downs, links, email addresses, phone numbers and @handles, and allows four notes an hour from one visitor.

To see the newest notes, with their numbers:

```
npx wrangler d1 execute comet-canyon --remote --command "SELECT id, name, body FROM messages ORDER BY id DESC LIMIT 20"
```

To take one down (replace 12 with its number):

```
npx wrangler d1 execute comet-canyon --remote --command "UPDATE messages SET hidden = 1 WHERE id = 12"
```

To add words to the filter, edit `BLOCK` in `src/worker.js` and push.

## World leaderboard

The results screen has World and Mine tabs. World shows the best time of each three-letter tag, from everyone. Mine shows the runs kept on this device. If the worker cannot be reached, the panel shows Mine.

There are eleven boards. The worker and the game number them the same way: 0, 1, 2 are levels 1 to 3, 3 is the whole Chapter 1 run, 4 and 5 are levels 4 and 5, 6 is the Chapter 2 run (levels 4 and 5 played back to back), 7 and 8 are levels 6 and 7, 9 is the Chapter 3 run (levels 6 and 7 back to back), and 10 is level 8. Boards 11 and 12 are kept for levels 9 and 10, and 13 for the Chapter 4 run. The panel shows one chapter's boards at a time; the `Ch1` to `Ch4` tabs flip between them.

Times are reported by the player's browser, so the worker only rejects impossible ones; a determined cheat could still fake a time. To remove one:

```
npx wrangler d1 execute comet-canyon --remote --command "DELETE FROM scores WHERE tag = 'ABC'"
```

When the level layouts change, raise `SCORE_SEASON` in `public/index.html` and add the new number to `SEASONS` in `src/worker.js`, so old times do not mix with new ones.

## Sharing

- **Beat my time** on the results screen opens the phone's share sheet (or copies the link) with a dare link like `https://playcometcanyon.com/#beat=2.ZUZ.51.20`: level 2, tag ZUZ, 51.20 seconds. The level number runs from 1 to 8; `all` in its place means the whole Chapter 1 run, `ch2` the Chapter 2 run and `ch3` the Chapter 3 run.
- Opening a dare link shows the dare on the title screen and starts that level. A Chapter 3 dare (levels 6 and 7, or `ch3`) respects the lock: before Chapter 3 is unlocked it shows the dare with "Finish Chapter 2 to unlock this dare." and Start begins a normal run from level 1. A level 8 dare waits the same way until Chapter 3 is finished. Chapter 2 dares are open to anyone.
- `VIDEO`, just under the `TIP` block, is Zayn's YouTube link (now https://youtu.be/DwAuxwb1lHs). When it is set, the Beat my time message starts with "Watch how 9-year-old Zayn made the game:" and the link. The dare link is sent as the share link, so messaging apps show the game preview card. Empty leaves it out.
- Link previews use `public/og.jpg`. The home-screen icons are `public/apple-touch-icon.png`, `icon-192.png` and `icon-512.png`, listed in `public/manifest.webmanifest`.

## What is saved, and where

The World leaderboard and the notes are kept in the `comet-canyon` D1 database on Cloudflare. Visitors' addresses are never stored; rate limits use a one-way hash that changes every hour.

Best times, the Mine leaderboard, the player's three-letter tag and the music setting are saved in the player's own browser.

## Sound

All music and sound effects are generated in the page with the Web Audio API. There are no audio files.
