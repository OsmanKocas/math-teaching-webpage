/* Round flow: turn, win, gentle nudge, party.
   A mode is a function that sets up one turn, then calls win() or nudge(). */
import { show } from "../core/dom.js";
import { addStar, levelOf, record } from "../core/progress.js";
import { pick } from "../core/random.js";
import { paintStarCount } from "../core/star-count.js";
import { ROUND, T, after, blip, say, speaker, state, timers } from "./context.js";
import { confetti, drawBigStars, drawStars, newSnack, paintStars, setBay, setMonster } from "./scene.js";

/* turn sets up one question; plan says how it gets harder (levels.js). */
let turn = null, plan = null, grew = false;

export function startRound(mode){
  timers.clear();
  ({ turn, plan } = mode);
  grew = false;
  state.step = 0;
  drawStars();
  show("s-play");
  nextTurn();
}
export function replay(){ startRound({ turn, plan }); }

export function leaveRound(){
  timers.clear();
  speaker.stop();
  paintStarCount();
  show("s-modes");
}

function nextTurn(){
  if (state.step >= ROUND){ party(); return; }
  state.busy = false;
  state.slipped = false;
  state.max = state.range
    ? Math.min(state.range, plan.cap)
    : plan.steps[levelOf(plan.skill, plan.steps.length) - 1];
  setBay("");
  setMonster("idle");
  newSnack();
  turn();
}

/* Say the instruction, and remember it for the "say it again" button. */
export function ask(prompt){
  state.prompt = prompt;
  after(420, () => say(prompt));
}

export function win(){
  state.step++;
  addStar();
  if (!state.range && plan.learns && record(plan.skill, !state.slipped, plan.steps.length)) grew = true;
  paintStars();
  setBay("yay");
  setMonster("yay");
  blip(660, .14);
  after(110, () => blip(880, .2));
  say(pick(T.cheers), .9);
  after(1500, nextTurn);
}

/* Wrong answer: no penalty, just try again. */
export function nudge(node){
  state.slipped = true;
  node.classList.add("nope");
  after(430, () => node.classList.remove("nope"));
  setBay("hmm");
  setMonster("hmm");
  blip(220, .2);
  say(pick(T.retry));
  after(750, () => {
    if (state.busy) return;           // already answered: keep the happy face
    setBay("");
    setMonster("idle");
  });
}

function party(){
  show("s-party");
  setMonster("yay", "partyMonster");
  drawBigStars();
  paintStarCount();
  confetti();
  [523, 659, 784, 1047].forEach((f, i) => after(i * 140, () => blip(f, .22)));
  after(700, () => say(grew ? T.finished + " " + T.grew : T.finished, .9));
}
