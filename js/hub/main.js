import { $, reveal } from "../core/dom.js";
import { detectLang, withLang } from "../core/i18n.js";
import { STRINGS } from "./strings.js";

let lang = detectLang();
const buttons = document.querySelectorAll(".lang button");

function paint(){
  const T = STRINGS[lang];
  document.documentElement.lang = lang;
  $("wordmark").innerHTML = T.title + "<span>" + T.title2 + "</span>";
  $("foot").textContent = T.foot;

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

paint();
reveal();
