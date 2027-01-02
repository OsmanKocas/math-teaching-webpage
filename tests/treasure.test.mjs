import test from "node:test";
import assert from "node:assert/strict";
import { cut } from "../js/zizzo/areas.js";
import { EVERY, PRIZES, SURPRISES, chestAfter } from "../js/map/chests.js";
import { ISLANDS } from "../js/map/islands.js";
import { ITEMS } from "../js/core/items.js";
import * as P from "../js/core/progress.js";

test("cut rectangles always add up", () => {
  for (let a = 1; a <= 12; a++) for (let b = 1; b <= 12; b++){
    const { pieces } = cut(a, b);
    assert.equal(pieces.reduce((s, p) => s + p.rows * p.cols, 0), a * b);
    assert.ok(pieces.every(p => p.rows > 0 && p.cols > 0));
  }
  assert.deepEqual(cut(7, 8).pieces, [{ rows:7, cols:5 }, { rows:7, cols:3 }]);
  assert.equal(cut(8, 10).pieces.length, 1);
});

test("every chest is complete in both languages", () => {
  assert.equal(PRIZES.length * EVERY, ISLANDS.length);
  for (const list of Object.values(SURPRISES)){
    assert.equal(list.length, PRIZES.length);
    assert.ok(list.every(s => s.length === 3 && s.every(Boolean)));
  }
  assert.deepEqual([...PRIZES].sort(), Object.keys(ITEMS).filter(id => ITEMS[id].chest).sort());
  assert.deepEqual([1, 2, 3, 6, 18].map(chestAfter), [0, 0, 1, 2, 6]);
});

test("chest prizes are found, never bought", () => {
  P.reset();
  for (let i = 0; i < 50; i++) P.addStar();
  assert.equal(P.buy("pirate"), false);
  P.openChest(1, "pirate"); P.openChest(1, "pirate");
  assert.ok(P.owns("pirate") && P.chestOpened(1) && !P.chestOpened(2));
  assert.equal(P.ownedIn("hat").length, 1);
  assert.equal(P.stars(), 50);
  P.reset();
});
