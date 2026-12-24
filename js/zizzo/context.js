/* What every Zizzo file shares: language, sound, timers. */
import { detectLang } from "../core/i18n.js";
import { makeBlip } from "../core/sound.js";
import { makeTimers } from "../core/timers.js";
import { STRINGS } from "./strings.js";

export const ROUND = 10;              // questions per round
export const LANG = detectLang();
export const T = STRINGS[LANG];
export const blip = makeBlip(.18, .15);
export const timers = makeTimers();
export const after = timers.after;
