import { $, reveal } from "../core/dom.js";
import { detectLang, fill, withLang } from "../core/i18n.js";
import { hasProgress, reset } from "../core/progress.js";
import { paintStarCount } from "../core/star-count.js";
import { STRINGS } from "./strings.js";

let lang = detectLang();
const buttons = document.querySelectorAll(".lang button");

function paint(){
  const T = STRINGS[lang];
  document.documentElement.lang = lang;
  $("wordmark").innerHTML = T.title + "<span>" + T.title2 + "</span>";
  $("foot").textContent = T.foot;
  $("erase").textContent = T.erase;
  $("erase").hidden = !hasProgress();
  paintStarCount();

  paintDoor($("doorCount"), "count.html", T.countBlurb, T.countAge);
  paintDoor($("doorMath"),  "math.html",  T.mathBlurb,  T.mathAge);

  buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
}

function paintDoor(door, page, blurb, age){
  door.href = withLang(page, lang);
  door.querySelector(".blurb").textContent = blurb;
  door.querySelector(".age").textContent = age;
}

buttons.forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.l;
  history.replaceState(null, "", "?lang=" + lang);
  paint();
}));

/* Typing a word keeps small fingers from wiping everything. */
$("erase").addEventListener("click", () => {
  const T = STRINGS[lang];
  const typed = prompt(fill(T.eraseAsk, { w:T.eraseWord }));
  if (typed === null || typed.trim().toLocaleUpperCase(lang).replace(/İ/g, "I") !== T.eraseWord) return;
  reset();
  paint();
});

/* Coming back with the back button can show an old copy of the page. */
addEventListener("pageshow", e => { if (e.persisted) paint(); });

paint();
reveal();
