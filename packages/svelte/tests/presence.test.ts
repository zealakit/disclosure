import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { afterEach, describe, mock, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import AnimatedFixture from "./fixtures/animated.svelte";
import AnimationOptionFixture from "./fixtures/animation-option.svelte";
import BasicFixture from "./fixtures/basic.svelte";
import DefaultOpenFixture from "./fixtures/default-open.svelte";
import ForceMountFixture from "./fixtures/force-mount.svelte";
import ForceMountToggleFixture from "./fixtures/force-mount-toggle.svelte";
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
 * Svelte adapter, before it is replaced.
 */

afterEach(() => {
  cleanup();
  mock.restoreAll();
});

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

/** Server markup for the presence fixture, rendered with no DOM in a child. */
function serverMarkup(open: boolean): string {
  const packageRoot = fileURLToPath(new URL("..", import.meta.url));
  const loader = pathToFileURL(
    join(packageRoot, "tests", "hydration-loader.ts"),
  ).href;
  const fixture = pathToFileURL(
    join(packageRoot, "tests", "fixtures", "presence-ssr.svelte"),
  ).href;
  const script = `
    const { render } = await import("svelte/server");
    const page = (await import(${JSON.stringify(fixture)})).default;
    process.stdout.write(JSON.stringify(render(page, { props: { open: ${open} } }).body));
  `;
  return JSON.parse(
    execFileSync(
      process.execPath,
      [
        "--strip-types",
        "--import",
        loader,
        "--input-type=module",
        "--eval",
        script,
      ],
      { cwd: packageRoot, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    ),
  );
}

describe("[DS-PRES] presence in the Svelte adapter", () => {
  test("[DS-PRES-1] mount: closed content is not mounted, defaultOpen content is present", () => {
    render(BasicFixture);
    assert.ok(content() === null, "expected no content element");
    assert.ok(queryByText("Panel") === null, "expected the panel to be gone");
    cleanup();

    render(DefaultOpenFixture);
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
    render(AnimatedFixture);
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
    render(AnimationOptionFixture);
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
    render(AnimationOptionFixture);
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
    render(AnimationOptionFixture, {
      props: { animation: { duration: 500, delay: 200 } },
    });
    const element = content();
    assertConnected(element);
    assertNoAttr(element, "data-animated");

    await click(getByRole("button", { name: "Toggle" }));
    assert.ok(queryByText("Panel") === null, "closed synchronously");
  });

  test("[DS-PRES-6] forceMount: content stays mounted while closed and is shown again on open", async () => {
    render(ForceMountFixture);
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

    const view = render(AnimationOptionFixture);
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

  test("[DS-PRES-8] SSR: the server markup has the open panel and omits the closed one", () => {
    const serverContent = (html: string) => {
      const container = document.createElement("div");
      container.innerHTML = html;
      return container.querySelector('[data-slot="collapsible-content"]');
    };

    const closed = serverMarkup(false);
    assert.match(closed, /aria-expanded="false"/);
    assert.ok(
      serverContent(closed) === null,
      "the closed panel is not in the markup",
    );

    const open = serverMarkup(true);
    assert.match(open, /aria-expanded="true"/);
    const element = serverContent(open);
    assert.ok(element, "the open panel is in the markup");
    assertAttr(element, "data-state", "open");
    assertNoAttr(element, "hidden");
    assertNoAttr(element, "data-animated");
    assert.ok(element?.textContent?.includes("Panel"));
  });

  test("[DS-PRES-9] removing forceMount from a closed animated panel unmounts it", async () => {
    render(ForceMountToggleFixture);
    assert.ok(content() === null, "starts unmounted");

    await click(getByRole("button", { name: "Force" }));
    assertConnected(content());

    await click(getByRole("button", { name: "Force" }));
    assert.ok(
      content() === null,
      "no transition will ever end, so unmount now",
    );
  });
});
