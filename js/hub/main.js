import { $, reveal } from "../core/dom.js";
import { detectLang, fill, withLang } from "../core/i18n.js";
import { grumbo, svg, zizzo } from "../core/monsters.js";
import { hasProgress, lookOf, questDone, reset } from "../core/progress.js";
import { paintStarCount } from "../core/star-count.js";
import { STRINGS } from "./strings.js";

let lang = detectLang();
const buttons = document.querySelectorAll(".lang button");

function paint(){
  const T = STRINGS[lang];
  document.documentElement.lang = lang;
  $("wordmark").innerHTML = T.title + "<span>" + T.title2 + "</span>";
  $("faceGrumbo").innerHTML = svg(grumbo("idle", lookOf("grumbo")));
  $("faceZizzo").innerHTML  = svg(zizzo("idle", lookOf("zizzo")));

  const done = { grumbo:questDone("grumbo"), zizzo:questDone("zizzo") };
  $("questTitle").textContent = T.quest;
  $("questHint").textContent = done.grumbo && done.zizzo ? T.questTomorrow : T.questHint;
  paintQuest($("questGrumbo"), "Grumbo", "count.html", grumbo, done.grumbo);
  paintQuest($("questZizzo"),  "Zizzo",  "math.html",  zizzo,  done.zizzo);

  paintPlace($("toMap"),  "map.html",  T.map);
  paintPlace($("toShop"), "shop.html", T.shop);
  $("erase").textContent = T.erase;
  $("erase").hidden = !hasProgress();
  paintStarCount();

  paintDoor($("doorCount"), "count.html", T.countBlurb, T.countAge);
  paintDoor($("doorMath"),  "math.html",  T.mathBlurb,  T.mathAge);

  buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
}

/* Today's quest with one monster. A finished one shows a tick and rests. */
function paintQuest(link, name, page, draw, done){
  link.innerHTML = svg(draw(done ? "yay" : "idle", lookOf(name.toLowerCase())));
  link.classList.toggle("done", done);
  link.setAttribute("aria-label", T_(done ? "questIsDone" : "quest") + ": " + name);
  if (done) link.removeAttribute("href");
  else link.href = withLang(page, lang) + "&quest=1";
}
const T_ = key => STRINGS[lang][key];

function paintPlace(link, page, label){
  link.href = withLang(page, lang);
  link.querySelector("span").textContent = label;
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
