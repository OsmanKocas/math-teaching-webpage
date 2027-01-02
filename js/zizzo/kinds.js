/* The kinds of round. round.js plays them all the same way.

   next()    makes a question, with .skill set
   learns    whether answers move the child's levels
   boss      the island number, when there is a boss to beat
   finish(r) runs once at the end. r is { right, earned }. Returns extra
             results lines and what the two buttons do (null hides one)
   leave     where the back arrow goes; missing means the setup screen */
import { fill, withLang } from "../core/i18n.js";
import { beatIsland, finishQuest, islandsBeaten, playedSkills } from "../core/progress.js";
import { pick, rand } from "../core/random.js";
import { chestAfter } from "../map/chests.js";
import { HEARTS, ISLANDS, QUEST_STARS, WIN_STARS } from "../map/islands.js";
import { LANG, T } from "./context.js";
import { questionAt } from "./levels.js";
import { makeQuestion } from "./questions.js";

const OPS = ["+", "−", "×", "÷", "½"];
const go = (page, extra = "") => () => { location.href = withLang(page, LANG) + extra; };

export function practice(settings, level){
  return {
    get learns(){ return settings.tier === 0; },
    next(){
      const op = settings.op;
      return { skill:op, ...(settings.tier === 0 ? questionAt(op, level(op)) : makeQuestion(op, settings.tier)) };
    }
  };
}

export function island(n, withBoss){
  const { op, from, to } = ISLANDS[n - 1];
  const toMap = go("map.html");
  return {
    learns: false,
    boss: withBoss ? n : 0,
    leave: toMap,
    next(){
      const skill = op === "mix" ? pick(OPS) : op;
      return { skill, ...questionAt(skill, rand(from, to)) };
    },
    finish({ right }){
      const again = { label:T.again }, back = { label:T.toMap, run:toMap };
      if (!withBoss) return { lines:[], first:again, second:back };
      if (right < HEARTS) return { lines:[T.bossClose], first:{ label:T.bossAgain }, second:back };
      const bonus = beatIsland(n, WIN_STARS);
      return {
        won: true,
        lines: [T.bossWon, bonus && fill(T.bonus, { n:WIN_STARS }), bonus && (chestAfter(n) ? T.chestWaits : T.nextIsland)],
        first: bonus ? { label:T.toMap, run:go("map.html", "&won=" + n) } : back, second: null
      };
    }
  };
}

/* Ten questions from the skills this child has met, at their own levels. */
export function quest(level){
  const met = playedSkills("zizzo:").filter(op => OPS.includes(op));
  const skills = met.length > 1 ? met : ["+", "−"];
  const home = go("index.html");
  return {
    learns: true,
    leave: home,
    next(){ const op = pick(skills); return { skill:op, ...questionAt(op, level(op)) }; },
    finish(){
      const bonus = finishQuest("zizzo", QUEST_STARS);
      return { won:true, lines:[T.questDone, bonus && fill(T.bonus, { n:QUEST_STARS })],
               first:{ label:T.toHub, run:home }, second:null };
    }
  };
}

/* What the page address asks for, or null for the setup screen. */
export function kindFromAddress(level){
  const p = new URLSearchParams(location.search);
  if (p.has("quest")) return quest(level);
  const n = Number(p.get("island"));
  if (Number.isInteger(n) && n >= 1 && n <= ISLANDS.length && n <= islandsBeaten() + 1) return island(n, p.has("boss"));
  return null;
}
