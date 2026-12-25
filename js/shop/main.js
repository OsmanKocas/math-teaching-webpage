/* The monster shop. Tapping only tries a thing on; the big button gets it. */
import { $, reveal } from "../core/dom.js";
import { detectLang, fill, withLang } from "../core/i18n.js";
import { ITEMS } from "../core/items.js";
import { grumbo, svg, zizzo } from "../core/monsters.js";
import { buy, lookOf, owns, stars, wear } from "../core/progress.js";
import { makeBlip } from "../core/sound.js";
import { paintStarCount } from "../core/star-count.js";
import { STRINGS } from "./strings.js";

const lang = detectLang(), T = STRINGS[lang], blip = makeBlip(.18, .15);
const DRAW = { grumbo, zizzo };
let who = "grumbo", tried = null;

const isOn = id => lookOf(who)[ITEMS[id].slot] === id;

function thumb(id){
  const { slot, art, fill:color } = ITEMS[id];
  if (slot === "snack") return '<svg viewBox="0 0 64 64">' + art + '</svg>';
  if (slot === "hat")   return '<svg viewBox="28 -4 76 44">' + art + '</svg>';
  if (slot === "face")  return '<svg viewBox="20 26 80 60">' + art.grumbo + '</svg>';
  return '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="' + color + '" stroke="#160C24" stroke-width="5"/></svg>';
}

function buildShelves(){
  $("shelves").innerHTML = Object.keys(T.shelves).map(slot =>
    '<h2>' + T.shelves[slot] + '</h2><div class="shelf">'
    + Object.keys(ITEMS).filter(id => ITEMS[id].slot === slot).map(id =>
        '<button class="item" data-id="' + id + '">' + thumb(id)
        + '<b>' + T.names[id] + '</b><small></small></button>').join("")
    + '</div>').join("");
}

function paint(){
  paintStarCount();
  Object.keys(DRAW).forEach(name => {
    const look = lookOf(name), box = $(name === "grumbo" ? "pickGrumbo" : "pickZizzo");
    if (name === who && tried && ITEMS[tried].slot !== "snack") look[ITEMS[tried].slot] = tried;
    box.innerHTML = svg(DRAW[name](name === who ? "yay" : "idle", look));
    box.setAttribute("aria-pressed", name === who);
  });
  document.querySelectorAll(".item").forEach(b => {
    const id = b.dataset.id, mine = owns(id);
    b.classList.toggle("tried", id === tried);
    b.classList.toggle("mine", mine);
    b.querySelector("small").textContent = !mine ? ITEMS[id].price + " ★" : isOn(id) ? "♥" : "✓";
  });
  paintButton();
}

function paintButton(){
  const b = $("act"), short = tried ? ITEMS[tried].price - stars() : 0;
  let label = T.look, live = false;
  if (tried && !owns(tried)){
    live = short <= 0;
    label = live ? fill(T.get, { n:ITEMS[tried].price }) : fill(T.need, { n:short });
  } else if (tried && ITEMS[tried].slot === "snack") label = T.snack;
  else if (tried){ live = true; label = isOn(tried) ? T.off : T.wear; }
  b.textContent = label;
  b.disabled = !live;
}

function act(){
  const { slot } = ITEMS[tried];
  if (!owns(tried)){
    if (!buy(tried)) return;
    if (slot !== "snack") wear(who, slot, tried);
    [659, 784, 1047].forEach((f, i) => setTimeout(() => blip(f, .2), i * 110));
  } else if (isOn(tried)){
    wear(who, slot, null);
    tried = null;                     // so the mirror shows it really came off
    blip(380, .12);
  } else {
    wear(who, slot, tried);
    blip(620, .12);
  }
  paint();
}

document.documentElement.lang = lang;
document.title = T.title;
$("title").textContent = T.title;
buildShelves();
$("shelves").addEventListener("click", e => {
  const b = e.target.closest(".item");
  if (!b) return;
  tried = b.dataset.id;
  blip(520, .1);
  paint();
});
[["pickGrumbo", "grumbo"], ["pickZizzo", "zizzo"]].forEach(([id, name]) =>
  $(id).addEventListener("click", () => { who = name; tried = null; blip(480, .1); paint(); }));
$("act").addEventListener("click", act);
$("toHub").addEventListener("click", () => { location.href = withLang("index.html", lang); });
paint();
reveal();
