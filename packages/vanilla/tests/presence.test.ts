import assert from "node:assert/strict";
import { afterEach, describe, mock, test } from "node:test";
import { createDisclosure } from "../dist/index.js";
import {
  click,
  fireTransitionEnd,
  getByText,
  must,
  queryByText,
  waitFor,
  assertAttr,
  assertNoAttr,
  assertConnected,
} from "./support/dom.ts";

/**
 * `[DS-PRES-n]` presence characterization (07-2 Step 1) against the current
 * vanilla adapter, before it is replaced. Vanilla mirrors the framework
 * presence through `data-*` attributes and a placeholder comment.
 */

function mount(html: string): void {
  document.body.innerHTML = html;
}

afterEach(() => {
  document.body.innerHTML = "";
  document.getElementById("zealakit-collapsible-styles")?.remove();
  mock.restoreAll();
});

function content(): HTMLElement | null {
  return document.querySelector('[data-slot="collapsible-content"]');
}

function trigger(): HTMLElement {
  return must(document.querySelector("button"), "trigger button");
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

const CLOSED = `
  <div data-disclosure data-animation="false">
    <button type="button" data-disclosure-trigger>Toggle</button>
    <div data-disclosure-content>Panel</div>
  </div>
`;

const OPEN = `
  <div data-disclosure data-default-open data-animation="false">
    <button type="button" data-disclosure-trigger>Toggle</button>
    <div data-disclosure-content>Panel</div>
  </div>
`;

const ANIMATED = `
  <div data-disclosure>
    <button type="button" data-disclosure-trigger>Toggle</button>
    <div data-disclosure-content>Panel</div>
  </div>
`;

describe("[DS-PRES] presence in the vanilla adapter", () => {
  test("[DS-PRES-1] mount: closed content is detached, defaultOpen content is present", () => {
    mount(CLOSED);
    createDisclosure();
    assert.ok(content() === null, "expected no content element");
    assert.ok(queryByText("Panel") === null, "expected the panel to be gone");
    document.body.innerHTML = "";
    document.getElementById("zealakit-collapsible-styles")?.remove();

    mount(OPEN);
    createDisclosure();
    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "open");
    assertNoAttr(element, "hidden");
    assertNoAttr(element, "data-animated");
    assertAttr(trigger(), "aria-expanded", "true");
  });

  test("[DS-PRES-2] enter: an animated open attaches the content before it is present", async () => {
    mount(ANIMATED);
    createDisclosure();
    const element = content();
    assert.ok(element === null, "detached while closed");

    click(trigger());
    const attached = content();
    assertConnected(attached);
    assertAttr(attached, "data-state", "closed");
    assertAttr(attached, "data-animated");
    assertNoAttr(attached, "hidden");

    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });
    assertConnected(getByText("Panel"));
  });

  test("[DS-PRES-3] exit: content stays mounted until a grid-template-rows transitionend", async () => {
    mount(
      ANIMATED.replace(
        "data-disclosure>",
        "data-disclosure data-default-open>",
      ),
    );
    createDisclosure();
    // Vanilla runs the enter transition even for an initially-open animated
    // panel (unlike the framework adapters, which start present).
    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });
    const element = content();
    assert.ok(element);
    assertAttr(element, "data-state", "open");

    click(trigger());
    assertConnected(content());
    assertAttr(element, "data-state", "closed");
    assertNoAttr(element, "hidden");

    fireTransitionEnd(element, "opacity");
    assertConnected(queryByText("Panel"));

    fireTransitionEnd(element, "grid-template-rows");
    assert.ok(queryByText("Panel") === null, "expected the panel to be gone");
  });

  test("[DS-PRES-4] rapid toggle during exit: content is re-attached and a stale transitionend is ignored", async () => {
    mount(
      ANIMATED.replace(
        "data-disclosure>",
        "data-disclosure data-default-open>",
      ),
    );
    createDisclosure();
    const element = content();
    assert.ok(element);

    click(trigger());
    assertAttr(element, "data-state", "closed");
    click(trigger());
    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });

    fireTransitionEnd(element, "grid-template-rows");
    assertConnected(queryByText("Panel"));
    assertAttr(content(), "data-state", "open");
  });

  test("[DS-PRES-5] reduced motion: unmounts immediately and never marks the content animated", () => {
    reduceMotion();
    mount(ANIMATED);
    createDisclosure();
    assert.ok(content() === null, "detached while closed");

    click(trigger());
    assertConnected(getByText("Panel"));
    assertAttr(content(), "data-state", "open");
    assertNoAttr(content(), "data-animated");

    click(trigger());
    assert.ok(queryByText("Panel") === null, "detached synchronously");
  });

  test("[DS-PRES-6] forceMount: content stays mounted while closed and is shown again on open", async () => {
    mount(`
      <div data-disclosure data-animation="false">
        <button type="button" data-disclosure-trigger>Toggle</button>
        <div data-disclosure-content data-force-mount>Panel</div>
      </div>
    `);
    createDisclosure();
    const element = content();
    assertConnected(element);
    assertAttr(element, "data-state", "closed");
    assertAttr(element, "hidden");

    click(trigger());
    await waitFor(() => {
      assertAttr(content(), "data-state", "open");
    });
    assertNoAttr(content(), "hidden");

    click(trigger());
    await waitFor(() => {
      assertAttr(content(), "data-state", "closed");
    });
    assertConnected(content());
    assertAttr(content(), "hidden");
  });

  test("[DS-PRES-7] destroy during exit restores the element and removes its transition listener", () => {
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

    mount(
      ANIMATED.replace(
        "data-disclosure>",
        "data-disclosure data-default-open>",
      ),
    );
    const controller = createDisclosure();
    const element = content();
    assert.ok(element);
    click(trigger());
    assertAttr(element, "data-state", "closed");
    assertConnected(element);

    controller.destroy();
    assertConnected(element);
    assertAttr(element, "hidden");
    assertNoAttr(element, "data-animated");

    fireTransitionEnd(element, "grid-template-rows");
    assertConnected(element);
    assert.deepEqual(
      documentListeners,
      [],
      "the exit path must not register a document-level transition/animation listener",
    );
  });

  test("[DS-PRES-8] static markup: closed content exists before init and is detached by createDisclosure", () => {
    mount(CLOSED);
    assertConnected(queryByText("Panel"));
    createDisclosure();
    assert.ok(queryByText("Panel") === null, "expected the panel to be gone");
  });
});
