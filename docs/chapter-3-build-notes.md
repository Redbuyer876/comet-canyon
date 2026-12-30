# Chapter 3 build notes

What was built from `docs/chapter-3-brief.md`, the choices made where the brief was silent, and the numbers to turn if something feels too easy or too hard. Everything is in `public/index.html` unless it says otherwise.

## Choices made where the brief was silent

- **Boss names.** The fight banner needs a name. The spider is called what the brief calls it, "The Big Creepy Spider"; the snowman is "The Snow Riddler" (`BOSS`). Zayn can rename them there.
- **How the bosses are hurt without Star Form.**
  - The spider hangs on its thread out of reach and spits webs. After three volleys it drops to the ground to rest (its eyes go dozy and an arrow shows over it). Stomp it then. A hit sends it back up its thread.
  - The Snow Riddler throws snowballs. After three throws his hat hops off, lands on the floor in front of him and makes snowmen. While the hat is off he slumps down, an arrow shows over his bare head, and a stomp on it hurts him. A hit sends him sliding to the other side with his hat back on. With the hat on, his head cannot be stomped.
  - The snowmen hop after Zuzu and melt after 6 seconds. Stomp them, Blaze or Star Form pops them; touching one otherwise takes a glow point. At most three at once.
- **Webs and snowballs.** Each one flies over in an arc to a ring marked on the ground where it will land, so every one is telegraphed. A hit takes one glow point, like any other hit, so three and Samir (or Zuzu) burns out. Blaze does not shrug them off (it only does that for Umbra's shards).
- **The extra attack in the second half.** Spider: three webs at a time, and instead of just dropping it slides over Samir and pounces; its shadow on the ground shows the spot first. Snow Riddler: a big snowball that rolls along the floor (jump it), thrown with both arms up as a warning, and two snowmen at a time instead of one.
- **"A tad harder".** Both bosses run on a clock 12% quicker than the Chapter 2 bosses (`BOSS_PACE3`), so their waits, throws and warnings are 12% shorter. They have 10 hit points, like Chapter 2.
- **Samir as the player.** Same controls, physics, glow, tail and Blaze as Zuzu. He is drawn in his own colours: mint body, paper feet, and his two prongs, which sweep back as he runs. In level 6 the glow dots at the top turn mint and the level banner says "Play as Samir". Blaze looks the same as Zuzu's.
- **Star Form for Samir.** Same rules and timer. His star behind him is mint and the countdown ring is mustard (Zuzu's are mustard and mint).
- **Where the family are held.** Grandma and Grandpa are stuck in a web strung between two poles. Ali and Ra Ra are in a block of ice with snow on top. Both are in the middle of the arena, where Samir and Aron were held in Chapter 2.
- **How Grandma, Grandpa, Ali and Ra Ra look** (`PALS`, `drawPal`).
  - Grandma: paper body, plum feet, a grey bun, small glasses. Grandpa: plum body, paper feet, grey tufts at the sides, small glasses. The grey is `COL.cloudShade`, the soft grey-lilac the game already uses for the Drizzles' shading; none of the six main colours is grey.
  - Ali and Ra Ra: Zuzu's orange, with his flame. Ali wears a small mustard bow; Ra Ra has a moustache and a bigger flame.
  - Chat bubble colours: Grandma paper, Grandpa plum (with paper text and a paper outline so it shows on the dark background), Ali mustard, Ra Ra paper.
- **Chats.** In level 6 Samir is the player, so his bubbles sit on the right, where Zuzu's sit in the other chats. The lines are the brief's draft lines unchanged; the flag after Samir's last line is the drawn flag.
- **Who follows.** Once freed, both of the boss's prisoners hop over and run behind the player to the exit. Samir and Aron do not appear in level 7, because the brief does not put them there.
- **Finish signs.** Level 6 says "LEVEL 7". Level 7 says "HOME", because the Chapter 3 ending is Zuzu at home.
- **The Chapter 3 ending.** A flat house (plum walls, persimmon roof, lit windows) under the stars, with Zuzu between Ali and Ra Ra. The heading, teaser, rank and buttons work as in Chapter 2. "Play again" goes back to level 1.
- **Getting to Chapter 3.** The title screen shows a Chapter 3 row (levels 6 and 7) once level 5 has been finished. Players who finished level 5 before Chapter 3 existed get it too (from their saved level 5 best time), as Chapter 2 did for Chapter 1. On the level 5 results screen the main button now says "Chapter 3" instead of "Play again".
- **Room on the title screen.** On upright phones, a third row of level buttons pushed the title into the top bar. Once the Chapter 3 row shows, the story line steps aside (as it already did on sideways phones for Chapter 2), and on phones up to 760 px tall the Chip in line under Start run does too (the top-right Chip in button stays). On very short phones the key help steps aside as well. On phones up to 760 px tall the story line already steps aside once the Chapter 2 row shows, because the title was touching the top bar there too. The story line itself was shortened so it takes no more lines than before Chapter 3.
- **Chapter 3 run.** Levels 6 and 7 played back to back, started from level 6. Its own board (9) and dare link (`#beat=ch3...`). The rank on the ending counts both levels, as Chapter 2's does.
- **Leaderboard tabs.** One chapter at a time, as before. Chapter 1: `1 2 3 All Ch2`. Chapter 2: `Ch1 4 5 All Ch3`. Chapter 3: `Ch2 6 7 All`. A chapter's tab stays hidden until the chapter before it is finished.
- **Locked dares.** A Chapter 3 dare (`#beat=6...`, `#beat=7...` or `#beat=ch3...`) opened before Chapter 3 is unlocked shows the dare, then a second line, "Finish Chapter 2 to unlock this dare." The button says "Start run" and starts a normal run from level 1. Once Chapter 3 is unlocked the same link works as a normal dare. Chapter 2 dares stay open to everyone, as before.
- **New course pieces** (`pieces`), alongside the Chapter 2 ones:
  - `terraces`: mountain ledges, each a short wall higher than the last, to hop up one by one.
  - `bridge`: a plank bridge over a gap. The planks touch, so running straight across needs no jump, but each plank drops half a second after it is stood on.
  - `floes`: two drifting ice slabs across a gap too wide to jump in one go; they swing towards each other, so a player waits on one for the next to come close.
  Level 6 uses terraces and bridges; level 7 uses floes, plus a bridge and one set of terraces.
- **Look.** Jamaica: a warm morning sky turning to day, a big sun, layered green mountains with palm silhouettes, a green ground with grass tufts and the odd gold flower, a gold stripe under the path. The flag's green and gold are used as those accents. Snow Planet: snow drifts and leaning ice slabs, a ringed mint planet in the sky, falling snow drawn over everything, a snowy edge with icicles under it.
- **Little spiders (added after review, at the owner's request).** In Jamaica every other Drizzle walker is a little spider instead: a small copy of the Big Creepy Spider. It creeps about slowly, then scurries at Samir once he is within about 480 px, at 200 px/s (a Drizzle walks at 55, Samir runs at 520). It never runs off a ledge or up a wall. Hop over it, stomp it, or Blaze or Star Form through it; touching it otherwise takes a glow point. Level 6 has 13 of them and 14 Drizzle walkers. They count toward "Drizzles popped" on the results screen.
- **Music.** Level 6 is a steel-drum calypso (changed after review): a steel-pan lead (the `pan` voice), a bouncing bass and chord strums on the off-beats (`chop`); level 7 is a slow, twinkly minor tune of bells. Both are new and original (`SONGS.lv5`, `SONGS.lv6`). The bosses use the existing boss theme, as Chapter 2's did.
- **Title and preview text.** "Five levels, five bosses" became "Seven levels, seven bosses", and "help him save his friends" became "help him save his friends and his family", since Chapter 3 saves family. The app manifest (`public/manifest.webmanifest`) still said "three levels and three storm bosses" from before Chapter 2, so it now says the same as the link preview.

## Numbers to tune

| What | Where | Now |
| --- | --- | --- |
| How much quicker the Chapter 3 bosses are | `BOSS_PACE3` | 1.12 (12%) |
| Boss hit points | `BOSS` | 10 each |
| Spider: time between web volleys, rest on the ground | `updateBoss`, kind 6: `b.cd=1.05-rage*.03`, `b.t=2-rage*.05` | about 0.9 s, 1.8 s (after the 12%) |
| Spider: warning before a drop (first half / second half) | kind 6: `b.t=p2?.8:.6` | 0.5 s / 0.7 s |
| Spider: how high it hangs | `makeBoss`: `b.hy=fy-185` | 185 px |
| Web and snowball flight (warning ring) | `t:.75/PACE3` | 0.63 s |
| Snow Riddler: throws before the hat comes off, time bare | kind 7: `b.n>=3`, `b.t=2.2-rage*.05` | 3, 2.2 s down to 1.8 s |
| Snow Riddler: rolling snowball speed | kind 7: `vx:b.face*360*PACE3` | about 430 px/s |
| Snowmen: how long they last, hop speed, most at once | `shots` type `mini`: `life:6`, `130*PACE3`, `alive+i<3` | 6 s, about 155 px/s, 3 |
| Little spiders: chase speed | `SPIDERLING` | 200 px/s |
| Star Form length and speed | `STAR`, `STAR_RUN` | 8 s, 760 (unchanged) |
| Par times (S, A, B) | third argument of `makeLevel` | 240, 312, 445 s for both levels, as Chapter 2 |
| Believable times on the World boards | `BOARD_LIMITS` in `src/worker.js` | 50 s to 75 min per level, 100 s to 150 min for the run (as Chapter 2) |

## Sizes

Levels 6 and 7 are 72,010 and 70,510 px long, measured the same way as the Chapter 2 notes (Chapter 2: 71,146 and 70,966). They have 583 and 538 sparks (Chapter 2: 551 and 529). Each has 21 lanterns, the last one right before the arena.

## Before this goes live

- The worker now answers `/api/scores` with ten boards. A copy of the game page that is still open in someone's browser reads only the boards it knows, so it keeps working. Scores sent from it are still saved.
- No database migration was needed: the `scores` table already stores the board number.
- `SCORE_SEASON` did not change, because no Chapter 1 or 2 layout changed.
