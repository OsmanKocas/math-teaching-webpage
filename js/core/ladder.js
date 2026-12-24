/* When a child moves between levels. Pure, so tests/ can check it.

   Up:   8 of the last 10 right first time, or the first 5 on a level all
         right, so an older child isn't stuck on easy sums.
   Down: 3 of the last 5 missed. Nothing announces this. */
export const FRESH = { level:1, recent:[] };

export function climb({ level, recent }, ok, top){
  const last = recent.concat(ok ? 1 : 0).slice(-10);
  const right = last.filter(Boolean).length;
  const missed = last.slice(-5).filter(x => !x).length;

  const flying = last.length === 5 && right === 5;
  const steady = last.length === 10 && right >= 8;

  if (level < top && (flying || steady)) return { level:level + 1, recent:[] };
  if (level > 1 && missed >= 3)          return { level:level - 1, recent:[] };
  return { level, recent:last };
}
