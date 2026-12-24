/* Shows a fraction question: name it, compare two, or add two.
   Same methods as sum-view.js. */
import { $ } from "../core/dom.js";
import { T, after, blip } from "./context.js";
import { bar } from "./pictures.js";

let q = null, focus = "n", entry = { n:"", d:"" };

const PROMPT = { name:T.fName, compare:T.fCompare, add:T.fAdd };
const slot = which => $(which === "n" ? "slotN" : "slotD");
const slots = () => [slot("n"), slot("d")].filter(Boolean);

function setFocus(which){
  focus = which;
  ["n", "d"].forEach(w => { if (slot(w)) slot(w).classList.toggle("on", w === which); });
}

function paint(){
  ["n", "d"].forEach(w => {
    if (!slot(w)) return;
    slot(w).textContent = entry[w];
    slot(w).classList.toggle("filled", entry[w] !== "");
  });
}

function fixedFrac(n, d){
  return '<span class="frac fixedfrac"><span>' + n + '</span>'
       + '<span class="fbar"></span><span>' + d + '</span></span>';
}
function answerFrac(bottom){
  return '<span class="frac"><span class="fslot on" id="slotN"></span>'
       + '<span class="fbar"></span>' + bottom + '</span>';
}
function bars(...list){
  return '<div class="bars">'
    + list.map(b => '<div class="barwrap">' + b + '</div>').join("")
    + '</div>';
}

const RENDER = {
  name(){
    $("sum").innerHTML = answerFrac('<span class="fslot" id="slotD"></span>');
    ["n", "d"].forEach(w => slot(w).addEventListener("click", () => setFocus(w)));
    $("inner").innerHTML = bars(bar(q.n, q.d));
  },
  compare(onPick){
    $("sum").innerHTML = "";
    $("inner").innerHTML = bars(bar(q.n, q.d, "pickable"), bar(q.n2, q.d2, "pickable"));
    document.querySelectorAll(".barwrap").forEach((w, i) =>
      w.addEventListener("click", () => onPick(i === q.bigger, w)));
  },
  add(){
    $("sum").innerHTML = fixedFrac(q.n, q.d) + '<span class="o">+</span>'
      + fixedFrac(q.n2, q.d) + '<span class="o">=</span>'
      + answerFrac('<span class="fslot fixed">' + q.d + '</span>');
    $("inner").innerHTML = bars(bar(q.n, q.d), bar(q.n2, q.d));
  }
};

export const fractionView = {
  revealMs: 2200,

  /* onPick(ok, node) is called when a bar is tapped in "compare" */
  render(question, onPick){
    q = question;
    focus = "n";
    entry = { n:"", d:"" };
    $("prompt").textContent = PROMPT[q.kind];
    $("pad").style.display = q.kind === "compare" ? "none" : "";
    RENDER[q.kind](onPick);
  },

  type(digit){
    if (q.kind === "compare" || entry[focus].length >= 2) return;
    entry[focus] += digit;
    blip(520 + Number(digit) * 22, .07);
    /* Hop to the bottom number once the top one is long enough. */
    if (q.kind === "name" && focus === "n" && entry.n.length >= String(q.n).length){
      after(160, () => setFocus("d"));
    }
    paint();
  },

  del(){
    if (q.kind === "compare") return;
    entry[focus] = entry[focus].slice(0, -1);
    blip(300, .07);
    paint();
  },

  check(){
    if (q.kind === "compare" || !entry.n) return null;
    if (q.kind === "add") return Number(entry.n) === q.ans;
    return entry.d ? Number(entry.n) === q.n && Number(entry.d) === q.d : null;
  },

  mark(cls, on){ slots().forEach(s => s.classList.toggle(cls, on)); },

  clear(){ entry = { n:"", d:"" }; paint(); setFocus("n"); }
};
