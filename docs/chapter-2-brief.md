# Chapter 2 brief: levels 4 and 5

Designed by Zayn (the game's creator) with his dad. This brief is the hand-off for building Chapter 2 on its own branch. Read `CLAUDE.md` first; every rule there applies.

## The story

Chapter 1 ends with Zuzu home before sunrise. In Chapter 2, Zuzu travels to new planets to **save his friends**. Each level has one friend to rescue, freed by beating that level's boss.

- Zuzu is **he / him** everywhere (story text, hints, banners, comments).
- Zuzu is Zayn's in-game self. Zayn does not appear as a separate character; when the brief or the owner says Zayn rescues someone, it means Zuzu.
- Zuzu never dies in the story. Losing a life in play works as it does now.
- Both bosses are bad guys; the friends are good guys.

## Level 4: the Crystal Planet

- **Friend to save:** Samir.
- **Boss:** a giant robot with laser eyes. It tracks Zuzu and fires laser beams from its eyes.
- **Look:** a crystal world. Glassy, faceted shapes in the game's flat poster style, with its own palette in `THEMES`.

## Level 5: Pizza World

- **Friend to save:** Aron.
- **Boss:** a big gorilla with black fur, **not** a cyborg. Its attack is to leap and slam down to smoosh Zuzu, so the player must read the jump and get out from under it.
- **Look:** a pizza world: cheesy, saucy, crust-like terrain in the flat poster style.

## Rescue conversations

After each boss is beaten, Zuzu and the rescued friend talk in **text bubbles**, like a chat on a phone. Keep each one bite-size: **3 to 4 back-and-forths at most**, a tap (or key press) to move on, and a way to skip.

Draft lines (the wording can be polished, but keep the Jamaica line close to this):

**Level 4: Zuzu saves Samir**
> **Zuzu:** Samir! You okay?
> **Samir:** Zuzu! That robot froze me in a crystal!
> **Zuzu:** Not anymore. Aron's next.
> **Samir:** Let's go! And after this, let's go to Jamaica 🇯🇲

**Level 5: Zuzu saves Aron**
> **Zuzu:** Aron! We're here!
> **Aron:** That gorilla almost smooshed me flat!
> **Samir:** We got you. Now... Jamaica? 🇯🇲
> **Aron:** JAMAICA!

Notes:
- Each speaker gets their own bubble colour from the `:root` palette, with a small drawn face beside it (no image files). Zuzu's bubbles sit on one side and the friend's on the other, as in a messaging app.
- Draw the Jamaican flag in the bubbles as a small flat shape (black, green and gold, built from simple shapes like everything else) instead of using the 🇯🇲 emoji, which shows as the letters "JM" on some computers. The flag's own colours are the one exception to the six-colour palette.

## Chapter 2 ending screen

Chapter 2 gets its own finale after level 5, separate from the Chapter 1 sunrise ending:
- Zuzu, Samir and Aron together on screen, in the flat poster style.
- A "Chapter 2 complete" title with the run's time, sparks, Chapter 2 rank, and the usual Next, Retry, Beat my time and Chip in buttons.
- A short, open teaser line such as "More adventures coming soon". Do **not** mention Jamaica or any next destination; where the game goes next is Zayn's call.

## Star Form (new power-up, every level from now on)

- Each level from level 4 on has a **gem**. Picking it up turns Zuzu into **Star Form** for a limited time.
- Star Form gives all three of these at once:
  1. **Faster:** a higher top speed.
  2. **Invincible:** hazards, enemies and boss attacks do no harm.
  3. **Hurts bosses:** touching the boss deals damage.
- Make the change obvious: a different look for Zuzu (glow, colour shift, star trail), a timer on screen, and a sound.
- Suggested starting length is 8 seconds; tune it so Star Form helps a lot but does not end a boss fight by itself.
- Name and look must be original. Zayn's idea came from Sonic's emerald power-up; keep the idea, not the look.

## Size and difficulty

- **Length:** each new level is **2.5x** as long as an average Chapter 1 level. Today the three levels are 33,544, 24,557 and 25,432 world px long (about 27,800 on average), so aim for about **70,000 px** each. Scale the par times and spark counts in step.
- **Bosses:** **2x** as hard as Umbra, the toughest boss today (hp 5). As a starting point:
  - twice the hits to beat (hp 10)
  - attacks about twice as often
  - one extra attack pattern partway through the fight
- Hard but fair: every attack is telegraphed, and there is a checkpoint lantern right before each arena.

## Chapter 2 in the game

- Chapter 1 (levels 1 to 3) stays exactly as it is. Do not change its layouts, so `SCORE_SEASON` does not need to change.
- Add a way to pick **Chapter 2** from the title screen once Chapter 1 has been finished. Locked chapters and levels follow the existing `unlocked` pattern.
- Each new level gets its own banner, finish sign, results screen, and an original music theme in the music sequencer.
- **Leaderboards:** add boards for level 4, level 5 and "Chapter 2 run" alongside the four that exist. The worker (`src/worker.js`) has to accept the new board numbers. The `scores` table already stores the board number, so no migration should be needed; if one turns out to be needed, it goes in a new numbered file and the owner is asked before it is applied remotely.
- **Dare links:** `#beat=` needs to cover levels 4 and 5 and the Chapter 2 run.
- Update the README, the title text and the link-preview text where they say "three levels".

## How to work

- Branch: `feat/chapter-2`. Nothing goes to `main` (the live site) without the owner's OK.
- Keep the game in one file, `public/index.html`. Use the existing level builder (`makeLevel`), boss code and theme system rather than new systems.
- Before calling it done, run the checklist in `CLAUDE.md` at phone size and in landscape. Also play through levels 4 and 5 end to end and beat both bosses, both with Star Form and without it, and say plainly what was and was not checked.

## Still open

- Nothing at the moment. Ask the owner before adding story beyond what is written here.
