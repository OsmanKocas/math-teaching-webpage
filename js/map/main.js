/* The island map: beat a boss to open the next island. Free practice on the
   Zizzo page stays open for everything. */
import { $, reveal } from "../core/dom.js";
import { detectLang, fill, withLang } from "../core/i18n.js";
import { boss, svg } from "../core/monsters.js";
import { islandsBeaten } from "../core/progress.js";
import { makeBlip } from "../core/sound.js";
import { paintStarCount } from "../core/star-count.js";
import { HEARTS, ISLANDS } from "./islands.js";
import { STRINGS } from "./strings.js";

const lang = detectLang(), T = STRINGS[lang], blip = makeBlip(.18, .15);
const COLOR = { "+":"#C6F135", "−":"#FF5CA8", "×":"#4CC9F0", "÷":"#FF9F1C", "½":"#B892FF", mix:"#FFD84D" };

/* The path winds down a 360-wide drawing. */
const STEP = 118;
const at = i => [180 + Math.sin(i * 1.15) * 98, 84 + i * STEP];

function trail(beaten){
  return ISLANDS.slice(1).map((_, i) => {
    const [x1, y1] = at(i), [x2, y2] = at(i + 1), mid = (y1 + y2) / 2;
    return '<path class="trail' + (i < beaten ? " walked" : "") + '" d="M' + x1 + ' ' + y1
      + 'C' + x1 + ' ' + mid + ' ' + x2 + ' ' + mid + ' ' + x2 + ' ' + y2 + '"/>';
  }).join("");
}

function islandArt(i, beaten){
  const { op } = ISLANDS[i], [x, y] = at(i);
  const status = i < beaten ? "won" : i === beaten ? "open" : "locked";
  const sign = status === "locked"
    ? '<path d="M-9 -16v-6a9 9 0 0118 0v6M-14 -16h28v20h-28z" class="lock"/>'
    : '<rect x="-20" y="-36" width="40" height="40" rx="12" fill="' + COLOR[op] + '" class="ink"/>'
      + '<text y="-15" class="op">' + (op === "mix" ? "★" : op) + '</text>';
  const flag = status === "won" ? '<path d="M30 -4v-40l18 8-18 8" class="flag"/>' : "";
  return '<g class="island ' + status + '" data-n="' + (i + 1) + '" transform="translate(' + x.toFixed(1) + ' ' + y + ')" role="button" tabindex="0" aria-label="'
    + fill(T.island, { n:i + 1 }) + ', ' + T.skills[op] + '">'
    + (status === "open" ? '<ellipse class="glow" cy="8" rx="64" ry="32"/>' : "")
    + '<ellipse cy="12" rx="54" ry="22" class="sand"/><ellipse cy="5" rx="42" ry="15" class="grass"/>'
    + sign + flag + '</g>';
}

let chosen = 0;

function paint(){
  const beaten = Math.min(islandsBeaten(), ISLANDS.length);
  paintStarCount();
  $("scroll").innerHTML = '<svg viewBox="0 0 360 ' + (ISLANDS.length * STEP + 30) + '">'
    + trail(beaten) + ISLANDS.map((_, i) => islandArt(i, beaten)).join("") + '</svg>';
  document.querySelectorAll(".island").forEach(g => {
    g.addEventListener("click", () => tap(g));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); tap(g); } });
  });
  select(Math.min(beaten + 1, ISLANDS.length));
  document.querySelector('[data-n="' + chosen + '"]').scrollIntoView({ block:"center" });
}

function tap(g){
  if (g.classList.contains("locked")){
    blip(220, .2);
    g.classList.remove("nope");
    void g.getBoundingClientRect();
    g.classList.add("nope");
    return;
  }
  blip(560, .12);
  select(Number(g.dataset.n));
}

function select(n){
  chosen = n;
  const won = n <= islandsBeaten(), { op } = ISLANDS[n - 1];
  document.querySelectorAll(".island").forEach(g => g.classList.toggle("chosen", Number(g.dataset.n) === n));
  $("who").innerHTML = svg(boss(n - 1, won ? "yay" : "idle"));
  $("name").textContent = fill(T.island, { n }) + ": " + T.skills[op];
  $("hint").textContent = islandsBeaten() >= ISLANDS.length && n === ISLANDS.length ? T.finished
    : won ? T.won : fill(T.open, { n:HEARTS });
  $("goBoss").textContent = T.boss;
  $("goPractice").textContent = T.practise;
  $("goPractice").href = withLang("math.html", lang) + "&island=" + n;
  $("goBoss").href = $("goPractice").href + "&boss=1";
  $("sheet").hidden = false;
}

document.documentElement.lang = lang;
document.title = T.title;
$("title").textContent = T.title;
$("toHub").addEventListener("click", () => { location.href = withLang("index.html", lang); });
addEventListener("pageshow", e => { if (e.persisted) paint(); });
reveal();
paint();
