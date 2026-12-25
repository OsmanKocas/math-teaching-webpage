/* The path. Each island uses a band of levels from js/zizzo/levels.js, so it
   gets harder along the way. "mix" asks from every skill. */
export const ISLANDS = [
  ["+", 1, 2], ["−", 1, 2], ["+", 3, 4], ["−", 3, 4],
  ["×", 1, 3], ["½", 1, 3], ["÷", 1, 3],
  ["+", 5, 7], ["−", 5, 7],
  ["×", 4, 6], ["½", 4, 6], ["÷", 4, 6],
  ["+", 8, 10], ["−", 8, 10],
  ["×", 7, 10], ["½", 7, 10], ["÷", 7, 10],
  ["mix", 8, 10]
].map(([op, from, to]) => ({ op, from, to }));

export const HEARTS = 7;              // right first time, out of 10, to win
export const WIN_STARS = 10;          // the first time an island's boss is beaten
export const QUEST_STARS = 10;        // the first quest of the day
