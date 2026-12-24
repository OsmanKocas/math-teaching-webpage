/* Stars, levels and setup choices, saved on this device only.
   Everything goes through load() and save(), so moving to an online account
   later means changing this file and nothing else. */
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
    stars: count(d.stars),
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

export function stars(){ return load().stars; }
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
