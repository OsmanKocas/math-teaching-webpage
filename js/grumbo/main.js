/* Grumbo: counting for kids who can't read yet.
   Every instruction is spoken. Nothing can be failed. */
import { $, press, reveal, show } from "../core/dom.js";
import { wireLangButton, withLang } from "../core/i18n.js";
import { LANG, T, blip, say, speaker, state } from "./context.js";
import { count } from "./modes/count.js";
import { feed } from "./modes/feed.js";
import { more } from "./modes/more.js";
import { leaveRound, replay, startRound } from "./round.js";
import { drawStars, setMonster } from "./scene.js";

/* To add a game: write modes/yours.js, list it here, and add a
   data-mode="yours" card to count.html. */
const MODES = { count, feed, more };

document.documentElement.lang = LANG;
document.querySelectorAll(".mode-name").forEach((n, i) => { n.textContent = T.modes[i]; });
wireLangButton($("langBtn"), $("langTag"), "count.html", LANG);

$("play").addEventListener("click", () => {
  speaker.prime();
  blip(660, .15);
  show("s-modes");
  setTimeout(() => say(T.pickGame), 300);
});

$("s-modes").addEventListener("click", e => {
  const m = e.target.closest(".mode");
  if (m){ blip(560, .14); startRound(MODES[m.dataset.mode]); return; }
  const r = e.target.closest(".range");
  if (r){
    state.max = Number(r.dataset.max);
    press($("ranges"), r);
    blip(500, .12);
  }
});

$("homeBtn").addEventListener("click", leaveRound);
$("homeFromModes").addEventListener("click", () => { location.href = withLang("index.html", LANG); });
$("repeat").addEventListener("click", () => say(state.prompt));
$("againBtn").addEventListener("click", replay);
document.addEventListener("click", speaker.prime, { once:true });

setMonster("idle", "heroMonster");
setMonster("idle");
drawStars();
reveal();
