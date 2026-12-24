/* Round flow and marking, the same for every skill. */
import { $, show } from "../core/dom.js";
import { fill } from "../core/i18n.js";
import { addStar, choice, choose, levelOf, record } from "../core/progress.js";
import { pick } from "../core/random.js";
import { paintStarCount } from "../core/star-count.js";
import { ROUND, T, after, blip, timers } from "./context.js";
import { fractionView } from "./fraction-view.js";
import { TOP, questionAt } from "./levels.js";
import { makeQuestion } from "./questions.js";
import { sumView } from "./sum-view.js";

const ACCENT = { "+":"var(--lime)", "−":"var(--pink)", "×":"var(--sky)",
                 "÷":"var(--tangerine)", "½":"#B892FF" };

/* What was picked on the setup screen. tier 0 is Auto: the level moves by
   itself. 1, 2 and 3 are fixed sizes and leave the level alone. */
export const settings = {
  op: "+",
  tier: choice("zizzo.tier", [0, 1, 2, 3], 0),
  aid: choice("zizzo.aid", [true, false], true)
};
export function setTier(tier){ settings.tier = tier; choose("zizzo.tier", tier); }
export function setAid(aid){ settings.aid = aid; choose("zizzo.aid", aid); }

export function level(op){ return levelOf("zizzo:" + op, TOP); }

let q, view, step, right, earned, reached, marks, missed, tries, locked;

export function begin(){
  timers.clear();
  step = 0; right = 0; earned = 0; reached = 0; marks = []; missed = [];
  q = null;
  document.documentElement.style.setProperty("--accent", ACCENT[settings.op]);
  show("s-play");
  newTurn();
}

export function leaveRound(){
  timers.clear();
  show("s-setup");
}

function newTurn(){
  if (step >= ROUND){ finish(); return; }
  locked = false;
  tries = 0;
  $("note").textContent = "";
  $("note").classList.remove("bad");

  q = nextQuestion();
  view = q.kind === "sum" ? sumView : fractionView;
  view.render(q, grade);
  paintPicture();
  drawPips();
}

/* Never the same question twice running. */
function nextQuestion(){
  const make = () => settings.tier === 0
    ? questionAt(settings.op, level(settings.op))
    : makeQuestion(settings.op, settings.tier);
  let next = make();
  for (let i = 0; q && next.label === q.label && i < 20; i++) next = make();
  return next;
}

/* In "name" and "compare" the bars are the question, so never hide them. */
function pictureIsQuestion(){ return q.kind === "name" || q.kind === "compare"; }
function paintPicture(){
  $("model").classList.toggle("hidden", !settings.aid && !pictureIsQuestion());
}

export function togglePicture(){
  if (pictureIsQuestion()){ blip(300, .1); return; }
  settings.aid = !settings.aid;
  paintPicture();
  blip(settings.aid ? 620 : 380, .1);
}

/* k is a digit, "del" or "go" */
export function typeKey(k){
  if (locked) return;
  if (k === "del") view.del();
  else if (k !== "go") view.type(k);
  else {
    const ok = view.check();
    if (ok !== null) grade(ok);
  }
}

/* node is the tapped bar, for questions answered by tapping */
function grade(ok, node){
  if (locked) return;
  if (ok) correct(node); else wrong(node);
}

function correct(node){
  const firstGo = tries === 0;
  view.mark("good", true);
  if (node) node.classList.add("win");
  blip(680, .13);
  after(100, () => blip(900, .18));
  if (firstGo) right++;
  earned++;                           // a star for getting there, however long it took
  addStar();
  $("note").textContent = firstGo ? pick(T.good) : T.late;
  endTurn(firstGo, 1050);
}

function wrong(node){
  tries++;
  view.mark("bad", true);
  if (node) node.classList.add("nope");
  blip(200, .2);
  after(430, () => {
    view.mark("bad", false);
    if (node) node.classList.remove("nope");
    view.clear();
  });

  const note = $("note");
  note.classList.add("bad");
  if (tries === 1){
    note.textContent = T.miss1;
    settings.aid = true;              // help arrives when it's needed
    paintPicture();
  } else if (tries === 2){
    note.textContent = T.miss2;
  } else {
    note.textContent = fill(T.miss3, { n:q.ansText });
    endTurn(false, view.revealMs);
  }
}

function endTurn(firstGo, wait){
  locked = true;
  if (settings.tier === 0 && record("zizzo:" + settings.op, firstGo, TOP)){
    reached = level(settings.op);
    $("note").textContent = fill(T.levelUp, { n:reached });
    [784, 988, 1175].forEach((f, i) => after(250 + i * 120, () => blip(f, .2)));
    wait = 2000;
  }
  marks[step] = firstGo;
  if (!firstGo) missed.push(q);
  step++;
  drawPips();
  after(wait, newTurn);
}

function drawPips(){
  let h = "";
  for (let i = 0; i < ROUND; i++){
    const c = marks[i] === true ? " hit"
            : marks[i] === false ? " miss"
            : i === step ? " now" : "";
    h += '<div class="pip' + c + '"></div>';
  }
  $("pips").innerHTML = h;
}

function finish(){
  $("score").innerHTML = right + '<small>' + fill(T.outOf, { n:ROUND }) + '</small>';
  $("earned").textContent = fill(T.earned, { n:earned });
  /* only if they are still there: a late slip can bring the level back down */
  $("reached").textContent = reached && level(settings.op) >= reached ? fill(T.reached, { n:reached }) : "";
  paintStarCount();
  const facts = new Map(missed.map(m => [m.label, m.ansText]));
  $("review").innerHTML = !facts.size
    ? '<p>' + (settings.tier === 0 ? T.cleanAuto : T.clean) + '</p>'
    : '<p>' + T.practise + '</p>' + Array.from(facts, ([label, ans]) =>
        '<div class="fact"><span>' + label + '</span><b>' + ans + '</b></div>').join("");
  show("s-done");
}
