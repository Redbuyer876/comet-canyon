# Chapter 3 brief: levels 6 and 7

Designed by Zayn (the game's creator) with his dad. This brief is the hand-off for building Chapter 3 on its own branch. Read `CLAUDE.md` first; every rule there applies. Chapter 2 (`docs/chapter-2-brief.md`, `docs/chapter-2-build-notes.md`) is the model to follow: reuse its systems (course pieces, Star Form, rescue chats, friends who follow, chapter ending, chapter boards) rather than building new ones.

## The story

- **Level 6:** Samir goes to Jamaica on a trip and has to rescue his **Grandma** and **Grandpa** from the **big creepy spider** that lives in the mountains. In this level the player **plays as Samir**, not Zuzu.
- **Level 7:** Zuzu goes to the **Snow Planet** to save his **mom, Ali**, and his **dad, Ra Ra**, from the **Snow Riddler**.
- Zuzu and his friends are **he / him**; Ali is **she / her**.
- Zuzu is Zayn's in-game self. Zayn does not appear as a separate character.
- Bosses are bad guys; family and friends are good guys. Nobody dies in the story.

## Level 6: Jamaica

- **Playable character: Samir.** Use Samir's look from Chapter 2 (the mint comet with two prongs, `PALS[1]`, `drawPal`) for the player in this level, with the same controls, physics, glow (three hits), tail and Blaze as Zuzu. Zuzu does not appear in level 6.
- **Look:** Jamaica's mountains in the flat poster style: layered green mountains, a warm sky and the sun, palm silhouettes. The Jamaican flag's black, green and gold may be used as accents here, as with the drawn flag in Chapter 2.
- **Boss: the big creepy spider.** It lives in the mountains and attacks with **webs**. A web hit takes **one of Samir's three glow points**, like any other hit, so three hits and he burns out. Keep it spooky but fun for a 9-year-old: a big round body, long legs, lots of eyes, no gore.
- **Who is held:** Grandma and Grandpa, caught in a web in the arena until the spider is beaten.

## Level 7: Snow Planet

- **Playable character:** Zuzu.
- **Look:** a snowy, icy planet in the flat poster style: snow drifts, icy slabs, falling snow.
- **Boss: the Snow Riddler.** A spooky snowman in a hat. His **hat makes snowmen** that come after Zuzu, and he **throws snowballs**. Give him his own original design: do not copy any film, TV or game character.
- **Who is held:** Ali and Ra Ra, frozen in a block of ice (or similar) in the arena until the Snow Riddler is beaten.

## Rescue conversations

As in Chapter 2: text bubbles after each boss, **3 to 4 back-and-forths at most**, tap to go on and a Skip button. Draft lines (the wording can be polished, but keep it this short and warm):

**Level 6: Samir saves Grandma and Grandpa**
> **Samir:** Grandma! Grandpa! I'm here!
> **Grandma:** Samir! That spider had us wrapped up tight!
> **Grandpa:** You came all this way for us?
> **Samir:** Of course. Now, where's that Jamaica trip you promised? 🇯🇲

**Level 7: Zuzu saves Ali and Ra Ra**
> **Zuzu:** Mom! Dad!
> **Ali:** Zuzu! You found us!
> **Ra Ra:** That Snow Riddler froze us solid. Good thing you're fast!
> **Zuzu:** Let's go home.

- The flag after Samir's last line is the drawn Jamaican flag from Chapter 2, not the emoji.

## Characters' looks

- **Grandma, Grandpa, Ali and Ra Ra** are little comets like Zuzu and Samir (`PALS`, `drawPal`), each with his or her own colour from the `:root` palette and a small touch of their own:
  - Grandma and Grandpa: small glasses, grey tufts.
  - Ali and Ra Ra: a family likeness to Zuzu. Use the same orange family, told apart by a small detail.
- Rescued characters follow the player to the exit, as Samir and Aron do in Chapter 2.

## Chapter 3 ending screen

- Zuzu at home with **Ali and Ra Ra**, in the flat poster style.
- A "Chapter 3 complete" title with the run's time, sparks and Chapter 3 rank, and the usual Play again, Retry, Beat my time and Chip in buttons.
- The same open teaser as Chapter 2: "More adventures coming soon". Do not name a next destination.

## Star Form

Every level from now on has Star Form, Samir included in level 6. Same rules as Chapter 2:
- a gem on the course and one in the boss arena
- faster, invincible, hurts the boss
- does not save the player from a fall
- the same look; for Samir, the glow and star use his colours

## Size and difficulty

- **Length:** the same as levels 4 and 5, about **70,000 px** each, laid out with the Chapter 2 course pieces (`pieces`), with new variety where it fits the theme.
- **Bosses:** **10 hit points** each, like levels 4 and 5, but **a tad harder**: attacks about **10 to 15% faster and more frequent** than the Crystal Robot's and the Big Gorilla's. Add one extra attack pattern in the second half of each fight.
- Hard but fair: every attack is telegraphed, and there is a checkpoint lantern right before each arena.
- Scale par times and spark counts in step with Chapter 2.

## Chapter 3 in the game

- Chapters 1 and 2 must play exactly as they do now. Do not change their layouts, so `SCORE_SEASON` does not need to change.
- **Unlocking:** Chapter 3 opens once level 5 has been finished, following the existing `unlocked` pattern. Add a Chapter 3 row (levels 6 and 7) to the title screen, shown only when it is unlocked. On the level 5 results screen, the main button leads on to Chapter 3.
- **Leaderboards:** add boards for level 6, level 7 and the "Chapter 3 run" (boards 7, 8 and 9), with the board panel's chapter tabs extended to a third chapter. `src/worker.js` must accept the new boards (`BOARD_LIMITS`). The `scores` table already stores the board number, so no migration should be needed. If one turns out to be needed, it goes in a new numbered file and the owner is asked before it is applied remotely.
- **Dare links:** `#beat=` covers levels 6 and 7 and the Chapter 3 run (`ch3`). **Chapter 3 dares respect the lock:** opening one before Chapter 3 is unlocked shows the dare with a clear line such as "Finish Chapter 2 to unlock this dare", and Start begins a normal run from level 1. **Chapter 2 dares stay open** to anyone, as they are today (the owner wants that loophole kept).
- **Pause → Home** must keep working in every level.
- Each new level gets its own banner, finish sign, results screen and an original music theme in the music sequencer.
- Update the title text, README and link-preview text where they count levels and bosses ("Five levels, five bosses" becomes seven).

## How to work

- Branch: `feat/chapter-3`. Nothing goes to `main` (the live site) without the owner's OK.
- Keep the game in one file, `public/index.html`.
- Before calling it done, run the checklist in `CLAUDE.md` at phone size and in landscape. Also play levels 6 and 7 end to end and beat both bosses with and without Star Form. Check that Chapters 1 and 2 still play, that a Chapter 3 dare is locked for a new player and a Chapter 2 dare is not, and that Pause → Home works in level 6 and 7. Say plainly what was and was not checked.
- Write your choices where the brief was silent into `docs/chapter-3-build-notes.md`, as Chapter 2 did.

## Still open

- Nothing at the moment. Ask the owner before adding story beyond what is written here.
