/* What every Grumbo file shares: language, voice, sound, timers, state. */
import { detectLang } from "../core/i18n.js";
import { choice } from "../core/progress.js";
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

/* range: 0 grows by itself; 5 and 10 are fixed sizes picked by hand.
   max: the biggest number this turn. slipped: a wrong tap this turn. */
export const state = {
  range: choice("grumbo.range", [0, 5, 10], 0),
  max:5, target:0, step:0, busy:false, slipped:false, prompt:""
};
