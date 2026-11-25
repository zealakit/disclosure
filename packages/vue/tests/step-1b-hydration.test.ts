import assert from "node:assert/strict";
import { test } from "node:test";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../dist/index.js";

/**
 * `[NQ11]` Vue hydration: server render, hydrate, zero warnings, identical ids
 * and ARIA.
 */

function collectWarnings() {
  const messages: string[] = [];
  const originalError = console.error;
  const originalWarn = console.warn;
  console.error = (...args: unknown[]) => messages.push(String(args[0]));
  console.warn = (...args: unknown[]) => messages.push(String(args[0]));
  return {
    messages,
    restore() {
      console.error = originalError;
      console.warn = originalWarn;
    },
  };
}

function surface(root: ParentNode): string {
  return [...root.querySelectorAll("*")]
    .map((element, index) => {
      const attrs = [...element.attributes]
        .filter(
          (attribute) =>
            attribute.name === "id" || attribute.name.startsWith("aria-"),
        )
        .map((attribute) => `${attribute.name}=${attribute.value}`)
        .sort()
        .join(",");
      return `${index}:${element.tagName}:${attrs}`;
    })
    .join("|");
}

const make = () =>
  createSSRApp({
    render: () =>
      h(Accordion, { type: "single", defaultValue: "one" }, () => [
        h(AccordionItem, { value: "one" }, () => [
          h(AccordionTrigger, null, () => "First"),
          h(AccordionContent, null, () => "First panel"),
        ]),
      ]),
  });

test("[NQ11] Vue: the accordion hydrates with zero warnings and identical ARIA", async () => {
  const html = await renderToString(make());
  const container = document.createElement("div");
  container.innerHTML = html;
  document.body.append(container);
  const before = surface(container);
  assert.ok(
    before.includes("aria-expanded=true"),
    "the open item rendered server-side",
  );

  const warnings = collectWarnings();
  try {
    make().mount(container);
  } finally {
    warnings.restore();
  }

  const hydrationWarnings = warnings.messages.filter((message) =>
    /hydrat|mismatch/i.test(message),
  );
  assert.deepEqual(hydrationWarnings, [], "no hydration warnings");
  assert.equal(surface(container), before, "ids and aria-* survive hydration");
  container.remove();
});
