/* How many? Snacks appear, tap the matching numeral. */
import { $ } from "../../core/dom.js";
import { pick, rand, shuffle } from "../../core/random.js";
import { T, after, blip, say, state } from "../context.js";
import { ask, nudge, win } from "../round.js";
import { addSnacks, emptyTray } from "../scene.js";

export function count(){
  const n = state.target = rand(1, state.max);
  addSnacks(emptyTray(), n, n > 6 ? "small arrive" : "arrive", .07);

  $("controls").innerHTML = '<div class="choices">'
    + choices(n, state.max).map(v => '<button class="num" data-v="' + v + '">' + v + '</button>').join("")
    + '</div>';
  $("controls").querySelectorAll(".num").forEach(b =>
    b.addEventListener("click", () => choose(Number(b.dataset.v), b)));

  ask(T.ask);
}

/* The answer and two near misses, shuffled. */
function choices(n, max){
  const opts = [n];
  for (let guard = 0; opts.length < 3 && guard < 80; guard++){
    const c = n + pick([-2, -1, 1, 2]);
    if (c >= 1 && c <= max && !opts.includes(c)) opts.push(c);
  }
  for (let f = 1; opts.length < 3 && f <= max; f++){
    if (!opts.includes(f)) opts.push(f);
  }
  return shuffle(opts);
}

function choose(v, btn){
  if (state.busy) return;
  if (v !== state.target){ nudge(btn); return; }
  state.busy = true;
  btn.classList.add("right");
  countAloud(win);
}

/* The teaching moment: light each item, name its number. */
function countAloud(done){
  const items = $("tray").querySelectorAll(".item");
  let i = 0;
  (function step(){
    if (i >= items.length){ after(420, done); return; }
    const it = items[i];
    it.classList.add("counting");
    blip(440 + i * 55, .16);
    say(T.words[i + 1], .8);
    after(450, () => it.classList.remove("counting"));
    i++;
    after(620, step);
  })();
}
