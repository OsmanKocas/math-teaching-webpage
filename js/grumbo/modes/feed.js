/* Feed me: a number appears, tap exactly that many snacks. */
import { $ } from "../../core/dom.js";
import { fill } from "../../core/i18n.js";
import { rand } from "../../core/random.js";
import { T, after, blip, say, state } from "../context.js";
import { ask, win } from "../round.js";
import { addSnacks, emptyTray, setBay, setMonster } from "../scene.js";

let eaten = 0;

export function feed(){
  const n = state.target = rand(1, Math.min(state.max, 6));
  eaten = 0;

  const tray = emptyTray();
  addSnacks(tray, n + rand(2, 4), "tap arrive", .05);
  Array.from(tray.children).forEach(c => c.addEventListener("click", () => eat(c)));

  $("controls").innerHTML = '<div class="target"><div class="bignum">' + n
    + '</div><div class="tally" id="tally">' + "<i></i>".repeat(n) + '</div></div>';

  ask(fill(T.give, { n:T.words[n] }));
}

function eat(item){
  if (state.busy || item.classList.contains("eaten")) return;
  eaten++;
  item.classList.add("eaten");
  item.style.pointerEvents = "none";
  blip(440 + eaten * 60, .15);
  say(T.words[eaten], .85);
  $("tally").children[eaten - 1].classList.add("on");

  setBay("yay");
  setMonster("yay");
  after(500, () => setMonster("idle"));

  if (eaten >= state.target){
    state.busy = true;
    after(950, win);
  }
}
