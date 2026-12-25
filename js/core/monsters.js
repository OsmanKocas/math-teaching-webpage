/* The monsters, as inline SVG drawn on a 120x120 grid.
   mood: "idle", "yay" or "hmm". look: what they wear, from progress.js. */
import { ITEMS } from "./items.js";

const INK = 'stroke="#160C24"';
const SHADOW = '<ellipse cx="60" cy="113" rx="33" ry="5.5" fill="rgba(0,0,0,.28)"/>';

const wearing = (look, slot) => look && look[slot] ? ITEMS[look[slot]] : null;
const bodyColor = (look, own) => { const c = wearing(look, "color"); return c ? c.fill : own; };
const hat = look => { const h = wearing(look, "hat"); return h ? h.art : ""; };
const face = (look, who) => { const f = wearing(look, "face"); return f ? f.art[who] : ""; };

export function grumbo(mood, look){
  const mouth = mood === "yay" ? "M40 78q20 22 40 0"
              : mood === "hmm" ? "M46 88q14 -11 28 0"
              : "M46 82q14 12 28 0";
  const r = mood === "yay" ? 6.5 : mood === "hmm" ? 4 : 5.5;
  return SHADOW
    + '<path d="M24 62c0-22 16-38 36-38s36 16 36 38v18c0 12-16 20-36 20s-36-8-36-20z" fill="' + bodyColor(look, "#FF5CA8") + '" ' + INK + ' stroke-width="5" stroke-linejoin="round"/>'
    + '<path d="M34 28l6 16M86 28l-6 16" ' + INK + ' stroke-width="5" stroke-linecap="round"/>'
    + '<circle cx="34" cy="25" r="6.5" fill="#C6F135" ' + INK + ' stroke-width="4"/>'
    + '<circle cx="86" cy="25" r="6.5" fill="#C6F135" ' + INK + ' stroke-width="4"/>'
    + '<circle cx="47" cy="58" r="12.5" fill="#FFF4E0" ' + INK + ' stroke-width="4"/>'
    + '<circle cx="75" cy="58" r="12.5" fill="#FFF4E0" ' + INK + ' stroke-width="4"/>'
    + '<circle cx="47" cy="60" r="' + r + '" fill="#160C24"/>'
    + '<circle cx="75" cy="60" r="' + r + '" fill="#160C24"/>'
    + '<path d="' + mouth + '" fill="none" ' + INK + ' stroke-width="5" stroke-linecap="round"/>'
    + face(look, "grumbo") + hat(look);
}

export function zizzo(mood, look){
  const top = hat(look);
  const mouth = mood === "yay"
    ? '<path d="M42 82q18 18 36 0z" fill="#160C24" ' + INK + ' stroke-width="5" stroke-linejoin="round"/>'
    : '<path d="M42 86h36" ' + INK + ' stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M50 86v7M60 86v7M70 86v7" ' + INK + ' stroke-width="4.5" stroke-linecap="round"/>';
  /* a hat goes where the antenna is */
  const antenna = top ? "" : '<path d="M60 24V8" ' + INK + ' stroke-width="5" stroke-linecap="round"/>'
    + '<circle cx="60" cy="8" r="7" fill="#FF9F1C" ' + INK + ' stroke-width="4"/>';
  return SHADOW
    + '<path d="M22 58c0-20 17-34 38-34s38 14 38 34v22c0 11-17 18-38 18s-38-7-38-18z" fill="' + bodyColor(look, "#4CC9F0") + '" ' + INK + ' stroke-width="5" stroke-linejoin="round"/>'
    + antenna
    + '<circle cx="60" cy="54" r="19" fill="#FFF4E0" ' + INK + ' stroke-width="5"/>'
    + '<circle cx="60" cy="56" r="' + (mood === "yay" ? 10 : 8) + '" fill="#160C24"/>'
    + mouth + face(look, "zizzo") + top;
}

/* A different boss for every island: colour, shape, eyes and horns vary. */
const COLORS = ["#FF9F1C","#B892FF","#7BE0AD","#FF7A6B","#FFD84D","#8FB8FF"];
const BODIES = [
  "M20 98V60c0-22 18-36 40-36s40 14 40 36v38l-13-9-13 9-14-9-14 9-13-9z",
  "M26 30h68c6 0 9 4 9 9v50c0 6-4 9-9 9H26c-5 0-9-3-9-9V39c0-5 3-9 9-9z",
  "M60 22c12 0 16 16 26 28s16 20 12 34-20 16-38 16-34-2-38-16 2-22 12-34 14-28 26-28z"
];
const EYES = [[[60, 56, 16]], [[45, 56, 11], [75, 56, 11]], [[40, 58, 9], [60, 48, 9], [80, 58, 9]]];

export function boss(i, mood){
  const horns = i % 2
    ? '<path d="M36 34L26 10l20 14M84 34l10-24-20 14" fill="#FFF4E0" ' + INK + ' stroke-width="5" stroke-linejoin="round"/>'
    : '<path d="M44 28l4-18 12 12L72 10l4 18" fill="#FFF4E0" ' + INK + ' stroke-width="5" stroke-linejoin="round"/>';
  const eyes = EYES[Math.floor(i / 2) % 3].map(([x, y, r]) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFF4E0" ' + INK + ' stroke-width="4"/>'
    + '<circle cx="' + x + '" cy="' + (y + 2) + '" r="' + r * (mood === "hmm" ? .3 : .45) + '" fill="#160C24"/>').join("");
  const mouth = mood === "yay" ? "M42 78q18 18 36 0" : mood === "hmm" ? "M46 86q14 -12 28 0" : "M42 82l9-6 9 6 9-6 9 6";
  return SHADOW + horns
    + '<path d="' + BODIES[i % 3] + '" fill="' + COLORS[i % 6] + '" ' + INK + ' stroke-width="5" stroke-linejoin="round"/>'
    + eyes
    + '<path d="' + mouth + '" fill="none" ' + INK + ' stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
}

export const svg = art => '<svg viewBox="0 0 120 120" aria-hidden="true">' + art + '</svg>';
