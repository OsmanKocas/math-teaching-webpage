/* Zizzo: the four operations and fractions, each with a picture that
   shows why the answer is the answer. */
import { $, press, reveal } from "../core/dom.js";
import { fill, wireLangButton, withLang } from "../core/i18n.js";
import { paintStarCount } from "../core/star-count.js";
import { LANG, T, blip } from "./context.js";
import { kindFromAddress } from "./kinds.js";
import { begin, beginPractice, leaveRound, level, setAid, setTier, settings, togglePicture, typeKey } from "./round.js";

/* ---- labels ---- */
function paint(selector, texts){
  document.querySelectorAll(selector).forEach((node, i) => {
    node.innerHTML = texts[i][0] + "<small>" + texts[i][1] + "</small>";
  });
}
/* fractions describe their sizes differently from whole numbers */
function paintTiers(){ paint("#tiers .tier", [T.auto].concat(settings.op === "½" ? T.fTiers : T.tiers)); }

/* Everything on the setup screen that changes as the child plays. */
function paintSetup(){
  document.querySelectorAll(".op").forEach(o => {
    o.querySelector(".lv").textContent =
      settings.tier === 0 ? fill(T.level, { n:level(o.dataset.op) }) : "";
  });
  press($("tiers"), document.querySelector('[data-tier="' + settings.tier + '"]'));
  press($("aids"),  document.querySelector('[data-aid="' + (settings.aid ? 1 : 0) + '"]'));
  paintStarCount();
}

document.documentElement.lang = LANG;
document.querySelectorAll(".label").forEach((n, i) => { n.textContent = [T.skill, T.size, T.pics][i]; });
paint("#ops .txt", T.ops.concat([T.opFrac]));
paint("#aids .tier", T.aids);
paintTiers();
paintSetup();
document.querySelector(".veil").textContent = T.veil;
wireLangButton($("langBtn"), $("langTag"), "math.html", LANG);

/* ---- setup screen ---- */
$("ops").addEventListener("click", e => {
  const o = e.target.closest(".op");
  if (!o) return;
  settings.op = o.dataset.op;
  paintTiers();
  blip(560, .12);
  beginPractice();
});

function wireChoice(id, choose){
  $(id).addEventListener("click", e => {
    const t = e.target.closest(".tier");
    if (!t) return;
    choose(t.dataset);
    paintSetup();
    blip(480, .1);
  });
}
wireChoice("tiers", d => setTier(Number(d.tier)));
wireChoice("aids",  d => setAid(d.aid === "1"));

/* ---- play screen ---- */
$("pad").addEventListener("click", e => {
  const k = e.target.closest(".key");
  if (k) typeKey(k.dataset.k);
});
$("peek").addEventListener("click", togglePicture);
document.addEventListener("keydown", e => {
  if (!$("s-play").classList.contains("on")) return;
  if (/^[0-9]$/.test(e.key)) typeKey(e.key);
  else if (e.key === "Backspace") typeKey("del");
  else if (e.key === "Enter") typeKey("go");
});

/* ---- moving between screens ---- */
["quit", "quit2"].forEach(id => $(id).addEventListener("click", leaveRound));
["quit", "quit2", "switch"].forEach(id => $(id).addEventListener("click", paintSetup));
$("toHub").addEventListener("click", () => { location.href = withLang("index.html", LANG); });

/* From the map or the daily quest, go straight into the round. */
const asked = kindFromAddress(level);
if (asked) begin(asked);

reveal();
