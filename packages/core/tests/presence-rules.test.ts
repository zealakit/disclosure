import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  canFinishExit,
  enterFrameState,
  exitPresenceState,
  forceMountPresenceState,
  initialPresenceState,
  isExitTransitionEnd,
  nextPresenceState,
  resolveAnimated,
} from "../dist/index.js";

/**
 * `[DS-PRES-RULES-n]` the framework-free presence rules every adapter now
 * shares (07-2 Step 2). The adapter suites pin the same behaviour through
 * their public components; these pin the rules themselves.
 */

function transitionEnd(options: {
  target: EventTarget;
  currentTarget?: EventTarget | null;
  propertyName?: string;
}): {
  target: EventTarget;
  currentTarget: EventTarget | null;
  propertyName?: string;
} {
  return {
    target: options.target,
    currentTarget: options.currentTarget ?? options.target,
    ...(options.propertyName === undefined
      ? {}
      : { propertyName: options.propertyName }),
  };
}

describe("[DS-PRES-RULES] presence rules in disclosure-core", () => {
  test("[DS-PRES-RULES-1] initial state mounts an open or force-mounted panel", () => {
    assert.deepEqual(initialPresenceState(false, false), {
      mounted: false,
      present: false,
    });
    assert.deepEqual(initialPresenceState(true, false), {
      mounted: true,
      present: true,
    });
    assert.deepEqual(initialPresenceState(false, true), {
      mounted: true,
      present: false,
    });
  });

  test("[DS-PRES-RULES-2] opening mounts now and asks for a frame only when the panel is not present", () => {
    assert.deepEqual(
      nextPresenceState({ mounted: false, present: false }, true, {
        animated: true,
        forceMount: false,
      }),
      { state: { mounted: true, present: false }, frame: true },
    );
    assert.deepEqual(
      nextPresenceState({ mounted: true, present: true }, true, {
        animated: true,
        forceMount: false,
      }),
      { state: { mounted: true, present: true }, frame: false },
      "an initially-open panel must not replay the enter transition",
    );
    assert.deepEqual(
      nextPresenceState({ mounted: false, present: false }, true, {
        animated: false,
        forceMount: false,
      }),
      { state: { mounted: true, present: true }, frame: false },
    );
    assert.deepEqual(enterFrameState({ mounted: true, present: false }), {
      mounted: true,
      present: true,
    });
  });

  test("[DS-PRES-RULES-3] closing unmounts only without animation or forceMount", () => {
    const animated = { mounted: true, present: true };
    assert.deepEqual(
      nextPresenceState(animated, false, { animated: true, forceMount: false }),
      { state: { mounted: true, present: false }, frame: false },
      "an animated exit stays mounted",
    );
    assert.deepEqual(
      nextPresenceState(animated, false, {
        animated: false,
        forceMount: false,
      }),
      { state: { mounted: false, present: false }, frame: false },
    );
    assert.deepEqual(
      nextPresenceState(animated, false, { animated: false, forceMount: true }),
      { state: { mounted: true, present: false }, frame: false },
      "forceMount keeps it mounted",
    );
    assert.deepEqual(
      nextPresenceState({ mounted: false, present: false }, false, {
        animated: true,
        forceMount: true,
      }).state,
      { mounted: false, present: false },
      "forceMount alone is the adapter's override, not stored state",
    );
  });

  test("[DS-PRES-RULES-4] only the element's own grid-template-rows transition ends the exit", () => {
    const element = document.createElement("div");
    const child = document.createElement("span");
    element.append(child);

    assert.equal(
      isExitTransitionEnd(transitionEnd({ target: element })),
      true,
      "a bare event (no propertyName) counts",
    );
    assert.equal(
      isExitTransitionEnd(
        transitionEnd({ target: element, propertyName: "grid-template-rows" }),
      ),
      true,
    );
    assert.equal(
      isExitTransitionEnd(
        transitionEnd({ target: element, propertyName: "opacity" }),
      ),
      false,
    );
    assert.equal(
      isExitTransitionEnd(
        transitionEnd({
          target: child,
          currentTarget: element,
          propertyName: "grid-template-rows",
        }),
      ),
      false,
      "a child's bubbled transition is not the panel's exit",
    );
  });

  test("[DS-PRES-RULES-5] the exit only unmounts while closed and not force-mounted", () => {
    const state = { mounted: true, present: false };
    assert.deepEqual(
      exitPresenceState(state, { open: false, forceMount: false }),
      {
        mounted: false,
        present: false,
      },
    );
    assert.deepEqual(
      exitPresenceState(state, { open: true, forceMount: false }),
      state,
      "a stale transitionend after re-open is ignored",
    );
    assert.deepEqual(
      exitPresenceState(state, { open: false, forceMount: true }),
      state,
    );
    assert.equal(canFinishExit(false, false), true);
    assert.equal(canFinishExit(true, false), false);
    assert.equal(canFinishExit(false, true), false);
  });

  test("[DS-PRES-RULES-6] forceMount changes mount the panel or unmount a closed static one", () => {
    assert.deepEqual(
      forceMountPresenceState(
        { mounted: false, present: false },
        { open: false, animated: true, forceMount: true },
      ),
      { mounted: true, present: false },
    );
    assert.deepEqual(
      forceMountPresenceState(
        { mounted: true, present: false },
        { open: false, animated: false, forceMount: false },
      ),
      { mounted: false, present: false },
    );
    assert.deepEqual(
      forceMountPresenceState(
        { mounted: true, present: false },
        { open: false, animated: true, forceMount: false },
      ),
      { mounted: true, present: false },
      "an animated exit is not cut short when forceMount is removed",
    );
  });

  test("[DS-PRES-RULES-8] an unchanged state is returned as the same object", () => {
    const open = { mounted: true, present: true };
    const closed = { mounted: false, present: false };
    const options = { animated: true, forceMount: false };
    assert.equal(nextPresenceState(open, true, options).state, open);
    assert.equal(nextPresenceState(closed, false, options).state, closed);
    assert.equal(enterFrameState(open), open);
    assert.equal(
      exitPresenceState(closed, { open: false, forceMount: false }),
      closed,
    );
    assert.equal(
      forceMountPresenceState(open, {
        open: true,
        animated: true,
        forceMount: true,
      }),
      open,
    );
  });

  test("[DS-PRES-RULES-7] reduced motion removes the animation path", () => {
    assert.equal(resolveAnimated(true, false), true);
    assert.equal(resolveAnimated(true, true), false);
    assert.equal(resolveAnimated(false, false), false);
    assert.equal(resolveAnimated(false, true), false);
  });
});
