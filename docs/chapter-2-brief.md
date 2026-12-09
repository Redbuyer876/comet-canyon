# Chapter 2 brief: levels 4 and 5

Designed by Zayn (the game's creator) with his dad. This brief is the hand-off for building Chapter 2 on its own branch. Read `CLAUDE.md` first; every rule there applies.

## The story

Chapter 1 ends with Zuzu home before sunrise. In Chapter 2, Zuzu travels to new planets to **save his friends**. Each level has one friend to rescue, freed by beating that level's boss.

- Zuzu is **he / him** everywhere (story text, hints, banners, comments).
- Zuzu never dies in the story. Losing a life in play works as it does now.

## Level 4: the Crystal Planet

- **Friend to save:** Samir.
- **Boss:** a giant robot with laser eyes. It tracks Zuzu and fires laser beams from its eyes.
- **Look:** a crystal world. Glassy, faceted shapes in the game's flat poster style, with its own palette in `THEMES`.

## Level 5: Pizza World

- **Friend to save:** not named yet. Ask the owner before final text goes in; use "your friend" until then.
- **Boss:** a big gorilla with black fur, **not** a cyborg. Its attack is to leap and slam down to smoosh Zuzu, so the player must read the jump and get out from under it.
- **Look:** a pizza world: cheesy, saucy, crust-like terrain in the flat poster style.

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

- The name of the friend saved in level 5.
- Whether the Chapter 2 ending gets its own short finale screen.
