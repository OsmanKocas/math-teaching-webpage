/* Question generators. Pure: no page access, so tests/ can check them.

   Every question has: kind, label (what was asked), ansText (the answer). */

import { rand, pick } from "../core/random.js";

/* A fixed size, chosen by hand: tier is 1, 2 or 3. levels.js has the
   steps used when the size grows by itself. op is + − × ÷ or ½. */
export function makeQuestion(op, tier){
  return op === "½" ? makeFraction(["name","compare","add"], fracDenoms(tier))
                    : makeSum(op, tier);
}

/* A finished + − × ÷ question. */
export function sum(op, a, b){
  const ans = op === "+" ? a + b : op === "−" ? a - b : op === "×" ? a * b : a / b;
  return { kind:"sum", a, b, op, ans, label:a + " " + op + " " + b, ansText:String(ans) };
}

/* ---------------- Question generation ---------------- */
function makeSum(op, t){
  var a, b;

  if (op === "+"){
    var cap = t===1 ? 10 : t===2 ? 20 : 100;
    a = rand(1, cap-1);
    b = rand(1, Math.max(1, cap-a));
  }
  else if (op === "−"){
    var cap2 = t===1 ? 10 : t===2 ? 20 : 100;
    a = rand(2, cap2);
    b = rand(1, a);              // never negative
  }
  else if (op === "×"){
    var top = t===1 ? 5 : t===2 ? 10 : 12;
    a = rand(2, top);
    b = rand(2, top);
  }
  else {                          // ÷ always exact
    var d  = rand(2, t===1 ? 5 : t===2 ? 10 : 12);
    var q2 = rand(2, t===1 ? 5 : t===2 ? 10 : 12);
    a = d*q2; b = d;
  }
  return sum(op, a, b);
}

/* ---------------- Fractions ----------------
   Three question shapes, mixed through the round:
     name     — a shaded bar, write the fraction
     compare  — two bars, tap the bigger
     add      — same denominator, find the numerator
   Denominators are kept coprime with the numerator so the
   fraction as drawn is already in lowest terms. That way there
   is exactly one right answer and no argument about 2/4 vs 1/2. */

function gcd(a,b){ while(b){ var t=b; b=a%b; a=t; } return a; }

function fracDenoms(t){
  return t===1 ? [2,3,4] : t===2 ? [2,3,4,5,6] : [2,3,4,5,6,8,10,12];
}

/* kinds: question shapes to choose from. pool: denominators allowed. */
export function makeFraction(kinds, pool){
  var kind = pick(kinds);

  if (kind === "name"){
    var d, n, guard = 0;
    do {
      d = pick(pool);
      n = rand(1, d-1);
      guard++;
    } while (gcd(n,d) !== 1 && guard < 60);
    return { kind:"name", n:n, d:d, label:n + "/" + d, ansText:n + "/" + d };
  }

  if (kind === "compare"){
    var d1 = pick(pool), d2 = pick(pool);
    var n1 = rand(1, d1-1), n2 = rand(1, d2-1);
    var g = 0;
    while (Math.abs(n1/d1 - n2/d2) < 0.09 && g++ < 60){
      d2 = pick(pool); n2 = rand(1, d2-1);
    }
    if (n1/d1 === n2/d2) n2 = Math.max(1, n2 - 1);
    return {
      kind:"compare", n:n1, d:d1, n2:n2, d2:d2,
      bigger: (n1/d1 > n2/d2) ? 0 : 1,
      label: n1+"/"+d1+" vs "+n2+"/"+d2,
      ansText: (n1/d1 > n2/d2 ? n1+"/"+d1 : n2+"/"+d2)
    };
  }

  // add: same denominator, proper result, result already lowest terms
  var dd, a1, a2, gg = 0;
  do {
    dd = pick(pool.filter(function(x){ return x >= 3; }) );
    if (!dd) dd = 4;
    a1 = rand(1, dd-2);
    a2 = rand(1, dd-1-a1);
    gg++;
  } while ((a1+a2 >= dd || gcd(a1+a2, dd) !== 1) && gg < 80);
  if (a1+a2 >= dd){ dd = 5; a1 = 1; a2 = 2; }
  return {
    kind:"add", n:a1, n2:a2, d:dd, ans:a1+a2,
    label: a1+"/"+dd+" + "+a2+"/"+dd,
    ansText: (a1+a2)+"/"+dd
  };
}
