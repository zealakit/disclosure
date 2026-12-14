import assert from "node:assert/strict";
import { test } from "node:test";
import { toReactProps } from "../dist/contract.js";
import { createCollapsibleController } from "../dist/controllers.js";
import { ensureCollapsibleStyles } from "../dist/styles.js";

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
  host.remove();
});
