/* Stars, levels, islands, shop items and setup choices, saved on this device only.
   Everything goes through load() and save(), so moving to an online account
   later means changing this file and nothing else. */
import { ITEMS } from "./items.js";
import { FRESH, climb } from "./ladder.js";

const KEY = "monster-maths";
let memory = null;                    // used when the browser blocks storage

const isObject = x => x !== null && typeof x === "object" && !Array.isArray(x);
const count = x => Number.isInteger(x) && x > 0 ? x : 0;

function load(){
  let d = memory;
  if (!d){
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* blocked or damaged */ }
  }
  if (!isObject(d)) d = {};
  return {
    v: 1,
    stars: count(d.stars),            // every star ever earned
    spent: Math.min(count(d.spent), count(d.stars)),
    islands: count(d.islands),        // bosses beaten; the next one is open
    chests: Array.isArray(d.chests) ? d.chests.filter(Number.isInteger) : [],   // opened
    owned: Array.isArray(d.owned) ? d.owned.filter(id => ITEMS[id]) : [],
    looks: isObject(d.looks) ? d.looks : {},
    quests: isObject(d.quests) ? d.quests : {},
    skills: isObject(d.skills) ? d.skills : {},
    choices: isObject(d.choices) ? d.choices : {}
  };
}

function save(d){
  try { localStorage.setItem(KEY, JSON.stringify(d)); memory = null; }
  catch (e) { memory = d; }
}

function skillIn(d, skill){
  const s = d.skills[skill];
  return isObject(s) && count(s.level) && Array.isArray(s.recent) ? s : FRESH;
}

/* Stars left to spend. */
export function stars(){ const d = load(); return d.stars - d.spent; }
export function addStar(){ const d = load(); d.stars++; save(d); }

export function levelOf(skill, top){ return Math.min(skillIn(load(), skill).level, top); }

/* Record one answer. ok means right first time. Returns true on a level up. */
export function record(skill, ok, top){
  const d = load(), now = skillIn(d, skill);
  const before = Math.min(now.level, top);
  d.skills[skill] = climb({ level:before, recent:now.recent }, ok, top);
  save(d);
  return d.skills[skill].level > before;
}

/* Which skills have been played, without the prefix. */
export function playedSkills(prefix){
  return Object.keys(load().skills).filter(k => k.startsWith(prefix)).map(k => k.slice(prefix.length));
}

/* ---- map ---- */
export function islandsBeaten(){ return load().islands; }
/* True, with bonus stars, only the first time. */
export function beatIsland(n, bonus){
  const d = load();
  if (n !== d.islands + 1) return false;
  d.islands = n;
  d.stars += bonus;
  save(d);
  return true;
}

export function chestOpened(k){ return load().chests.includes(k); }
/* Open chest k and keep the prize. */
export function openChest(k, prize){
  const d = load();
  if (d.chests.includes(k)) return;
  d.chests.push(k);
  if (!d.owned.includes(prize)) d.owned.push(prize);
  save(d);
}

/* ---- daily quest: one per monster per day, on this device's calendar ---- */
export function today(date = new Date()){
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");
}
export function questDone(who){ return load().quests[who] === today(); }
export function finishQuest(who, bonus){
  const d = load();
  if (d.quests[who] === today()) return false;
  d.quests[who] = today();
  d.stars += bonus;
  save(d);
  return true;
}

/* ---- shop ---- */
export function owns(id){ return load().owned.includes(id); }
export function buy(id){
  const d = load(), item = ITEMS[id];
  if (!item || item.chest || d.owned.includes(id) || d.stars - d.spent < item.price) return false;
  d.spent += item.price;
  d.owned.push(id);
  save(d);
  return true;
}
export function ownedIn(slot){ return load().owned.filter(id => ITEMS[id].slot === slot); }

/* What a monster has on: { hat, face, color }, only things that are owned. */
export function lookOf(who){
  const d = load(), saved = isObject(d.looks[who]) ? d.looks[who] : {}, look = {};
  ["hat", "face", "color"].forEach(slot => {
    const id = saved[slot];
    if (d.owned.includes(id) && ITEMS[id].slot === slot) look[slot] = id;
  });
  return look;
}
export function wear(who, slot, id){
  const look = lookOf(who), d = load();
  if (id) look[slot] = id; else delete look[slot];
  d.looks[who] = look;
  save(d);
}

/* Remembered setup choices. Falls back unless the saved value is allowed. */
export function choice(name, allowed, fallback){
  const v = load().choices[name];
  return allowed.includes(v) ? v : fallback;
}
export function choose(name, value){ const d = load(); d.choices[name] = value; save(d); }

export function hasProgress(){ const d = load(); return d.stars > 0 || Object.keys(d.skills).length > 0; }
export function reset(){
  memory = null;
  try { localStorage.removeItem(KEY); } catch (e) { /* nothing saved */ }
}
