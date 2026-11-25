import assert from "node:assert/strict";
import { test } from "node:test";
import {
  isItemOpen,
  nextMultipleValue,
  nextSingleValue,
  nextTriggerIndex,
} from "../dist/index.js";

/**
 * The shared accordion rules. The same behaviour is pinned per adapter by
 * `[DS-KEY-1…3]` and `[DS-VAL-1]`; these unit tests are the definition.
 */

test("[DS-VAL] single mode: opening another item moves to it", () => {
  assert.equal(nextSingleValue("a", "b", false), "b");
  assert.equal(nextSingleValue(null, "b", false), "b");
});

test("[DS-VAL] single mode: pressing the open item keeps it open unless collapsible", () => {
  assert.equal(nextSingleValue("a", "a", false), "a");
  assert.equal(nextSingleValue("a", "a", true), null);
});

test("[DS-VAL] multiple mode: toggling appends, then removes and keeps the order", () => {
  assert.deepEqual(nextMultipleValue([], "a"), ["a"]);
  assert.deepEqual(nextMultipleValue(["a"], "b"), ["a", "b"]);
  assert.deepEqual(nextMultipleValue(["a", "b"], "a"), ["b"]);
  assert.deepEqual(nextMultipleValue(["b", "a"], "a"), ["b"]);
});

test("[DS-VAL] isItemOpen reads the mode it is given", () => {
  assert.equal(isItemOpen("single", "a", [], "a"), true);
  assert.equal(isItemOpen("single", "a", [], "b"), false);
  assert.equal(isItemOpen("multiple", null, ["a", "b"], "b"), true);
  assert.equal(isItemOpen("multiple", null, ["a"], "b"), false);
});

test("[DS-KEY] arrow keys wrap around the ends", () => {
  assert.equal(nextTriggerIndex("ArrowDown", 2, 3), 0);
  assert.equal(nextTriggerIndex("ArrowUp", 0, 3), 2);
  assert.equal(nextTriggerIndex("ArrowDown", 0, 3), 1);
  assert.equal(nextTriggerIndex("ArrowUp", 2, 3), 1);
});

test("[DS-KEY] Home and End jump to the ends", () => {
  assert.equal(nextTriggerIndex("Home", 2, 3), 0);
  assert.equal(nextTriggerIndex("End", 0, 3), 2);
});

test("[DS-KEY] other keys, an empty list and an out-of-range index move nothing", () => {
  assert.equal(nextTriggerIndex("Enter", 0, 3), null);
  assert.equal(nextTriggerIndex("ArrowDown", 0, 0), null);
  assert.equal(nextTriggerIndex("ArrowDown", -1, 3), null);
  assert.equal(nextTriggerIndex("ArrowDown", 3, 3), null);
});
