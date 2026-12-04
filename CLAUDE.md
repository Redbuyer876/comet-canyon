# Comet Canyon

A browser speed platformer hosted on Cloudflare Workers at https://playcometcanyon.com. Only the `public/` folder is published as files; `src/worker.js` answers `/api/*`.

If `HANDOFF.md` exists in this folder, read it before doing anything else. It is a private, uncommitted file with the full project history, current state and the list of what needs doing.

## How the project works

- The whole game is `public/index.html`: styles, markup and script in one file. No build step, no packages. Open the file in a browser to run it.
- Hosting settings are in `wrangler.jsonc`. Cloudflare deploys every push to `main` on its own. `npx wrangler deploy` does the same by hand, and `npx wrangler dev` serves the game locally.
- Keep it one file unless the owner asks otherwise.
- Sections of the script are marked with `/* ---------- name ---------- */` comments. Search for those instead of relying on line numbers.
- All music and sound effects are generated in the page with the Web Audio API. There are no audio files.
- Scores, the Mine leaderboard, the player's tag and the music setting are saved in the player's own browser.
- `src/worker.js` keeps the World leaderboard and the notes for Zayn in the D1 database `comet-canyon` (schema in `migrations/`). It runs only for `/api/*`. `npx wrangler dev` runs it locally against a local database.

## Rules

- **Pushing to `main` changes the live site.** Ask before pushing and before running `npx wrangler deploy`.
- **Everything in `public/` is published.** Never put private files, notes or secrets there.
- **The repo is public.** Never commit secrets, private notes or personal details. `HANDOFF.md` is in `.gitignore` for that reason and must stay out of git.
- **Tips.** The `TIP` block near the top of the script controls the Chip in panel. Tips are live with the owner's real handles. Never change a handle unless the owner gives the new one. Never invent or guess a handle. The game stays free to play and the wording stays "Chip in" or "Tip", not "Buy".
- **Originality.** Characters, art and music are original. Do not copy another game's characters, art or music.
- **Look.** Flat poster shapes, the six colors defined in `:root`, Bowlby One for display text, Chivo Mono for everything else.
- **Storage.** Every localStorage read and write stays inside try/catch, and the page must work with storage unavailable.
- **Offline.** The game must still play when `/api/*` cannot be reached; the leaderboard falls back to Mine.
- **Notes for Zayn are public and a child reads them.** Keep the worker's word, link and contact filters, and never store visitors' raw addresses.
- **Database changes** go in a new numbered file in `migrations/`. Ask before running `npx wrangler d1 migrations apply comet-canyon --remote`, or any `--remote` command that changes data.
- **Seasons.** When level layouts change, raise `SCORE_SEASON` in `public/index.html` and add it to `SEASONS` in `src/worker.js`.

## Before calling a change done

Load the page at phone size (about 393×749) and in landscape, then:

1. Start a run and reach a results screen.
2. Check the leaderboard panel (World and Mine) and the tag picker.
3. Open the Chip in sheet from the title and from the results screen. Tap a pay button and send a note (locally, through `npx wrangler dev`).
4. Toggle music and sound.
5. Confirm the browser console shows no errors.

Say plainly what was checked by running it and what was not.
