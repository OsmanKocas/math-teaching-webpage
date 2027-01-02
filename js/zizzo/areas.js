/* Big times questions, drawn as a rectangle cut into facts that are easier to
   know: 7 x 8 is 7 x 5 and 7 x 3. */

/* Returns one or two pieces, { rows, cols }, and which way the cut goes. */
export function cut(a, b){
  const whole = { across:true, pieces:[{ rows:a, cols:b }] };
  if (a === 10 || b === 10) return whole;            // already an easy one
  const at = n => n > 10 ? 10 : 5;
  if (b > 5) return { across:true,  pieces:[{ rows:a, cols:at(b) }, { rows:a, cols:b - at(b) }] };
  if (a > 5) return { across:false, pieces:[{ rows:at(a), cols:b }, { rows:a - at(a), cols:b }] };
  return whole;
}

const name = p => p.rows + " × " + p.cols;

/* The products in .later only appear after a wrong try. Their space is kept,
   so nothing jumps. */
export function timesArea(a, b){
  const { across, pieces } = cut(a, b), two = pieces.length === 2;
  const block = (p, i) =>
    '<div class="piece p' + i + '">'
    + (two ? '<b>' + name(p) + '<span class="later"> = ' + p.rows * p.cols + '</span></b>' : "")
    + '<div class="area" style="--r:' + p.rows + ';--c:' + p.cols + '"></div></div>';
  return '<div class="blockrow ' + (across ? "" : "stacked") + '">' + pieces.map(block).join("") + '</div>'
    + (two ? '<p class="blocknote">' + name({ rows:a, cols:b }) + ' = ' + pieces.map(name).join(" + ") + '</p>' : "");
}
