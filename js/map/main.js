/* The island map: beat a boss to open the next island. Free practice on the
   Zizzo page stays open for everything. */
import { $, reveal } from "../core/dom.js";
import { detectLang, fill, withLang } from "../core/i18n.js";
import { ITEMS } from "../core/items.js";
import { boss, svg, zizzo } from "../core/monsters.js";
import { chestOpened, islandsBeaten, lookOf, openChest, wear } from "../core/progress.js";
import { makeBlip } from "../core/sound.js";
import { paintStarCount } from "../core/star-count.js";
import { thumb } from "../core/thumb.js";
import { STRINGS as SHOP } from "../shop/strings.js";
import { EVERY, PRIZES, SURPRISES, chestAfter } from "./chests.js";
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

/* Chests sit beside the path, just after every third island. */
function chestArt(k, beaten){
  const n = k * EVERY, [x1, y1] = at(n - 1), last = n === ISLANDS.length;
  const mid = last ? x1 : (x1 + at(n)[0]) / 2;
  const x = last ? 180 : mid > 180 ? mid - 112 : mid + 112, y = y1 + (last ? 86 : STEP / 2 - 8);
  const status = chestOpened(k) ? "opened" : n <= beaten ? "ready" : "shut";
  const lid = status === "opened"
    ? '<path d="M-27 -10L-22 -32H22L27 -10z" fill="#8A5A2B" class="ink"/><path d="M-20 -10q8 -12 20 -6t20 6z" fill="#FFD84D" class="ink"/>'
    : '<path d="M-27 -8v-6q0 -14 14 -14h26q14 0 14 14v6z" fill="#B8763A" class="ink"/>';
  return '<g class="chest ' + status + '" data-k="' + k + '" transform="translate(' + x.toFixed(1) + ' ' + y + ')" role="button" tabindex="0" aria-label="' + T.chest + '">'
    + (status === "ready" ? '<circle class="glow" cy="-4" r="40"/>' : "")
    + '<g class="box">' + lid
    + '<rect x="-27" y="-10" width="54" height="26" rx="4" fill="#B8763A" class="ink"/>'
    + '<rect x="-7" y="-14" width="14" height="15" rx="4" fill="#FFD84D" class="ink"/></g></g>';
}

/* Zizzo stands on the newest island, in whatever he is wearing. */
const SPOT = [-62, -44];
function walkerArt(i){
  const [x, y] = at(i);
  return '<g id="walker" transform="translate(' + x + ' ' + y + ')"><svg x="' + SPOT[0] + '" y="' + SPOT[1]
    + '" width="50" height="50" viewBox="0 0 120 120">' + zizzo("idle", lookOf("zizzo")) + '</svg></g>';
}

/* After a win: walk along the path from island i to the next one. */
function walk(i, done){
  const trail = document.querySelectorAll(".trail")[i], walker = $("walker");
  const length = trail.getTotalLength(), box = $("scroll"), start = performance.now();
  let beat = 0;
  trail.classList.add("walked");
  (function frame(now){
    const p = Math.min(1, Math.max(0, (now - start) / 1700)), at = trail.getPointAtLength(length * p);
    const hop = Math.abs(Math.sin(p * Math.PI * 5)) * 9;
    walker.setAttribute("transform", "translate(" + at.x + " " + (at.y - hop) + ")");
    box.scrollTop = at.y * box.firstChild.clientWidth / 360 - box.clientHeight / 2;
    if (p * 5 >= beat){ blip(440 + beat * 60, .08); beat++; }
    if (p < 1) requestAnimationFrame(frame); else done();
  })(start);
}

let chosen = 0;

/* beaten can be given to draw the map as it was a moment ago. */
function paint(beaten = Math.min(islandsBeaten(), ISLANDS.length)){
  paintStarCount();
  $("scroll").innerHTML = '<svg viewBox="0 0 360 ' + (ISLANDS.length * STEP + 100) + '">'
    + trail(beaten) + ISLANDS.map((_, i) => islandArt(i, beaten)).join("")
    + PRIZES.map((_, i) => chestArt(i + 1, beaten)).join("")
    + walkerArt(Math.min(beaten, ISLANDS.length - 1)) + '</svg>';
  document.querySelectorAll(".island, .chest").forEach(g => {
    const tap = g.dataset.k ? tapChest : tapIsland;
    g.addEventListener("click", () => tap(g));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); tap(g); } });
  });
  select(Math.min(beaten + 1, ISLANDS.length));
  document.querySelector('[data-n="' + chosen + '"]').scrollIntoView({ block:"center" });
}

function shake(g){
  blip(220, .2);
  g.classList.remove("nope");
  void g.getBoundingClientRect();
  g.classList.add("nope");
}

function tapChest(g){
  const k = Number(g.dataset.k);
  if (g.classList.contains("shut")){
    shake(g);
    $("hint").textContent = fill(T.chestShut, { n:k * EVERY });
    return;
  }
  if (!chestOpened(k)) [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => blip(f, .2), i * 110));
  openChest(k, PRIZES[k - 1]);
  showTreasure(k);
}

function showTreasure(k){
  const prize = PRIZES[k - 1], { slot } = ITEMS[prize], snack = slot === "snack";
  const [joke, answer, fact] = SURPRISES[lang][k - 1];
  const button = $("prizeWear");
  const look = () => {
    const on = lookOf("zizzo")[slot] === prize;
    $("prizeArt").innerHTML = snack ? thumb(prize) : svg(zizzo("yay", { ...lookOf("zizzo"), [slot]:prize }));
    button.textContent = snack ? T.eat : on ? T.worn : T.wear;
    button.disabled = snack || on;
  };
  $("prizeName").textContent = fill(T.found, { x:SHOP[lang].names[prize] });
  button.onclick = () => { wear("zizzo", slot, prize); blip(680, .15); look(); };
  look();
  $("jokeTitle").textContent = T.joke;
  $("joke").textContent = joke;
  $("answer").textContent = T.answer;
  $("answer").disabled = false;
  $("answer").onclick = () => { $("answer").textContent = answer; $("answer").disabled = true; blip(880, .2); };
  $("factTitle").textContent = T.fact;
  $("fact").textContent = fact;
  $("closeTreasure").textContent = T.close;
  $("treasure").hidden = false;
  $("treasure").firstElementChild.scrollTop = 0;
}

function tapIsland(g){
  if (g.classList.contains("locked")){ shake(g); return; }
  blip(560, .12);
  select(Number(g.dataset.n));
}

/* How far off the next chest is, from island n. */
function chestHint(n){
  const left = (EVERY - n % EVERY) % EVERY + 1;
  return left === 1 ? T.chestNext : fill(T.chestIn, { n:left });
}

function select(n){
  chosen = n;
  const won = n <= islandsBeaten(), { op } = ISLANDS[n - 1];
  document.querySelectorAll(".island").forEach(g => g.classList.toggle("chosen", Number(g.dataset.n) === n));
  $("who").innerHTML = svg(boss(n - 1, won ? "yay" : "idle"));
  $("name").textContent = fill(T.island, { n }) + ": " + T.skills[op];
  $("hint").textContent = islandsBeaten() >= ISLANDS.length && n === ISLANDS.length ? T.finished
    : won ? T.won : fill(T.open, { n:HEARTS }) + " " + chestHint(n);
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
$("closeTreasure").addEventListener("click", () => {
  $("treasure").hidden = true;
  const top = $("scroll").scrollTop;
  paint();                            // the chest is open, and Zizzo may have changed
  $("scroll").scrollTop = top;
});
reveal();

/* Straight from beating a boss: show the walk once, then the map as it is. */
const won = Number(new URLSearchParams(location.search).get("won"));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
history.replaceState(null, "", withLang("map.html", lang));
if (won && won === islandsBeaten() && won < ISLANDS.length && !still){
  paint(won - 1);
  $("sheet").hidden = true;
  walk(won - 1, () => { paint(); showChest(); });
} else { paint(); if (won) showChest(); }

/* Keep a chest that has just been won in view. */
function showChest(){
  const chest = chestAfter(won) && document.querySelector('[data-k="' + chestAfter(won) + '"]');
  if (chest) chest.scrollIntoView({ block:"center" });
}
