import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../dist/index.js";
import {
  render,
  cleanup,
  getByRole,
  getByText,
  queryByText,
  click,
  keydown,
  assertFocused,
  assertConnected,
} from "./support/dom.ts";

afterEach(() => {
  cleanup();
});

describe("@zealakit/disclosure-vue Accordion", () => {
  test("single mode opens one item at a time", async () => {
    render({
      components: {
        Accordion,
        AccordionItem,
        AccordionTrigger,
        AccordionContent,
      },
      template: `
        <Accordion type="single" :animation="false">
          <AccordionItem value="general">
            <AccordionTrigger>General</AccordionTrigger>
            <AccordionContent>General content</AccordionContent>
          </AccordionItem>
          <AccordionItem value="advanced">
            <AccordionTrigger>Advanced</AccordionTrigger>
            <AccordionContent>Advanced content</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    });

    await click(getByRole("button", { name: "General" }));
    assertConnected(getByText("General content"));

    await click(getByRole("button", { name: "Advanced" }));
    assert.equal(queryByText("General content"), null);
    assertConnected(getByText("Advanced content"));
  });

  test("single collapsible closes open item", async () => {
    render({
      components: {
        Accordion,
        AccordionItem,
        AccordionTrigger,
        AccordionContent,
      },
      template: `
        <Accordion type="single" collapsible :animation="false">
          <AccordionItem value="general">
            <AccordionTrigger>General</AccordionTrigger>
            <AccordionContent>General content</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    });

    await click(getByRole("button", { name: "General" }));
    await click(getByRole("button", { name: "General" }));
    assert.equal(queryByText("General content"), null);
  });

  test("multiple mode keeps several items open", async () => {
    render({
      components: {
        Accordion,
        AccordionItem,
        AccordionTrigger,
        AccordionContent,
      },
      template: `
        <Accordion type="multiple" :animation="false">
          <AccordionItem value="general">
            <AccordionTrigger>General</AccordionTrigger>
            <AccordionContent>General content</AccordionContent>
          </AccordionItem>
          <AccordionItem value="advanced">
            <AccordionTrigger>Advanced</AccordionTrigger>
            <AccordionContent>Advanced content</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    });

    await click(getByRole("button", { name: "General" }));
    await click(getByRole("button", { name: "Advanced" }));
    assertConnected(getByText("General content"));
    assertConnected(getByText("Advanced content"));
  });

  test("supports keyboard navigation", async () => {
    render({
      components: {
        Accordion,
        AccordionItem,
        AccordionTrigger,
        AccordionContent,
      },
      template: `
        <Accordion type="single" :animation="false">
          <AccordionItem value="general">
            <AccordionTrigger>General</AccordionTrigger>
            <AccordionContent>General content</AccordionContent>
          </AccordionItem>
          <AccordionItem value="advanced">
            <AccordionTrigger>Advanced</AccordionTrigger>
            <AccordionContent>Advanced content</AccordionContent>
          </AccordionItem>
        </Accordion>
      `,
    });

    const general = getByRole("button", { name: "General" });
    const advanced = getByRole("button", { name: "Advanced" });
    general.focus();
    await keydown(general, "ArrowDown");
    assertFocused(advanced);
    await keydown(advanced, "Home");
    assertFocused(general);
  });
});

/**
 * Characterization for the rules plan 07-1 Step 2 moves into `disclosure-core`.
 * Same assertions as the React, vanilla and Svelte suites.
 */
const threeComponents = {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
};

const threeTemplate = `
  <Accordion type="single" :animation="false">
    <AccordionItem value="a">
      <AccordionTrigger>Alpha</AccordionTrigger>
      <AccordionContent>Alpha content</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b" disabled>
      <AccordionTrigger>Beta</AccordionTrigger>
      <AccordionContent>Beta content</AccordionContent>
    </AccordionItem>
    <AccordionItem value="c">
      <AccordionTrigger>Gamma</AccordionTrigger>
      <AccordionContent>Gamma content</AccordionContent>
    </AccordionItem>
  </Accordion>
`;

describe("[DS-KEY] accordion keyboard rules moved into core", () => {
  test("[DS-KEY-1] arrow keys wrap around the enabled headers", () => {
    render({ components: threeComponents, template: threeTemplate });
    const alpha = getByRole("button", { name: "Alpha" });
    const gamma = getByRole("button", { name: "Gamma" });

    alpha.focus();
    keydown(alpha, "ArrowUp");
    assertFocused(gamma);

    keydown(gamma, "ArrowDown");
    assertFocused(alpha);
  });

  test("[DS-KEY-2] arrow keys skip a disabled header", () => {
    render({ components: threeComponents, template: threeTemplate });
    const alpha = getByRole("button", { name: "Alpha" });
    const gamma = getByRole("button", { name: "Gamma" });

    alpha.focus();
    keydown(alpha, "ArrowDown");
    assertFocused(gamma);
  });

  test("[DS-KEY-3] Home and End reach the first and last enabled header", () => {
    render({ components: threeComponents, template: threeTemplate });
    const alpha = getByRole("button", { name: "Alpha" });
    const gamma = getByRole("button", { name: "Gamma" });

    gamma.focus();
    keydown(gamma, "Home");
    assertFocused(alpha);

    keydown(alpha, "End");
    assertFocused(gamma);
  });
});

test("[DS-VAL-1] multiple mode appends then removes, keeping the order", async () => {
  const changes: (string | string[] | null)[] = [];
  render({
    components: threeComponents,
    setup() {
      return { changes };
    },
    template: `
      <Accordion type="multiple" :animation="false" @valueChange="(value) => changes.push(value)">
        <AccordionItem value="a">
          <AccordionTrigger>Alpha</AccordionTrigger>
          <AccordionContent>Alpha content</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Beta</AccordionTrigger>
          <AccordionContent>Beta content</AccordionContent>
        </AccordionItem>
      </Accordion>
    `,
  });

  await click(getByRole("button", { name: "Beta" }));
  await click(getByRole("button", { name: "Alpha" }));
  await click(getByRole("button", { name: "Beta" }));
  assert.deepEqual(changes, [["b"], ["b", "a"], ["a"]]);
});
