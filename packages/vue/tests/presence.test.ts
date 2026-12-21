import assert from "node:assert/strict";
import { afterEach, describe, mock, test } from "node:test";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../dist/index.js";
import {
  render,
  cleanup,
  getByRole,
  getByText,
  queryByText,
  waitFor,
  click,
  fireTransitionEnd,
  assertAttr,
  assertNoAttr,
  assertConnected,
} from "./support/dom.ts";

/**
 * `[DS-PRES-n]` presence characterization (07-2 Step 1) against the current
 * Vue adapter, before it is replaced.
 */

afterEach(() => {
  cleanup();
  mock.restoreAll();
});

const components = { Collapsible, CollapsibleTrigger, CollapsibleContent };

function mountOpen(props = "", contentProps = "") {
  render({
    components,
    template: `
      <Collapsible default-open ${props}>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent ${contentProps}>Panel</CollapsibleContent>
      </Collapsible>
    `,
  });
}

function content(): Element | null {
  return document.querySelector('[data-slot="collapsible-content"]');
}

function reduceMotion() {
  mock.method(
    window,
    "matchMedia",
    (query: string) =>
      ({
        matches: query === "(prefers-reduced-motion: reduce)",
        media: query,
        onchange: null,
        addListener: mock.fn(),
        removeListener: mock.fn(),
        addEventListener: mock.fn(),
        removeEventListener: mock.fn(),
        dispatchEvent: mock.fn(),
      }) as unknown as MediaQueryList,
  );
}

describe("[DS-PRES] presence in the Vue adapter", () => {
  test("[DS-PRES-1] mount: closed content is not mounted, defaultOpen content is present", () => {
    render({
      components,
      template: `
        <Collapsible :animation="false">
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent>Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    assert.ok(content() === null, "expected no content element");
    assert.ok(queryByText("Panel") === null, "expected the panel to be gone");
    cleanup();

    render({
      components,
      template: `
        <Collapsible default-open :animation="false">
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent>Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "open");
    assertNoAttr(element, "hidden");
    assertNoAttr(element, "data-animated");
    assertAttr(
      getByRole("button", { name: "Toggle" }),
      "aria-expanded",
      "true",
    );
  });

  test("[DS-PRES-2] enter: an animated open mounts the content before it is present", async () => {
    render({
      components,
      template: `
        <Collapsible>
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent>Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    await click(getByRole("button", { name: "Toggle" }));

    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "closed");
    assertAttr(element, "data-animated");
    assertNoAttr(element, "hidden");

    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });
    assertConnected(getByText("Panel"));
  });

  test("[DS-PRES-3] exit: content stays mounted until a grid-template-rows transitionend", async () => {
    mountOpen();
    const element = content();
    assert.ok(element);
    assertAttr(element, "data-state", "open");

    await click(getByRole("button", { name: "Toggle" }));
    assertConnected(element);
    assertAttr(element, "data-state", "closed");
    assertNoAttr(element, "hidden");

    await fireTransitionEnd(element, "opacity");
    assertConnected(queryByText("Panel"));

    await fireTransitionEnd(element, "grid-template-rows");
    assert.ok(queryByText("Panel") === null, "expected the panel to be gone");
  });

  test("[DS-PRES-4] rapid toggle during exit: content is reused and a stale transitionend is ignored", async () => {
    mountOpen();
    const element = content();
    assert.ok(element);
    const trigger = getByRole("button", { name: "Toggle" });

    await click(trigger);
    assertAttr(element, "data-state", "closed");
    await click(trigger);
    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });

    await fireTransitionEnd(element, "grid-template-rows");
    assertConnected(queryByText("Panel"));
    assertAttr(content(), "data-state", "open");
  });

  test("[DS-PRES-5] reduced motion: unmounts immediately and never marks the content animated", async () => {
    reduceMotion();
    render({
      components,
      template: `
        <Collapsible :animation="{ duration: 500, delay: 200 }">
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent>Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    const trigger = getByRole("button", { name: "Toggle" });

    await click(trigger);
    assertConnected(getByText("Panel"));
    assertAttr(content(), "data-state", "open");
    assertNoAttr(content(), "data-animated");

    await click(trigger);
    assert.ok(queryByText("Panel") === null, "closed synchronously");
  });

  test("[DS-PRES-6] forceMount: content stays mounted while closed and is shown again on open", async () => {
    render({
      components,
      template: `
        <Collapsible :animation="false">
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent force-mount>Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "closed");
    assertAttr(element, "hidden");

    await click(getByRole("button", { name: "Toggle" }));
    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });
    assertNoAttr(content(), "hidden");

    await click(getByRole("button", { name: "Toggle" }));
    await waitFor(() => {
      assertAttr(content(), "data-state", "closed");
    });
    assertConnected(content());
    assertAttr(content(), "hidden");
  });

  test("[DS-PRES-7] unmount during exit: teardown leaves no content and no late transition handling", async () => {
    const documentListeners: string[] = [];
    const originalAddEventListener = document.addEventListener.bind(document);
    mock.method(
      document,
      "addEventListener",
      (
        type: string,
        listener: EventListener,
        options?: boolean | AddEventListenerOptions,
      ) => {
        if (type === "transitionend" || type === "animationend") {
          documentListeners.push(type);
        }
        return originalAddEventListener(type, listener, options);
      },
    );

    const view = render({
      components,
      template: `
        <Collapsible default-open>
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent>Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    const element = content();
    assert.ok(element);
    await click(getByRole("button", { name: "Toggle" }));
    assertAttr(element, "data-state", "closed");
    assertConnected(element);

    view.unmount();
    assert.ok(content() === null, "expected no content element");
    assert.equal(document.body.textContent?.includes("Panel") ?? false, false);

    await fireTransitionEnd(element, "grid-template-rows");
    assert.ok(content() === null, "expected no content element");
    assert.deepEqual(
      documentListeners,
      [],
      "the exit path must not register a document-level transition/animation listener",
    );
  });

  test("[DS-PRES-8] SSR: the server markup has the open panel and omits the closed one", async () => {
    const markup = async (open: boolean) =>
      renderToString(
        createSSRApp({
          render: () =>
            h(
              Collapsible,
              { defaultOpen: open, animation: false },
              {
                default: () => [
                  h(CollapsibleTrigger, null, { default: () => "Toggle" }),
                  h(CollapsibleContent, null, { default: () => "Panel" }),
                ],
              },
            ),
        }),
      );

    const serverContent = (html: string) => {
      const container = document.createElement("div");
      container.innerHTML = html;
      return container.querySelector('[data-slot="collapsible-content"]');
    };

    const closed = await markup(false);
    assert.match(closed, /aria-expanded="false"/);
    assert.ok(
      serverContent(closed) === null,
      "the closed panel is not in the markup",
    );

    const open = await markup(true);
    assert.match(open, /aria-expanded="true"/);
    const element = serverContent(open);
    assert.ok(element, "the open panel is in the markup");
    assertAttr(element, "data-state", "open");
    assertNoAttr(element, "hidden");
    assertNoAttr(element, "data-animated");
    assert.ok(element?.textContent?.includes("Panel"));
  });

  test("[TEST-DC-01] animation duration 0 unmounts immediately on close", async () => {
    render({
      components: { Collapsible, CollapsibleTrigger, CollapsibleContent },
      template: `
        <Collapsible default-open :animation="{ duration: 0 }">
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent>Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    assertConnected(content());

    await click(getByRole("button", { name: "Toggle" }));
    assert.equal(content(), null, "zero-duration close unmounts immediately");
  });

  test("[TEST-DC-01] exit fallback timeout unmounts when transitionend never fires", async () => {
    render({
      components: { Collapsible, CollapsibleTrigger, CollapsibleContent },
      template: `
        <div style="display: none">
          <Collapsible default-open :animation="{ duration: 20, delay: 0 }">
            <CollapsibleTrigger>Toggle</CollapsibleTrigger>
            <CollapsibleContent>Panel</CollapsibleContent>
          </Collapsible>
        </div>
      `,
    });
    assertConnected(content());

    await click(getByRole("button", { name: "Toggle" }));
    assertConnected(content());

    await new Promise((resolve) => setTimeout(resolve, 120));
    await nextTick();
    assert.equal(content(), null);
  });

  test("[VUE-FM-1] disabling forceMount on a closed animated panel unmounts via fallback timer", async () => {
    const { ref } = await import("vue");
    const force = ref(true);
    render({
      components: { Collapsible, CollapsibleTrigger, CollapsibleContent },
      setup() {
        return { force };
      },
      template: `
        <Collapsible :animation="{ duration: 20, delay: 0 }">
          <CollapsibleTrigger>Toggle</CollapsibleTrigger>
          <CollapsibleContent :force-mount="force">Panel</CollapsibleContent>
        </Collapsible>
      `,
    });
    assertConnected(content());
    force.value = false;
    await nextTick();
    await new Promise((resolve) => setTimeout(resolve, 120));
    await nextTick();
    assert.equal(content(), null);
  });
});
