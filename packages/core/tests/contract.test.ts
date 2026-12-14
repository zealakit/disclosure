import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCollapsibleController,
  getCollapsibleContentProps,
  getCollapsibleTriggerProps,
  toReactProps,
} from "../dist/index.js";

test("toReactProps maps known HTML attribute aliases and preserves other keys", () => {
  assert.deepEqual(
    toReactProps({
      id: "disclosure-1",
      tabindex: 0,
      readonly: true,
      class: "panel",
      for: "input-1",
      "aria-expanded": false,
    }),
    {
      id: "disclosure-1",
      tabIndex: 0,
      readOnly: true,
      className: "panel",
      htmlFor: "input-1",
      "aria-expanded": false,
    },
  );
});

test("toReactProps prefers explicit camelCase key over lowercase alias", () => {
  assert.deepEqual(toReactProps({ tabindex: -1, tabIndex: 0 }), {
    tabIndex: 0,
  });
});

test("toReactProps ignores Object.prototype keys when looking up aliases and filters dangerous prototype keys", () => {
  const input = JSON.parse(
    '{"toString":"custom-to-string","constructor":"filtered","prototype":"filtered","valueOf":"custom-value-of"}',
  ) as Record<string, unknown>;
  const result = toReactProps(input);
  assert.equal(Object.hasOwn(result, "toString"), true);
  assert.equal(result.toString, "custom-to-string");
  assert.equal(Object.hasOwn(result, "constructor"), false);
  assert.equal(Object.hasOwn(result, "prototype"), false);
  assert.equal(Object.hasOwn(result, "valueOf"), true);
  assert.equal(result.valueOf, "custom-value-of");
  assert.deepEqual(Object.keys(result), ["toString", "valueOf"]);
});

test("getCollapsibleTriggerProps and getCollapsibleContentProps align with presence/slot contracts", () => {
  assert.deepEqual(
    getCollapsibleTriggerProps({
      open: true,
      disabled: true,
      controlsId: "panel-1",
    }),
    {
      type: "button",
      "data-slot": "collapsible-trigger",
      "aria-expanded": true,
      "aria-controls": "panel-1",
      disabled: true,
      "data-state": "open",
      "data-disabled": "",
    },
  );

  // Enter frame: open=true, present=false, animated=true -> data-state="closed", no hidden, no inert
  assert.deepEqual(
    getCollapsibleContentProps({
      id: "panel-1",
      open: true,
      present: false,
      animated: true,
    }),
    {
      id: "panel-1",
      "data-slot": "collapsible-content",
      "data-state": "closed",
    },
  );

  // Closed non-animated -> hidden=true, inert=true
  assert.deepEqual(
    getCollapsibleContentProps({
      id: "panel-1",
      open: false,
      present: false,
    }),
    {
      id: "panel-1",
      "data-slot": "collapsible-content",
      "data-state": "closed",
      hidden: true,
      inert: true,
    },
  );
});

test("createCollapsibleController guards disabled, prevents duplicate re-entrant notifications, and cleans up", () => {
  const disabledCtrl = createCollapsibleController({ disabled: true });
  disabledCtrl.toggle();
  assert.equal(disabledCtrl.isOpen(), false);

  const seen: boolean[] = [];
  const ctrl = createCollapsibleController({
    onOpenChange(next) {
      if (next) {
        ctrl.setOpen(false);
      }
    },
  });
  ctrl.subscribe((next) => {
    seen.push(next);
  });
  ctrl.setOpen(true);
  assert.deepEqual(seen, [false]);
  ctrl.destroy();
  ctrl.setOpen(true);
  assert.deepEqual(seen, [false]);
});
