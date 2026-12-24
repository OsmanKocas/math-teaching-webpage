/* The biggest number at each step, easiest first. Pure, checked by tests/. */
export const COUNT = [3, 4, 5, 6, 8, 10];
export const MORE  = [4, 5, 6, 7, 8, 10];

/* skill: which saved level the game uses.
   learns: whether answers move it. Feed me can't be got wrong, so it follows
   the counting level and never pushes it up.
   cap: the most that fits when a size is picked by hand. */
export const PLAN = {
  count: { skill:"grumbo:count", steps:COUNT, learns:true,  cap:10 },
  feed:  { skill:"grumbo:count", steps:COUNT.map(n => Math.min(n, 8)), learns:false, cap:6 },
  more:  { skill:"grumbo:more",  steps:MORE,  learns:true,  cap:10 }
};
