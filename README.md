# Monster Maths / Canavar Matematik

Maths games for kids, built as a phone web app, in English and Turkish.
No build step, no dependencies, no server code — just static files.

## Structure

```
index.html  count.html  math.html
map.html  shop.html                  page markup only
css/base.css                         colours, reset, page frame (all pages)
css/hub.css  grumbo.css  zizzo.css
    map.css  shop.css                one per page
js/core/                             shared: language, sound, speech, timers,
                                     random, levels (ladder), saving (progress),
                                     monsters and what they wear (items)
js/hub/                              pick a monster, daily quest
js/map/                              island map; islands.js is the path
js/shop/                             monster shop
js/grumbo/                           counting, ages 3-5
  modes/                             one file per game: count, feed, more
  levels.js                          how big the numbers get
  round.js                           turns, stars, win, gentle nudge
  strings.js                         every word, English and Turkish
js/zizzo/                            four operations and fractions, ages 5-9
  questions.js                       makes the questions (pure, tested)
  levels.js                          the ten steps for each skill
  kinds.js                           practice, island, boss and quest rounds
  blocks.js                          tens-and-ones pictures
  areas.js                           big times cut into easier facts
  pictures.js                        dots, arrays, plates, bars
  sum-view.js  fraction-view.js      show a question, collect the answer
  round.js                           turns, marking, results
  strings.js                         every word, English and Turkish
tests/                               checks on the question maker
```

The browser loads the modules directly, so there is still no build step.
Modules need a web server, so double-clicking an .html file shows a blank
page. To try it on a computer:

```
python3 -m http.server      then open http://localhost:8000
node --test tests/*.mjs     run the tests
```

**Adding a Grumbo game:** write `js/grumbo/modes/yours.js`, list it in
`MODES` in `js/grumbo/main.js` and `PLAN` in `js/grumbo/levels.js`, and add a
card to `count.html`.


## Language

The site picks a language from the device, then lets you override it:

- `?lang=tr` forces Turkish, `?lang=en` forces English
- No parameter means it reads `navigator.language` — a Turkish phone lands on
  Turkish automatically
- The EN/TR switch on the hub, and the small language button on each game
  screen, set the choice; it carries between pages through the URL

## Progress

Stars, levels and the last size picked are saved in the browser's local
storage. Nothing leaves the device, and no name or age is asked for.

- One set of progress per browser, shared by everyone who plays on it.
- A star for every question solved, even after a wrong try.
- **Auto** is the default size. A skill goes up a level after 8 of the last 10
  right first time, or the first 5 on a level all right. It goes back one,
  without saying so, after 3 misses in the last 5.
- Sizes picked by hand still earn stars but leave the level alone.
- "Start over" on the first page erases everything, after typing a word.
- Safari can erase a site's storage after about a week without a visit. Adding
  the game to the Home Screen avoids that, but the Home Screen copy keeps its
  own separate progress.

## Island map, shop and daily quest

- **Map:** 18 islands. Seven right first time out of 10 beats the boss and
  opens the next one, with 10 bonus stars the first time. Practice on the
  Zizzo page stays open for everything.
- **Chests:** every third island has one, with a prize the shop doesn't sell, a
  joke and a fun fact. Edit them in `js/map/chests.js`.
- **Shop:** stars buy hats, glasses, colours and snacks. Trying things on is
  free. Spending lowers the star total shown, never the levels.
- **Daily quest:** one short mixed round per monster per day, with 10 bonus
  stars. Missing a day costs nothing, and there are no streaks.

To add an island, edit `js/map/islands.js`. To add a shop item, add it to
`js/core/items.js` and name it in `js/shop/strings.js`.

The level rules are in `js/core/ladder.js`, saving is in `js/core/progress.js`, and
the steps are in `levels.js` for each monster.

### Turkish speech

Grumbo speaks aloud, and the Turkish build sets the utterance language to
`tr-TR` and prefers a Turkish system voice. iOS ships one (Yelda) and it is
good. Android coverage varies by manufacturer; if no Turkish voice is
installed the browser falls back to whatever it has, and the numbers will be
pronounced with an English accent. On Android that is fixed under
Settings → Language & input → Text-to-speech → install Turkish voice data.

Turkish counting words: sıfır, bir, iki, üç, dört, beş, altı, yedi, sekiz,
dokuz, on. The "Bana {n} tane ver!" phrasing works with every number without
suffix changes, so nothing has to be special-cased.

## Grumbo — ages 3 to 5 (count.html)

For kids who can't read yet. Every instruction is spoken aloud.

| Game | Turkish | What it teaches |
|---|---|---|
| **How many?** | Kaç tane? | Subitizing and numeral recognition. Snacks appear, the kid taps the matching numeral, then the game counts each item aloud. |
| **Feed me** | Beni doyur | One-to-one correspondence. A number appears; the kid taps exactly that many snacks, each counted aloud as it's eaten. |
| **Which is more?** | Hangisi daha çok? | Quantity comparison, no numerals needed. |

There is no failure state. A wrong tap wiggles and lets them try again.

## Zizzo — ages 5 to 9 (math.html)

The four operations, each paired with the visual model that makes it click:

| Operation | Turkish | Picture |
|---|---|---|
| **+** | Toplama | Two groups of dots pushed together. |
| **−** | Çıkarma | One group with some dots crossed out. |
| **×** | Çarpma | A rectangular array — rows of columns. The model that stops multiplication being pure memorisation. |
| **÷** | Bölme | A total shared out onto equal plates. |
| **½** | Kesirler | Shaded bars divided into equal parts. |

### Fractions (the advanced level)

Three question shapes are mixed through the round:

- **Name it** — a bar with some parts shaded; type the numerator and
  denominator. Typing the top number hops focus to the bottom one
  automatically.
- **Which is bigger** — two bars, tap the larger. No numerals involved, so it
  works before a kid can compute anything.
- **Add them** — same denominator, find the numerator. The denominator stays
  fixed on screen, which is itself the lesson: adding fifths gives you fifths.

Every generated fraction is already in lowest terms, so there is exactly one
right answer and no argument about whether 2/4 should have been 1/2. Sums stay
proper — no answers above 1 — and the two bars in a comparison are never
closer than about a tenth apart, which keeps it readable at a glance.

On the "name" and "which is bigger" questions the picture *is* the question,
so the eye button won't hide it.

Three number ranges and a toggle for whether the picture shows by default.
Answers go in by keypad, not multiple choice, so there is nothing to guess
from.

Get it wrong and the picture appears automatically — the scaffold arrives
when it's needed rather than sitting there permanently. Three wrong tries
reveals the answer and moves on. The results screen lists the specific facts
that were missed, deduplicated, so you know what to drill.

Division always divides exactly; subtraction never goes negative.

## Putting it on GitHub Pages

1. Open your repository on github.com
2. **Add file → Upload files**
3. Drag in all the files and the `css` and `js` folders
4. **Commit changes**
5. Settings → Pages → Source: *Deploy from a branch*, branch `main`,
   folder `/ (root)` → Save
6. Wait a minute, then open `https://yourname.github.io/your-repo-name/`

## Home screen

Open the URL in Safari → Share → **Add to Home Screen**. Launches fullscreen
with the monster icon and no address bar.

To pin a specific language, add the parameter before saving:
`.../your-repo-name/?lang=tr`

**Check the ringer switch before handing it to a small child.** iOS mutes
speech synthesis when the phone is on silent, and without the voice Grumbo is
unplayable for a pre-reader.

Safari caches home-screen icons aggressively. If you had an earlier version
installed, delete the shortcut and re-add it.

## Adding a third language

Copy the `en` block in each of the five `strings.js` files and translate the
values. Add the code to `LANGS` in `js/core/i18n.js`, a button to
`index.html`, and update `wireLangButton`, which currently flips between two
languages. For a language whose number words carry suffixes, watch the `give`
template in `js/grumbo/strings.js`: `"Give me {n}!"` assumes the number word
drops in unchanged.

## Tuning

**Grumbo**

- `ROUND` in `context.js`: stars per round. Five is about ninety seconds.
- `rate` in `js/core/speech.js`: speech speed. Lower is slower.
- `SNACKS` in `art.js`: four inline SVG drawings on a 64x64 grid.

**Zizzo**

- `ROUND` in `context.js`: questions per round.
- `makeSum()` in `questions.js`: number ranges for each size and operation.
- `fracDenoms()` in `questions.js`: denominators offered at each size.
- `makeFraction()` in `questions.js`: picks between the three question shapes.
  Repeat `"compare"` in the `pick([...])` list to make comparisons more common.
- `tooMany(n)` in `pictures.js`: how many dots before the picture becomes text.
- `wrong()` in `round.js`: three wrong tries reveals the answer.

Colours are at the top of `css/base.css`.

## Notes

- Sound effects are generated with the Web Audio API — no audio files.
- Both games respect `prefers-reduced-motion`.
- math.html accepts physical keyboard input (digits, Backspace, Enter), which
  helps when testing on a laptop.
