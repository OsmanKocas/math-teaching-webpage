/* Run with: node --test tests/*.mjs   (no install needed) */
import test from "node:test";
import assert from "node:assert/strict";
import { makeQuestion } from "../js/zizzo/questions.js";

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const many = (op, tier, check) => { for (let i = 0; i < 5000; i++) check(makeQuestion(op, tier)); };

for (const tier of [1, 2, 3]){
  const cap = [10, 20, 100][tier - 1], top = [5, 10, 12][tier - 1];

  test("adding, size " + tier, () => many("+", tier, q => {
    assert.equal(q.ans, q.a + q.b);
    assert.ok(q.ans <= cap);
  }));
  test("taking away, size " + tier, () => many("−", tier, q => {
    assert.equal(q.ans, q.a - q.b);
    assert.ok(q.ans >= 0 && q.a <= cap);
  }));
  test("times, size " + tier, () => many("×", tier, q => {
    assert.equal(q.ans, q.a * q.b);
    assert.ok(q.a <= top && q.b <= top);
  }));
  test("sharing is exact, size " + tier, () => many("÷", tier, q => {
    assert.equal(q.ans * q.b, q.a);
  }));
  test("fractions have one clear answer, size " + tier, () => many("½", tier, q => {
    if (q.kind === "compare"){
      const a = q.n / q.d, b = q.n2 / q.d2;
      assert.notEqual(a, b);
      assert.equal(q.bigger, a > b ? 0 : 1);
    } else {
      const top = q.kind === "add" ? q.ans : q.n;
      assert.ok(top > 0 && top < q.d);
      assert.equal(gcd(top, q.d), 1, q.label);
    }
  }));
}
