import { ITEMS } from "./items.js";

/* A small picture of an item on its own. */
export function thumb(id){
  const { slot, art, box, fill:color } = ITEMS[id];
  if (slot === "snack") return '<svg viewBox="0 0 64 64">' + art + '</svg>';
  if (slot === "hat")   return '<svg viewBox="' + (box || "28 -5 76 45") + '">' + art + '</svg>';
  if (slot === "face")  return '<svg viewBox="' + (box || "20 26 80 60") + '">' + art.grumbo + '</svg>';
  return '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="' + color + '" stroke="#160C24" stroke-width="5"/></svg>';
}
