import test from "node:test";
import assert from "node:assert/strict";
import { FRESH, climb } from "../js/core/ladder.js";
import { LEVELS, TOP, questionAt } from "../js/zizzo/levels.js";
import { PLAN } from "../js/grumbo/levels.js";

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const play = (start, answers, top = 10) => [...answers].reduce((s, c) => climb(s, c === "1", top), start);

test("ladder", () => {
  assert.equal(play(FRESH, "1111").level, 1);
  assert.equal(play(FRESH, "11111").level, 2, "five straight");
  assert.equal(play(FRESH, "1101110111").level, 2, "8 of 10");
  assert.equal(play(FRESH, "1101110110").level, 1, "7 of 10");
  assert.equal(play(FRESH, "11011101101").level, 1, "still 7 of the last 10");
  assert.equal(play({ level:4, recent:[] }, "000").level, 3, "three misses");
  assert.equal(play({ level:4, recent:[] }, "00110").level, 3, "3 of last 5");
  assert.equal(play({ level:4, recent:[] }, "0011").level, 4);
  assert.equal(play(FRESH, "0000000").level, 1, "never below 1");
  assert.equal(play({ level:10, recent:[] }, "1".repeat(30)).level, 10, "never above the top");
  assert.ok(play(FRESH, "01".repeat(40)).recent.length <= 10);
});

for (const op of Object.keys(LEVELS)) test("every level of " + op, () => {
  assert.equal(LEVELS[op].length, TOP);
  for (let level = 1; level <= TOP; level++){
    const seen = new Set();
    for (let i = 0; i < 4000; i++){
      const q = questionAt(op, level);
      seen.add(q.label);
      if (q.kind === "sum"){
        assert.ok(Number.isInteger(q.ans) && q.ans >= 0 && q.ans <= 999, q.label);
        assert.equal(q.ans, { "+":q.a + q.b, "−":q.a - q.b, "×":q.a * q.b, "÷":q.a / q.b }[op]);
      } else if (q.kind === "compare"){
        assert.ok(Math.abs(q.n / q.d - q.n2 / q.d2) > .08, q.label);
        assert.equal(q.bigger, q.n / q.d > q.n2 / q.d2 ? 0 : 1);
      } else {
        const top = q.kind === "add" ? q.ans : q.n;
        assert.ok(top > 0 && top < q.d && gcd(top, q.d) === 1, q.label);
      }
    }
    assert.ok(seen.size >= 5, op + level + " has only " + seen.size + " questions");
  }
});

test("Grumbo's steps only grow, and stay within ten", () => {
  for (const { steps } of Object.values(PLAN)){
    steps.forEach((n, i) => assert.ok(n >= 3 && n <= 10 && (i === 0 || n >= steps[i - 1])));
  }
});
