/* What every Grumbo file shares: language, voice, sound, timers, state. */
import { detectLang } from "../core/i18n.js";
import { makeBlip } from "../core/sound.js";
import { makeSpeaker } from "../core/speech.js";
import { makeTimers } from "../core/timers.js";
import { STRINGS } from "./strings.js";

export const ROUND = 5;               // stars per round
export const LANG = detectLang();
export const T = STRINGS[LANG];

export const blip = makeBlip(.22, .18);
export const speaker = makeSpeaker(T.voiceTag, T.bcp);
export const say = speaker.say;
export const timers = makeTimers();
export const after = timers.after;

export const state = { max:5, target:0, step:0, busy:false, prompt:"" };
