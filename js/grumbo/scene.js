/* Drawing: monster, snacks, stars, confetti. */
import { $ } from "../core/dom.js";
import { ITEMS } from "../core/items.js";
import { grumbo } from "../core/monsters.js";
import { lookOf, ownedIn } from "../core/progress.js";
import { rand, pick } from "../core/random.js";
import { SNACKS, STAR_PATH } from "./art.js";
import { ROUND, state } from "./context.js";

export function setMonster(mood, id = "monster"){ $(id).innerHTML = grumbo(mood, lookOf("grumbo")); }

/* cls restarts the hop or shake: "yay", "hmm" or "" */
export function setBay(cls){
  const bay = $("bay");
  bay.className = "bay";
  if (!cls) return;
  void bay.offsetWidth;
  bay.className = "bay " + cls;
}

let snack = SNACKS[0];
export function newSnack(){
  snack = pick(SNACKS.concat(ownedIn("snack").map(id => ITEMS[id].art)));
}

/* Put count snacks in a box, arriving one after another. */
export function addSnacks(box, count, cls, gap){
  for (let i = 0; i < count; i++){
    box.insertAdjacentHTML("beforeend",
      '<svg class="item ' + cls + '" viewBox="0 0 64 64">' + snack + '</svg>');
  }
  Array.from(box.children).forEach((c, i) => { c.style.animationDelay = (i * gap) + "s"; });
}

export function emptyTray(cls = "tray"){
  const tray = $("tray");
  tray.className = cls;
  tray.innerHTML = "";
  return tray;
}

function starRow(cls){
  return ('<svg viewBox="0 0 24 24"><path ' + cls + 'd="' + STAR_PATH + '"/></svg>').repeat(ROUND);
}
export function drawStars(){ $("stars").innerHTML = starRow('class="s" '); paintStars(); }
export function drawBigStars(){ $("bigstars").innerHTML = starRow(""); }
export function paintStars(){
  $("stars").querySelectorAll(".s").forEach((s, i) => s.classList.toggle("lit", i < state.step));
}

export function confetti(){
  const box = $("confetti"), colors = ["#C6F135","#FF5CA8","#FF9F1C","#4CC9F0","#FFF4E0"];
  for (let i = 0; i < 34; i++){
    const b = document.createElement("b");
    b.style.left = rand(0, 100) + "vw";
    b.style.top = "-24px";
    b.style.background = pick(colors);
    b.style.animationDelay = (Math.random() * .35) + "s";
    box.appendChild(b);
  }
  setTimeout(() => { box.innerHTML = ""; }, 2200);
}
