/* Which is more? Two piles, tap the bigger. No numerals needed. */
import { $ } from "../../core/dom.js";
import { rand } from "../../core/random.js";
import { T, after, blip, say, state } from "../context.js";
import { ask, nudge, win } from "../round.js";
import { addSnacks, emptyTray } from "../scene.js";

export function more(){
  const a = rand(1, state.max);
  let b, guard = 0;
  do { b = rand(1, state.max); guard++; }
  while (Math.abs(a - b) < 2 && guard < 60);
  if (a === b) b = a < state.max ? a + 1 : a - 1;
  state.target = a > b ? 0 : 1;

  const tray = emptyTray("tray pair");
  tray.innerHTML = '<div class="half" data-i="0"></div><div class="half" data-i="1"></div>';
  [a, b].forEach((n, i) => {
    const half = tray.children[i];
    addSnacks(half, n, "small arrive", .05);
    half.addEventListener("click", () => choose(i, half));
  });

  $("controls").innerHTML = "";
  ask(T.which);
}

function choose(i, half){
  if (state.busy) return;
  if (i !== state.target){ nudge(half); return; }
  state.busy = true;
  half.classList.add("win");
  say(T.more);
  blip(660, .16);
  after(950, win);
}
