# Chapter 2 build notes

What was built from `docs/chapter-2-brief.md`, the choices made where the brief was silent, and the numbers to turn if something feels too easy or too hard. Everything is in `public/index.html` unless it says otherwise.

## Choices made where the brief was silent

- **Boss names.** The brief does not name them, and the fight banner needs a name, so they are called what the brief calls them: "The Crystal Robot" and "The Big Gorilla" (`BOSS`). Zayn can rename them there.
- **Two gems per level.** One on the course (before a crowded stretch with no gaps, `starRun` in `pieces`) and one in the boss arena, a jump above the floor. With only one gem, Star Form could not both help on the course and hurt the boss. Gems come back after a burnout.
- **Star Form and falls.** Star Form stops hazards, enemies and boss attacks. It does not save Zuzu from falling into a gap.
- **Star Form against a boss.** A touch takes one hit point, then the boss is safe for 1.5 seconds. In 8 seconds that is 4 or 5 of its 10 hit points. When Star Form ends Zuzu blinks for a moment, so he is not hurt by the boss he was just running through.
- **How the bosses are hurt without Star Form.** Stomp the robot's head while it is powered down (it stands too tall to reach otherwise). Stomp the gorilla's head while it is on the ground; the long opening is when it is worn out after three slams.
- **The extra attack halfway through.** Robot: three beams at a time and a laser that sweeps along the floor. Gorilla: each slam sends out two short shockwaves.
- **Where the friends are held.** Samir is frozen in a crystal (his own line says so). Aron is in a plain cage, because something had to show him in the arena and the brief does not say what. Change `drawProps` if Zayn has another idea.
- **Friends follow Zuzu.** Once freed, a friend runs behind Zuzu to the exit. Samir is with Zuzu for all of level 5, because he speaks in the level 5 chat.
- **How the friends look.** Little comets like Zuzu, each in his bubble colour: Samir mint, Aron mustard (`PALS`, `drawPal`).
- **Finish signs.** Level 4 says "LEVEL 5". Level 5 says "ALL SAFE".
- **Getting to Chapter 2.** The title screen shows a Chapter 2 row (levels 4 and 5) once level 3 has been finished, including by players who finished it before Chapter 2 existed. On the level 3 results screen the main button now says "Chapter 2" instead of "Play again", because the game has no way back to the title screen. "Play again" on the Chapter 2 ending starts from level 1.
- **Chapter 2 run.** Levels 4 and 5 played back to back, started from level 4. It has its own board (number 6) and dare link (`#beat=ch2...`). The rank on the ending counts both levels: their par times added together, and sparks from both.
- **Leaderboard tabs.** Seven tabs do not fit on a phone, so the panel shows one chapter at a time with a `Ch2` / `Ch1` tab to flip.
- **Level 3 → Chapter 2 keeps separate run times.** The whole-run board (3) is still levels 1 to 3 only, so existing times stay comparable and `SCORE_SEASON` did not change.

## Numbers to tune

| What | Where | Now |
| --- | --- | --- |
| Star Form length and speed | `STAR`, `STAR_RUN` | 8 s, 760 (normal run is 520) |
| Boss hit points | `BOSS` | 10 each |
| Robot: time between volleys, rest time | `updateBoss`, kind 4: `b.cd=1.05-rage*.03`, `b.t=2-rage*.05` | about 1 s, 2 s |
| Robot: warning before a beam fires | `t:.7/BOSS_PACE` | 0.65 s |
| Gorilla: crouch between leaps (first half / second half) | kind 5: `(p2?.85:.5)-rage*.012` | 0.5 s / 0.85 s |
| Gorilla: worn-out time after three slams | `b.t=2.1-rage*.06` | 2.1 s down to 1.6 s |
| Gorilla: how wide the slam hits | `Math.abs(h.x-b.x)<74` | 74 px either side |
| Par times (S, A, B) | third argument of `makeLevel` | 240, 312, 445 s for both levels |
| Believable times on the World boards | `BOARD_LIMITS` in `src/worker.js` | 50 s to 75 min per level |

## Sizes

Levels 4 and 5 are 69,886 and 69,706 px from start to the end of the ground (Chapter 1: 33,544, 24,557 and 25,432). Each has 21 lanterns, the last one right before the arena.

## One thing to know before this goes live

The new worker answers `/api/scores` with seven boards. A copy of the old game page that is still open in someone's browser expects four, so it will show Mine instead of World until that page is reloaded. Scores sent from it are still saved.
