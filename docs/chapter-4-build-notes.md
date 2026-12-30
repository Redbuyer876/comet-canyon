# Chapter 4 build notes

Chapter 4 is levels 8, 9 and 10. **Only level 8 is built so far.** This file records what was built from the owner's description, the choices made where it was silent, and the numbers to turn. Everything is in `public/index.html` unless it says otherwise.

## What the owner asked for (level 8)

- Level 8 is "the green hell": a planet with slimy characteristics.
- Its own enemies: green blobs attack Zuzu in place of the usual clouds and rain clouds.
- The last fight is with the giant green blob, who tries to kill Zuzu.
- The planet should feel scary, and the music should fit that.

## Choices made where the description was silent

- **Name.** The level banner says "Green Hell". The boss is "The Giant Green Blob" (`THEMES`, `BOSS`). Both are one-line changes.
- **Player.** Zuzu. Nobody is held prisoner, so there is no rescue chat and nobody follows him; the description names no one to save.
- **The look.** A near-black green sky. The moon is a big eye that follows Zuzu and blinks. The hills are hooked claws of rock with slime hanging off them, and pairs of eyes blink in the near ones and in the rock under the path. Slime oozes off the edge of the ground. Glowing spores drift up through a low mist. Greens outside the six main colours are kept to this level's theme, as Jamaica's were.
- **Enemies.** All three Drizzle kinds are green blobs here, with slit eyes and teeth.
  - Walkers are **hopping blobs**: they squat, hop about 57 px high, and go back and forth along their patch.
  - Hoverers float and shed slime (looks only).
  - Showerers float and drip slime; a drip takes a glow point, as a raindrop does.
  - Stomp, Blaze and Star Form pop them, as before. The results screen says "Blobs popped" on this level.
- **Slime bogs** (new course piece, `bog`). A sticky pool on flat ground. Zuzu wades through at 230 px/s (he runs at 520). Star Form runs straight over. Jumping inside a bog still works but carries no speed. Every bog has clear ground on both sides, so the jump after one always has a run-up. Eleven bogs, some with a blob floating or dripping over them.
- **The boss** (kind 8). 10 hit points and the same clock as the Chapter 3 bosses (`PACE3`); the owner did not ask for a harder one.
  - It spits two volleys of slime globs. Each glob flies to a ring marked on the floor.
  - A lump swells on its side and drops off as a little blob that hops after Zuzu for 6 seconds (stomp it, or Blaze or Star Form through it). Two at most.
  - It stretches up tall, then leaps. Its shadow shows where it will land and stops following Zuzu halfway through the leap.
  - It lands flat for about 2 seconds, eyes crossed, with an arrow over it. Stomp it then. A hit sends it springing away.
  - Second half (5 hit points or fewer): three globs at a time, and each landing sends a slime wave along the floor both ways (jump it).
  - Star Form: a touch hurts it, as with the other long-level bosses.
- **Music** (`SONGS.lv7`). Slow (100 bpm), low and minor, with notes that keep slipping a half-step sour, a heartbeat drum, long echo, and a second low voice a shade out of tune under the tune (`creep`). The boss fight uses the shared boss theme, as every level does.
- **Unlocking.** Chapter 4 opens once level 7 is finished, with a "Chapter 4" row (level 8) on the title screen. Players who finished level 7 before this existed get it from their saved time. On the level 7 results the main button now says "Chapter 4".
- **After level 8.** Until level 9 exists, level 8's results say "Green Hell cleared" and the main button is "Play again". The finish sign already says "LEVEL 9".
- **Leaderboards.** Board 10 is level 8. Boards 11 and 12 are kept for levels 9 and 10 and 13 for the Chapter 4 run; they are not switched on yet, in the game or the worker. Tabs: Chapter 3 gains `Ch4`; Chapter 4 shows `Ch3 8`.
- **Dares.** `#beat=8...` works. Before Chapter 4 is unlocked it shows "Finish Chapter 3 to unlock this dare." and Start begins a normal run. There is no `ch4` dare until the chapter has all three levels.
- **Words.** "Seven levels, seven bosses" became eight in the title, link preview, manifest and README.

## Numbers to tune

| What | Where | Now |
| --- | --- | --- |
| Wading speed in a bog | `GOO` | 230 px/s |
| Hopping blobs: hop strength, sideways speed, pause between hops | `step`, kind 4: `e.vy=-400`, `95`, `e.cd=.5` | 57 px high, 95 px/s, 0.5 s |
| Boss hit points | `BOSS` | 10 |
| Time between glob volleys | kind 8: `b.cd=1.05-rage*.03` | about 0.9 s |
| Warning before the leap | kind 8: `rear`, `b.t=.7` | 0.55 s |
| Time lying flat | kind 8: `b.t=2.1-rage*.05` | 1.9 s down to 1.4 s |
| Little blobs: most at once, how long they last | kind 8 `bud`: `alive+i<2`, `life:6` | 2, 6 s |
| Slime wave speed and reach (second half) | kind 8: `(300+rage*10)*BOSS_PACE`, `life:.6` | about 360 px/s, 0.6 s |
| Par times (S, A, B) | third argument of `makeLevel` | 240, 312, 445 s, as Chapters 2 and 3 |

## Size

Level 8 is 69,720 px to the finish with 517 sparks (level 7: 69,250 and 538, measured the same way).

## Before this goes live

- Levels 1 to 7 are unchanged, so `SCORE_SEASON` stays 2.
- No database migration: the `scores` table already stores the board number. The worker now answers with eleven boards.
- Star Form took six of the boss's ten hit points in a bot run, more than against the Chapter 3 bosses. If that is too generous, shorten it for this fight or make the blob spring further away.
