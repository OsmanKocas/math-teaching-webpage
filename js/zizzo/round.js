/* Round flow and marking, the same for every skill. */
import { $, show } from "../core/dom.js";
import { fill } from "../core/i18n.js";
import { boss, svg, zizzo } from "../core/monsters.js";
import { addStar, choice, choose, levelOf, lookOf, record } from "../core/progress.js";
import { pick } from "../core/random.js";
import { paintStarCount } from "../core/star-count.js";
import { HEARTS } from "../map/islands.js";
import { ROUND, T, after, blip, timers } from "./context.js";
import { fractionView } from "./fraction-view.js";
import { practice } from "./kinds.js";
import { TOP } from "./levels.js";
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

const PRACTICE = practice(settings, level);
let kind = PRACTICE;
let q, view, step, right, earned, reached, marks, missed, tries, locked;

/* Start a round. With no kind given, play the same kind again. */
export function begin(next = kind){
  kind = next;
  timers.clear();
  step = 0; right = 0; earned = 0; reached = null; marks = []; missed = [];
  q = null;
  $("s-play").classList.toggle("boss", Boolean(kind.boss));
  if (kind.boss) paintBoss("idle");
  show("s-play");
  newTurn();
}
export function beginPractice(){ begin(PRACTICE); }

export function leaveRound(){
  timers.clear();
  if (kind.leave) kind.leave(); else show("s-setup");
}

const beaten = () => kind.boss && right >= HEARTS;

function newTurn(){
  if (step >= ROUND || beaten()){ finish(); return; }
  locked = false;
  tries = 0;
  $("note").textContent = "";
  $("note").classList.remove("bad");
  if (kind.boss) paintBoss("idle");

  q = nextQuestion();
  document.documentElement.style.setProperty("--accent", ACCENT[q.skill]);
  view = q.kind === "sum" ? sumView : fractionView;
  $("inner").classList.remove("hinted");
  view.render(q, grade);
  fitPicture();
  paintPicture();
  drawPips();
}

/* Never the same question twice running. */
function nextQuestion(){
  let next = kind.next();
  for (let i = 0; q && next.label === q.label && i < 20; i++) next = kind.next();
  return next;
}

/* Shrink the picture when the phone is too small to show all of it. */
function fitPicture(){
  const box = $("model"), inner = $("inner");
  const row = inner.querySelector(".blockrow");
  inner.style.setProperty("--fit", Math.min(1,
    (box.clientHeight - 12) / inner.scrollHeight,
    (box.clientWidth - 16) / (row ? row.offsetWidth : inner.scrollWidth)));
}

function paintBoss(mood){ $("boss").innerHTML = svg(boss(kind.boss - 1, mood)); }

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
  if (firstGo){ right++; if (kind.boss) paintBoss("hmm"); }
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
  if (kind.boss) paintBoss("yay");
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
    $("inner").classList.add("hinted");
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
  if (kind.learns && record("zizzo:" + q.skill, firstGo, TOP)){
    reached = { skill:q.skill, level:level(q.skill) };
    $("note").textContent = fill(T.levelUp, { n:reached.level });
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
  if (kind.boss){
    for (let i = 0; i < HEARTS; i++) h += '<svg class="heart' + (i < HEARTS - right ? "" : " lost") + '" viewBox="0 0 24 24"><path d="M12 21C5 15 2 12 2 8a5 5 0 0110-1 5 5 0 0110 1c0 4-3 7-10 13z"/></svg>';
    $("pips").innerHTML = h;
    return;
  }
  for (let i = 0; i < ROUND; i++){
    const c = marks[i] === true ? " hit"
            : marks[i] === false ? " miss"
            : i === step ? " now" : "";
    h += '<div class="pip' + c + '"></div>';
  }
  $("pips").innerHTML = h;
}

function finish(){
  const end = kind.finish ? kind.finish({ right, earned }) : { lines:[], first:{ label:T.again }, second:{ label:T.other } };
  $("score").innerHTML = right + '<small>' + fill(T.outOf, { n:step }) + '</small>';
  $("earned").textContent = fill(T.earned, { n:earned });
  /* only if they are still there: a late slip can bring the level back down */
  const kept = reached && level(reached.skill) >= reached.level;
  $("reached").innerHTML = end.lines.concat(kept && fill(T.reached, { n:reached.level }))
    .filter(Boolean).map(t => '<span>' + t + '</span>').join("");
  $("friend").innerHTML = svg(kind.boss ? boss(kind.boss - 1, end.won ? "yay" : "idle")
                                        : zizzo("yay", lookOf("zizzo")));
  paintButton($("again"), end.first, begin);
  paintButton($("switch"), end.second, leaveRound);
  paintStarCount();
  paintReview();
  if (end.won) [523, 659, 784, 1047].forEach((f, i) => after(i * 140, () => blip(f, .22)));
  show("s-done");
}

/* A results button does what the round asked for, or its usual job. */
function paintButton(button, wanted, usual){
  button.hidden = !wanted;
  if (!wanted) return;
  button.textContent = wanted.label;
  button.onclick = () => (wanted.run || usual)();
}

function paintReview(){
  const facts = new Map(missed.map(m => [m.label, m.ansText]));
  $("review").innerHTML = !facts.size
    ? '<p>' + (kind !== PRACTICE || settings.tier === 0 ? T.cleanAuto : T.clean) + '</p>'
    : '<p>' + T.practise + '</p>' + Array.from(facts, ([label, ans]) =>
        '<div class="fact"><span>' + label + '</span><b>' + ans + '</b></div>').join("");
}
