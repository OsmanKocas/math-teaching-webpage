import test from "node:test";
import assert from "node:assert/strict";
import { takeAway, split } from "../js/zizzo/blocks.js";
import { ISLANDS } from "../js/map/islands.js";
import { LEVELS } from "../js/zizzo/levels.js";
import { ITEMS } from "../js/core/items.js";
import { STRINGS } from "../js/shop/strings.js";
import * as P from "../js/core/progress.js";     // no localStorage here, so it uses memory

const value = x => x.h * 100 + x.t * 10 + x.o;

test("blocks always show the right numbers", () => {
  for (let a = 0; a <= 199; a++){
    assert.equal(value(split(a)), a);
    for (let b = 0; b <= Math.min(a, 100); b++){
      const { have, take } = takeAway(a, b);
      assert.equal(value(have), a);
      assert.equal(value(take), b);
      for (const k of "hto") assert.ok(have[k] >= take[k], a + " - " + b);
    }
  }
});

test("islands use real levels, and each skill gets harder", () => {
  const last = {};
  for (const { op, from, to } of ISLANDS){
    assert.ok(op === "mix" || LEVELS[op]);
    assert.ok(from >= 1 && to <= 10 && from <= to && from > (last[op] || 0));
    last[op] = to;
  }
});

test("every shop item has a name in both languages", () => {
  for (const T of Object.values(STRINGS))
    assert.deepEqual(Object.keys(T.names).sort(), Object.keys(ITEMS).sort());
});

test("shop, map and quest bookkeeping", () => {
  P.reset();
  assert.equal(P.buy("party"), false, "no stars yet");
  for (let i = 0; i < 12; i++) P.addStar();
  assert.equal(P.buy("party"), true);
  assert.equal(P.stars(), 2);
  assert.equal(P.buy("party"), false, "never twice");
  P.wear("grumbo", "hat", "party");
  P.wear("zizzo", "hat", "crown");
  assert.deepEqual(P.lookOf("grumbo"), { hat:"party" });
  assert.deepEqual(P.lookOf("zizzo"), {}, "can't wear what isn't owned");

  assert.equal(P.beatIsland(2, 10), false, "islands go in order");
  assert.equal(P.beatIsland(1, 10), true);
  assert.equal(P.beatIsland(1, 10), false, "one bonus only");
  assert.equal(P.stars(), 12);

  assert.equal(P.finishQuest("zizzo", 10), true);
  assert.equal(P.finishQuest("zizzo", 10), false);
  assert.equal(P.questDone("grumbo"), false);
  assert.equal(P.stars(), 22);
  P.reset();
});
