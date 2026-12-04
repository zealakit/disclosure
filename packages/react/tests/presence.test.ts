import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { createElement as h, Profiler } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import assert from "node:assert/strict";
import { afterEach, describe, mock, test } from "node:test";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../dist/index.js";
import { assertAttr, assertConnected, assertNoAttr } from "./support/dom.ts";

/**
 * `[DS-PRES-n]` presence characterization (07-2 Step 1), written against the
 * current per-adapter implementation before it is replaced. The rules are the
 * ones the engine `/presence` semantic diff uses: mounted/present/animated,
 * exit waits for the `grid-template-rows` transition, no animation path,
 * forceMount, reduced motion, interrupts, teardown and SSR.
 */

afterEach(() => {
  cleanup();
  mock.restoreAll();
});

function tree(
  props: Record<string, unknown> = {},
  contentProps: Record<string, unknown> = {},
) {
  return h(
    Collapsible,
    props,
    h(CollapsibleTrigger, null, "Toggle"),
    h(CollapsibleContent, contentProps, "Panel"),
  );
}

function content(): HTMLElement | null {
  return document.querySelector('[data-slot="collapsible-content"]');
}

function serverContent(markup: string): HTMLElement | null {
  const container = document.createElement("div");
  container.innerHTML = markup;
  return container.querySelector('[data-slot="collapsible-content"]');
}

/**
 * `fireEvent.transitionEnd` does not carry `propertyName` in this stack, so the
 * property filter would never be exercised. Dispatch a real event with it.
 */
function transitionEnd(element: Element, propertyName: string) {
  act(() => {
    const event = new Event("transitionend", { bubbles: true });
    Object.defineProperty(event, "propertyName", { value: propertyName });
    element.dispatchEvent(event);
  });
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

describe("[DS-PRES] presence in the React adapter", () => {
  test("[DS-PRES-1] mount: closed content is not mounted, defaultOpen content is present", () => {
    render(tree({ animation: false }));
    assert.ok(content() === null, "expected no content element");
    assert.ok(
      screen.queryByText("Panel") === null,
      "expected the panel to be gone",
    );
    cleanup();

    render(tree({ defaultOpen: true, animation: false }));
    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "open");
    assertNoAttr(element, "hidden");
    assertNoAttr(element, "data-animated");
    assertAttr(
      screen.getByRole("button", { name: "Toggle" }),
      "aria-expanded",
      "true",
    );
  });

  test("[DS-PRES-2] enter: an animated open mounts the content before it is present", async () => {
    render(tree());
    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));

    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "closed");
    assertAttr(element, "data-animated");
    assertNoAttr(element, "hidden");

    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });
    assertConnected(screen.getByText("Panel"));
  });

  test("[DS-PRES-3] exit: content stays mounted until a grid-template-rows transitionend", async () => {
    render(tree({ defaultOpen: true }));
    const element = content();
    assert.ok(element);
    assertAttr(element, "data-state", "open");

    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    assertConnected(element);
    assertAttr(element, "data-state", "closed");
    assertNoAttr(element, "hidden");

    // A child's transition (or any other property) must not finish the exit.
    transitionEnd(element, "opacity");
    assertConnected(screen.getByText("Panel"));

    transitionEnd(element, "grid-template-rows");
    await waitFor(() => {
      assert.ok(
        screen.queryByText("Panel") === null,
        "expected the panel to be gone",
      );
    });
  });

  test("[DS-PRES-4] rapid toggle during exit: content is reused and a stale transitionend is ignored", async () => {
    render(tree({ defaultOpen: true }));
    const element = content();
    assert.ok(element);
    const trigger = screen.getByRole("button", { name: "Toggle" });

    fireEvent.click(trigger);
    assertAttr(element, "data-state", "closed");
    fireEvent.click(trigger);
    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });

    transitionEnd(element, "grid-template-rows");
    assertConnected(screen.getByText("Panel"));
    assertAttr(content(), "data-state", "open");
  });

  test("[DS-PRES-5] reduced motion: unmounts immediately and never marks the content animated", async () => {
    reduceMotion();
    render(tree({ animation: { duration: 500, delay: 200 } }));
    const trigger = screen.getByRole("button", { name: "Toggle" });

    fireEvent.click(trigger);
    // No animation path: already present on the first commit, no data-animated.
    assertConnected(screen.getByText("Panel"));
    assertAttr(content(), "data-state", "open");
    assertNoAttr(content(), "data-animated");

    fireEvent.click(trigger);
    assert.ok(screen.queryByText("Panel") === null, "closed synchronously");
  });

  test("[DS-PRES-6] forceMount: content stays mounted while closed and is shown again on open", async () => {
    render(tree({ animation: false }, { forceMount: true }));
    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "closed");
    assertAttr(element, "hidden");

    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });
    assertNoAttr(content(), "hidden");

    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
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

    render(tree({ defaultOpen: true }));
    const element = content();
    assert.ok(element);
    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    assertAttr(element, "data-state", "closed");
    assertConnected(element);

    cleanup();
    assert.ok(content() === null, "expected no content element");
    assert.equal(document.body.textContent?.includes("Panel") ?? false, false);

    // The detached element must not resurrect the panel.
    transitionEnd(element, "grid-template-rows");
    assert.ok(content() === null, "expected no content element");
    assert.deepEqual(
      documentListeners,
      [],
      "the exit path must not register a document-level transition/animation listener",
    );
  });

  test("[DS-PRES-8] SSR: the server markup has the open panel and omits the closed one", () => {
    const closed = renderToStaticMarkup(tree({ animation: false }));
    assert.match(closed, /aria-expanded="false"/);
    assert.ok(
      serverContent(closed) === null,
      "the closed panel is not in the markup",
    );

    const open = renderToStaticMarkup(
      tree({ defaultOpen: true, animation: false }),
    );
    assert.match(open, /aria-expanded="true"/);
    const element = serverContent(open);
    assert.ok(element, "the open panel is in the markup");
    assertAttr(element, "data-state", "open");
    assertNoAttr(element, "hidden");
    assertNoAttr(element, "data-animated");
    assert.ok(element?.textContent?.includes("Panel"));
  });

  test("[DS-PRES-9] removing forceMount from a closed animated panel unmounts it", () => {
    const closed = (forceMount: boolean) => tree({}, { forceMount });
    const view = render(closed(false));
    assert.ok(content() === null, "starts unmounted");

    view.rerender(closed(true));
    assertConnected(content());

    view.rerender(closed(false));
    assert.ok(
      content() === null,
      "no transition will ever end, so unmount now",
    );
  });

  test("[DS-PRES-10] mounting commits once, open or closed", () => {
    for (const defaultOpen of [true, false]) {
      let commits = 0;
      render(
        h(
          Profiler,
          { id: "presence", onRender: () => void (commits += 1) },
          tree({ defaultOpen }),
        ),
      );
      assert.equal(commits, 1, `commits with defaultOpen=${defaultOpen}`);
      cleanup();
    }
  });

  test("[TEST-DC-01] animation={{ duration: 0 }} unmounts immediately on close", () => {
    render(tree({ defaultOpen: true, animation: { duration: 0 } }));
    assertConnected(content());

    fireEvent.click(screen.getByRole("button", { name: "Toggle" }));
    assert.equal(content(), null, "zero-duration close unmounts immediately");
  });

  test("[TEST-DC-01] exit fallback timeout unmounts when transitionend never fires (display: none)", async () => {
    render(
      h(
        "div",
        { style: { display: "none" } },
        tree({ defaultOpen: true, animation: { duration: 20, delay: 0 } }),
      ),
    );
    assertConnected(content());

    const trigger = document.querySelector(
      '[data-slot="collapsible-trigger"]',
    ) as HTMLButtonElement;
    fireEvent.click(trigger);
    assertConnected(content());

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 120));
    });
    assert.equal(content(), null);
  });
});
