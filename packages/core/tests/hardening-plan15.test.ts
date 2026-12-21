import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_ANIMATION_DELAY,
  DEFAULT_ANIMATION_DURATION,
  DEFAULT_ANIMATION_EASING,
  getAnimationStyle,
  normalizeAnimationConfig,
} from "../dist/animation.js";
import { toReactProps } from "../dist/contract.js";
import { createCollapsibleController } from "../dist/controllers.js";
import {
  ensureCollapsibleStyles,
  subscribeReducedMotion,
} from "../dist/styles.js";

test("[Plan15-§6] toReactProps resists __proto__ pollution and preserves explicit tabIndex", () => {
  const input = JSON.parse(
    '{"__proto__":{"polluted":true},"toString":"x","tabIndex":0,"tabindex":-1}',
  ) as Record<string, unknown>;
  const out = toReactProps(input) as Record<string, unknown>;
  assert.equal(({} as { polluted?: unknown }).polluted, undefined);
  assert.equal(out["toString"], "x");
  assert.equal(out["tabIndex"], 0);
});

test("[Plan15-§6] createCollapsibleController ignores calls after destroy()", () => {
  const controller = createCollapsibleController({ defaultOpen: false });
  let calls = 0;
  controller.subscribe(() => {
    calls += 1;
  });
  controller.destroy();
  controller.setOpen(true);
  assert.equal(controller.isOpen(), false);
  assert.equal(calls, 0);
});

test("[Plan15-§6] ensureCollapsibleStyles supports ShadowRoot and nonce", () => {
  const host = document.createElement("div");
  document.body.append(host);
  const shadow = host.attachShadow({ mode: "open" });
  ensureCollapsibleStyles({ root: shadow, nonce: "test-nonce-123" });
  const style = shadow.querySelector("#zealakit-collapsible-styles");
  assert.ok(style);
  assert.equal(style.getAttribute("nonce"), "test-nonce-123");
  // Removing the style invalidates the WeakMap cache so re-injection works.
  style.remove();
  ensureCollapsibleStyles({ root: shadow, nonce: "test-nonce-456" });
  const reinjected = shadow.querySelector("#zealakit-collapsible-styles");
  assert.ok(reinjected);
  assert.equal(reinjected.getAttribute("nonce"), "test-nonce-456");
  host.remove();
});

test("[SEC-ANIM-1] normalizeAnimationConfig & getAnimationStyle reject unsafe CSS values and non-finite/negative numbers", () => {
  const normalized = normalizeAnimationConfig({
    duration: -50,
    delay: Number.NaN,
    easing: "linear; background: url(https://evil.test/x)",
  });
  assert.equal(normalized.duration, DEFAULT_ANIMATION_DURATION);
  assert.equal(normalized.delay, DEFAULT_ANIMATION_DELAY);
  assert.equal(normalized.easing, DEFAULT_ANIMATION_EASING);

  const direct = getAnimationStyle({
    enabled: true,
    duration: Number.POSITIVE_INFINITY,
    delay: -10,
    easing: "ease /* comment */ \\75rl(x)",
  });
  assert.equal(
    direct["--collapsible-animation-duration"],
    `${DEFAULT_ANIMATION_DURATION}ms`,
  );
  assert.equal(
    direct["--collapsible-animation-delay"],
    `${DEFAULT_ANIMATION_DELAY}ms`,
  );
  assert.equal(
    direct["--collapsible-animation-easing"],
    DEFAULT_ANIMATION_EASING,
  );

  const valid = normalizeAnimationConfig({
    duration: 0,
    delay: 15,
    easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  });
  assert.equal(valid.duration, 0);
  assert.equal(valid.delay, 15);
  assert.equal(valid.easing, "cubic-bezier(0.2, 0.8, 0.2, 1)");
});

test("[SSR-RM-1] subscribeReducedMotion subscribes and unsubscribes cleanly", () => {
  const original = window.matchMedia;
  let listener: ((event: MediaQueryListEvent) => void) | null = null;
  let removed = false;
  window.matchMedia = ((query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: (
        _type: string,
        fn: (e: MediaQueryListEvent) => void,
      ) => {
        listener = fn;
      },
      removeEventListener: (
        _type: string,
        fn: (e: MediaQueryListEvent) => void,
      ) => {
        if (listener === fn) {
          listener = null;
          removed = true;
        }
      },
      dispatchEvent: () => false,
    }) as unknown as MediaQueryList) as typeof window.matchMedia;
  try {
    const seen: boolean[] = [];
    const unsub = subscribeReducedMotion((reduced) => {
      seen.push(reduced);
    });
    assert.ok(listener !== null);
    (listener as (event: MediaQueryListEvent) => void)({
      matches: true,
    } as MediaQueryListEvent);
    assert.deepEqual(seen, [true]);
    unsub();
    assert.equal(removed, true);
  } finally {
    window.matchMedia = original;
  }
});
