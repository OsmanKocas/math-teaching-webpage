/* The ten steps for each skill, easiest first. Pure, checked by tests/.
   Change a row here to change how hard that step is. */
import { rand, pick } from "../core/random.js";
import { makeFraction, sum } from "./questions.js";

export const TOP = 10;

const units = n => n % 10;

/* two numbers with a total up to cap */
const addTo = cap => () => { const a = rand(1, cap - 1); return sum("+", a, rand(1, cap - a)); };
/* take away from a number up to cap */
const takeFrom = cap => () => { const a = rand(2, cap); return sum("−", a, rand(1, a)); };

/* Draw a and b until the rule fits. Every rule below fits often. */
function find(op, drawA, drawB, rule){
  return () => {
    let a, b;
    do { a = drawA(); b = drawB(); } while (!rule(a, b));
    return sum(op, a, b);
  };
}
const two = () => rand(11, 99), one = () => rand(1, 9), tens = () => rand(1, 9) * 10;

/* a table picked from the list, times 2 up to max, either way round */
const table = (list, max) => () => {
  const t = pick(list), n = rand(2, max);
  return rand(0, 1) ? sum("×", t, n) : sum("×", n, t);
};
const share = (list, max) => () => { const d = pick(list); return sum("÷", d * rand(2, max), d); };

const TABLES = [
  [[2], 6], [[2, 5], 6], [[2, 5, 10], 10], [[2, 3], 10], [[3, 4, 5], 10],
  [[4, 6], 10], [[6, 7], 10], [[7, 8, 9], 10], [[6, 7, 8, 9], 12], [[7, 8, 9, 11, 12], 12]
];

const frac = (kinds, denoms) => () => makeFraction(kinds, denoms);

export const LEVELS = {
  "+": [
    addTo(5), addTo(10), addTo(15), addTo(20),
    find("+", two, one, (a, b) => units(a) + b < 10),                          // 34 + 5
    find("+", two, one, (a, b) => units(a) + b >= 10 && a + b <= 100),         // 38 + 5
    find("+", tens, tens, (a, b) => a + b <= 100),                             // 30 + 40
    find("+", two, two, (a, b) => units(a) + units(b) < 10 && a + b <= 100),   // 34 + 25
    find("+", two, two, (a, b) => units(a) + units(b) >= 10 && a + b <= 100),  // 38 + 25
    find("+", two, two, (a, b) => a + b > 100)                                 // 78 + 64
  ],
  "−": [
    takeFrom(5), takeFrom(10), takeFrom(15), takeFrom(20),
    find("−", two, one, (a, b) => units(a) >= b),                              // 38 − 5
    find("−", two, one, (a, b) => units(a) < b),                               // 34 − 8
    find("−", tens, tens, (a, b) => a > b),                                    // 70 − 30
    find("−", two, two, (a, b) => a > b && units(a) >= units(b)),              // 68 − 25
    find("−", two, two, (a, b) => a > b && units(a) < units(b)),               // 62 − 25
    find("−", () => rand(101, 199), two, () => true)                           // 142 − 65
  ],
  "×": TABLES.map(([list, max]) => table(list, max)),
  "÷": TABLES.map(([list, max]) => share(list, max)),
  "½": [
    frac(["compare"], [2, 3, 4]),
    frac(["name"], [2, 3, 4]),
    frac(["compare", "name"], [2, 3, 4, 5]),
    frac(["add"], [3, 4, 5]),
    frac(["name", "compare", "add"], [2, 3, 4, 5, 6]),
    frac(["name", "compare", "add"], [3, 4, 5, 6, 8]),
    frac(["name", "add"], [5, 6, 7, 8]),
    frac(["name", "compare", "add"], [5, 6, 7, 8, 9, 10]),
    frac(["name", "compare", "add"], [6, 7, 8, 9, 10, 12]),
    frac(["name", "compare", "add"], [7, 8, 9, 10, 11, 12])
  ]
};

export function questionAt(op, level){ return LEVELS[op][level - 1](); }
