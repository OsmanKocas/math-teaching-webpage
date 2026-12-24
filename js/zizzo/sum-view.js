/* Shows a + − × ÷ question and collects the typed answer.
   Same methods as fraction-view.js, so round.js treats them alike. */
import { $ } from "../core/dom.js";
import { T, blip } from "./context.js";
import { drawModel } from "./pictures.js";

let q = null, entry = "";

function paint(){
  const slot = $("slot");
  slot.textContent = entry;
  slot.classList.toggle("filled", entry !== "");
}

export const sumView = {
  revealMs: 2000,

  render(question){
    q = question;
    entry = "";
    $("prompt").textContent = "";
    $("pad").style.display = "";
    $("sum").innerHTML =
        '<span>' + q.a + '</span>'
      + '<span class="o">' + q.op + '</span>'
      + '<span>' + q.b + '</span>'
      + '<span class="o">=</span>'
      + '<span class="slot" id="slot"></span>';
    drawModel($("inner"), q, T);
  },

  type(digit){
    if (entry.length >= 3) return;
    if (entry === "0") entry = "";
    entry += digit;
    blip(520 + Number(digit) * 22, .07);
    paint();
  },

  del(){ entry = entry.slice(0, -1); blip(300, .07); paint(); },

  /* true, false, or null when there is nothing to check yet */
  check(){ return entry === "" ? null : Number(entry) === q.ans; },

  mark(cls, on){ $("slot").classList.toggle(cls, on); },

  clear(){ entry = ""; paint(); }
};
