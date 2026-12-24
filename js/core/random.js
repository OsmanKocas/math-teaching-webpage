/* Whole number from lo to hi, both included. */
export function rand(lo, hi){ return Math.floor(Math.random() * (hi - lo + 1)) + lo; }

export function pick(list){ return list[rand(0, list.length - 1)]; }

/* Shuffles in place. */
export function shuffle(list){
  for (let i = list.length - 1; i > 0; i--){
    const j = rand(0, i);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
