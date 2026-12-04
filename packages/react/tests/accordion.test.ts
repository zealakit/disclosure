import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState, createElement as h } from "react";
import assert from "node:assert/strict";
import { afterEach, describe, mock, test } from "node:test";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../dist/index.js";
import {
  assertAttr,
  assertFocused,
  assertDisabled,
  assertConnected,
  assertCalledWith,
} from "./support/dom.ts";
afterEach(() => {
  cleanup();
});
function SingleFixture({
  collapsible = false,
  defaultValue,
}: {
  collapsible?: boolean;
  defaultValue?: string | null;
}) {
  return h(
    Accordion,
    {
      type: "single",
      collapsible: collapsible,
      defaultValue: defaultValue,
      animation: false,
    },
    h(
      AccordionItem,
      { value: "general" },
      h(AccordionTrigger, null, "General"),
      h(AccordionContent, null, "General content"),
    ),
    h(
      AccordionItem,
      { value: "advanced" },
      h(AccordionTrigger, null, "Advanced"),
      h(AccordionContent, null, "Advanced content"),
    ),
  );
}
describe("@zealakit/disclosure-react Accordion", () => {
  test("single mode opens one item and keeps it open when collapsible is false", () => {
    render(h(SingleFixture, null));
    fireEvent.click(screen.getByRole("button", { name: "General" }));
    assertConnected(screen.getByText("General content"));
    fireEvent.click(screen.getByRole("button", { name: "General" }));
    assertConnected(screen.getByText("General content"));
    fireEvent.click(screen.getByRole("button", { name: "Advanced" }));
    assert.equal(screen.queryByText("General content"), null);
    assertConnected(screen.getByText("Advanced content"));
  });
  test("single mode collapsible closes the open item", () => {
    render(h(SingleFixture, { collapsible: true }));
    fireEvent.click(screen.getByRole("button", { name: "General" }));
    fireEvent.click(screen.getByRole("button", { name: "General" }));
    assert.equal(screen.queryByText("General content"), null);
  });
  test("multiple mode keeps several items open", () => {
    render(
      h(
        Accordion,
        { type: "multiple", animation: false },
        h(
          AccordionItem,
          { value: "general" },
          h(AccordionTrigger, null, "General"),
          h(AccordionContent, null, "General content"),
        ),
        h(
          AccordionItem,
          { value: "advanced" },
          h(AccordionTrigger, null, "Advanced"),
          h(AccordionContent, null, "Advanced content"),
        ),
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: "General" }));
    fireEvent.click(screen.getByRole("button", { name: "Advanced" }));
    assertConnected(screen.getByText("General content"));
    assertConnected(screen.getByText("Advanced content"));
  });
  test("supports controlled single value", () => {
    const onValueChange = mock.fn();
    function Controlled() {
      const [value, setValue] = useState<string | null>(null);
      return h(
        Accordion,
        {
          type: "single",
          collapsible: true,
          animation: false,
          value: value,
          onValueChange: (next: string | null) => {
            onValueChange(next);
            setValue(next);
          },
        },
        h(
          AccordionItem,
          { value: "general" },
          h(AccordionTrigger, null, "General"),
          h(AccordionContent, null, "General content"),
        ),
      );
    }
    render(h(Controlled, null));
    fireEvent.click(screen.getByRole("button", { name: "General" }));
    assertCalledWith(onValueChange, "general");
    assertConnected(screen.getByText("General content"));
  });
  test("disabled item does not open", () => {
    render(
      h(
        Accordion,
        {
          type: "single",
          collapsible: true,
          animation: false,
        },
        h(
          AccordionItem,
          { value: "locked", disabled: true },
          h(AccordionTrigger, null, "Locked"),
          h(AccordionContent, null, "Hidden"),
        ),
      ),
    );
    const trigger = screen.getByRole("button", { name: "Locked" });
    fireEvent.click(trigger);
    assertDisabled(trigger);
    assert.equal(screen.queryByText("Hidden"), null);
  });
  test("supports keyboard navigation with Home and End", () => {
    render(h(SingleFixture, null));
    const general = screen.getByRole("button", { name: "General" });
    const advanced = screen.getByRole("button", { name: "Advanced" });
    general.focus();
    fireEvent.keyDown(general, { key: "ArrowDown" });
    assertFocused(advanced);
    fireEvent.keyDown(advanced, { key: "Home" });
    assertFocused(general);
    fireEvent.keyDown(general, { key: "End" });
    assertFocused(advanced);
  });
  test("exposes accordion accessibility relationships", () => {
    render(h(SingleFixture, { defaultValue: "general" }));
    const trigger = screen.getByRole("button", { name: "General" });
    assertAttr(trigger, "aria-expanded", "true");
    const panel = document.getElementById(
      trigger.getAttribute("aria-controls") ?? "",
    );
    assert.equal(panel?.tagName, "SECTION");
    assertAttr(panel, "aria-labelledby", trigger.id);
    assert.equal(
      trigger.closest('[data-slot="accordion-heading"]')?.tagName,
      "H3",
    );
  });
  test("supports nested accordions", () => {
    render(
      h(
        Accordion,
        {
          type: "single",
          collapsible: true,
          animation: false,
        },
        h(
          AccordionItem,
          { value: "outer" },
          h(AccordionTrigger, null, "Outer"),
          h(
            AccordionContent,
            null,
            "Outer content",
            h(
              Accordion,
              {
                type: "single",
                collapsible: true,
                animation: false,
              },
              h(
                AccordionItem,
                { value: "inner" },
                h(AccordionTrigger, null, "Inner"),
                h(AccordionContent, null, "Inner content"),
              ),
            ),
          ),
        ),
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: "Outer" }));
    assertConnected(screen.getByText("Outer content"));
    assert.equal(screen.queryByText("Inner content"), null);
    fireEvent.click(screen.getByRole("button", { name: "Inner" }));
    assertConnected(screen.getByText("Inner content"));
  });
});

test("[APG-accordion] headers are native buttons, so Enter and Space activate them", () => {
  render(h(SingleFixture, null));
  for (const name of ["General", "Advanced"]) {
    const header = screen.getByRole("button", { name });
    assert.equal(header.tagName, "BUTTON");
    assert.equal(header.getAttribute("type"), "button");
    assert.equal(
      header.getAttribute("tabindex"),
      null,
      "every header stays in the Tab order (X8)",
    );
  }
});

test("[NQ14] arrow keys in a nested accordion stay within its own headers", () => {
  const item = (value: string, name: string, content?: unknown) =>
    h(
      AccordionItem,
      { value },
      h(AccordionTrigger, null, name),
      h(AccordionContent, null, content as never),
    );
  const inner = h(
    Accordion,
    { type: "single", animation: false },
    item("a", "Inner A", "a"),
    item("b", "Inner B", "b"),
  );
  render(
    h(
      Accordion,
      { type: "single", defaultValue: "one", animation: false },
      item("one", "Outer one", inner),
      item("two", "Outer two", "two"),
    ),
  );
  const header = (name: string) => screen.getByRole("button", { name });

  header("Inner A").focus();
  fireEvent.keyDown(header("Inner A"), { key: "ArrowDown" });
  assertFocused(header("Inner B"));
  fireEvent.keyDown(header("Inner B"), { key: "ArrowDown" });
  assertFocused(header("Inner A"));

  header("Outer one").focus();
  fireEvent.keyDown(header("Outer one"), { key: "ArrowDown" });
  assertFocused(header("Outer two"));
});

/**
 * Characterization for the rules plan 07-1 Step 2 moves into `disclosure-core`.
 * Written against the current React adapter and asserted identically in vanilla,
 * Vue and Svelte.
 */
function ThreeFixture({ type = "single" }: { type?: "single" | "multiple" }) {
  const item = (value: string, name: string, disabled = false) =>
    h(
      AccordionItem,
      { value, disabled },
      h(AccordionTrigger, null, name),
      h(AccordionContent, null, `${name} content`),
    );
  return h(
    Accordion,
    { type, animation: false } as never,
    item("a", "Alpha"),
    item("b", "Beta", true),
    item("c", "Gamma"),
  );
}

describe("[DS-KEY] accordion keyboard rules moved into core", () => {
  test("[DS-KEY-1] arrow keys wrap around the enabled headers", () => {
    render(h(ThreeFixture, null));
    const alpha = screen.getByRole("button", { name: "Alpha" });
    const gamma = screen.getByRole("button", { name: "Gamma" });

    alpha.focus();
    fireEvent.keyDown(alpha, { key: "ArrowUp" });
    assertFocused(gamma);

    fireEvent.keyDown(gamma, { key: "ArrowDown" });
    assertFocused(alpha);
  });

  test("[DS-KEY-2] arrow keys skip a disabled header", () => {
    render(h(ThreeFixture, null));
    const alpha = screen.getByRole("button", { name: "Alpha" });
    const gamma = screen.getByRole("button", { name: "Gamma" });

    alpha.focus();
    fireEvent.keyDown(alpha, { key: "ArrowDown" });
    assertFocused(gamma);
  });

  test("[DS-KEY-3] Home and End reach the first and last enabled header", () => {
    render(h(ThreeFixture, null));
    const alpha = screen.getByRole("button", { name: "Alpha" });
    const gamma = screen.getByRole("button", { name: "Gamma" });

    gamma.focus();
    fireEvent.keyDown(gamma, { key: "Home" });
    assertFocused(alpha);

    fireEvent.keyDown(alpha, { key: "End" });
    assertFocused(gamma);
  });
});

test("[DS-VAL-1] multiple mode appends then removes, keeping the order", () => {
  const changes: (string | string[] | null)[] = [];
  render(
    h(
      Accordion,
      {
        type: "multiple",
        animation: false,
        onValueChange: (next: string[]) => changes.push(next),
      } as never,
      h(
        AccordionItem,
        { value: "a" },
        h(AccordionTrigger, null, "Alpha"),
        h(AccordionContent, null, "Alpha content"),
      ),
      h(
        AccordionItem,
        { value: "b" },
        h(AccordionTrigger, null, "Beta"),
        h(AccordionContent, null, "Beta content"),
      ),
    ),
  );
  fireEvent.click(screen.getByRole("button", { name: "Beta" }));
  fireEvent.click(screen.getByRole("button", { name: "Alpha" }));
  fireEvent.click(screen.getByRole("button", { name: "Beta" }));
  assert.deepEqual(changes, [["b"], ["b", "a"], ["a"]]);
});

test("[TEST-DC-02] dynamic disabled toggle and mid-list insertion preserve DOM keyboard order", () => {
  function DynamicAccordion({
    betaDisabled,
    includeMiddle,
  }: {
    betaDisabled: boolean;
    includeMiddle: boolean;
  }) {
    return h(
      Accordion,
      { type: "single", animation: false } as never,
      h(
        AccordionItem,
        { value: "a" },
        h(AccordionTrigger, null, "Alpha"),
        h(AccordionContent, null, "Alpha content"),
      ),
      includeMiddle
        ? h(
            AccordionItem,
            { value: "m" },
            h(AccordionTrigger, null, "Middle"),
            h(AccordionContent, null, "Middle content"),
          )
        : null,
      h(
        AccordionItem,
        { value: "b", disabled: betaDisabled },
        h(AccordionTrigger, null, "Beta"),
        h(AccordionContent, null, "Beta content"),
      ),
      h(
        AccordionItem,
        { value: "c" },
        h(AccordionTrigger, null, "Gamma"),
        h(AccordionContent, null, "Gamma content"),
      ),
    );
  }

  const view = render(
    h(DynamicAccordion, { betaDisabled: true, includeMiddle: false }),
  );
  view.rerender(
    h(DynamicAccordion, { betaDisabled: false, includeMiddle: true }),
  );

  const alpha = screen.getByRole("button", { name: "Alpha" });
  const middle = screen.getByRole("button", { name: "Middle" });
  const beta = screen.getByRole("button", { name: "Beta" });
  const gamma = screen.getByRole("button", { name: "Gamma" });

  alpha.focus();
  fireEvent.keyDown(alpha, { key: "ArrowDown" });
  assertFocused(middle);
  fireEvent.keyDown(middle, { key: "ArrowDown" });
  assertFocused(beta);
  fireEvent.keyDown(beta, { key: "ArrowDown" });
  assertFocused(gamma);
  fireEvent.keyDown(gamma, { key: "ArrowUp" });
  assertFocused(beta);
});

test("[TEST-DC-03] consumer-supplied id on AccordionTrigger and AccordionContent syncs ARIA", () => {
  render(
    h(
      Accordion,
      { type: "single", defaultValue: "a", animation: false } as never,
      h(
        AccordionItem,
        { value: "a" },
        h(AccordionTrigger, { id: "custom-acc-trigger" }, "Alpha"),
        h(AccordionContent, { id: "custom-acc-content" }, "Alpha content"),
      ),
    ),
  );
  const trigger = screen.getByRole("button", { name: "Alpha" });
  const content = document.getElementById("custom-acc-content");
  assertAttr(trigger, "id", "custom-acc-trigger");
  assertAttr(trigger, "aria-controls", "custom-acc-content");
  assertAttr(content, "aria-labelledby", "custom-acc-trigger");
});
