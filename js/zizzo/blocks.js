/* Tens-and-ones pictures for numbers too big for dots. A hundred is a flat
   square, a ten is a rod, a one is a cube. */
import { fill } from "../core/i18n.js";

export const split = n => ({ h:Math.floor(n / 100), t:Math.floor(n / 10) % 10, o:n % 10 });

/* Take b from a the way you would with real blocks: open a ten when there
   aren't enough ones, and a hundred when there aren't enough tens. */
export function takeAway(a, b){
  const have = split(a), take = split(b);
  let openedTen = false, openedHundred = false;
  if (have.o < take.o){ have.o += 10; have.t--; openedTen = true; }
  if (have.t < take.t){ have.t += 10; have.h--; openedHundred = true; }
  return { have, take, openedTen, openedHundred };
}

function pieces(cls, n, gone = 0){
  let s = "";
  for (let i = 0; i < n; i++) s += '<i class="' + cls + (i >= n - gone ? " gone" : "") + '"></i>';
  return s;
}
function number(n, gone = { h:0, t:0, o:0 }){
  return '<div class="blocks">'
    + pieces("flat", n.h, gone.h) + pieces("rod", n.t, gone.t)
    + (n.o ? '<span class="cubes">' + pieces("cube", n.o, gone.o) + '</span>' : "")
    + '</div>';
}
const row = html => '<div class="blockrow">' + html + '</div>';
const caption = text => text ? '<p class="blocknote">' + text + '</p>' : "";

export function addBlocks(a, b, T){
  const x = split(a), y = split(b);
  return row(number(x) + '<div class="joiner">+</div>' + number(y))
    + caption(x.o + y.o >= 10 ? fill(T.newTen, { a:x.o, b:y.o }) : "");
}
export function takeBlocks(a, b, T){
  const { have, take, openedTen, openedHundred } = takeAway(a, b);
  return row(number(have, take))
    + caption([openedHundred && T.openHundred, openedTen && T.openTen].filter(Boolean).join(" "));
}
