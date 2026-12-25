/* Grumbo: counting for kids who can't read yet.
   Every instruction is spoken. Nothing can be failed. */
import { $, press, reveal, show } from "../core/dom.js";
import { wireLangButton, withLang } from "../core/i18n.js";
import { choose, finishQuest } from "../core/progress.js";
import { pick } from "../core/random.js";
import { paintStarCount } from "../core/star-count.js";
import { QUEST_STARS } from "../map/islands.js";
import { LANG, T, blip, say, speaker, state } from "./context.js";
import { PLAN } from "./levels.js";
import { count } from "./modes/count.js";
import { feed } from "./modes/feed.js";
import { more } from "./modes/more.js";
import { leaveRound, replay, startRound } from "./round.js";
import { drawStars, setMonster } from "./scene.js";

/* To add a game: write modes/yours.js, list it here and in PLAN
   (levels.js), and add a data-mode="yours" card to count.html. */
const MODES = { count, feed, more };
const only = name => ({ next:() => ({ turn:MODES[name], plan:PLAN[name] }) });

const goHome = () => { location.href = withLang("index.html", LANG); };

/* The daily quest mixes all three games. */
const QUEST = {
  next: () => only(pick(Object.keys(MODES))).next(),
  leave: goHome,
  finish(){
    $("againBtn").hidden = true;
    $("doneBtn").hidden = false;
    return finishQuest("grumbo", QUEST_STARS) ? T.gift : "";
  }
};
const onQuest = new URLSearchParams(location.search).has("quest");

function paintRange(){
  press($("ranges"), document.querySelector('[data-max="' + state.range + '"]'));
}

document.documentElement.lang = LANG;
document.querySelectorAll(".mode-name").forEach((n, i) => { n.textContent = T.modes[i]; });
wireLangButton($("langBtn"), $("langTag"), "count.html", LANG);

$("play").addEventListener("click", () => {
  speaker.prime();
  blip(660, .15);
  if (onQuest){ startRound(QUEST); return; }
  show("s-modes");
  setTimeout(() => say(T.pickGame), 300);
});

$("s-modes").addEventListener("click", e => {
  const m = e.target.closest(".mode");
  if (m){ blip(560, .14); startRound(only(m.dataset.mode)); return; }
  const r = e.target.closest(".range");
  if (r){
    state.range = Number(r.dataset.max);
    choose("grumbo.range", state.range);
    paintRange();
    blip(500, .12);
  }
});

$("homeBtn").addEventListener("click", leaveRound);
$("homeFromModes").addEventListener("click", goHome);
$("doneBtn").addEventListener("click", goHome);
$("repeat").addEventListener("click", () => say(state.prompt));
$("againBtn").addEventListener("click", replay);
document.addEventListener("click", speaker.prime, { once:true });

setMonster("idle", "heroMonster");
setMonster("idle");
drawStars();
paintRange();
paintStarCount();
/* A big play button first: phones only allow speech after a tap. */
if (onQuest) show("s-title");
reveal();
