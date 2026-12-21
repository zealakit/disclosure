import { createId as engineCreateId } from "@zealakit/ui-engine";
import {
  canFinishExit,
  enterFrameState,
  exitPresenceState,
  initialPresenceState,
  isExitTransitionEnd,
  nextPresenceState,
  resolveAnimated,
  resolveExitTimeoutMs,
  type AnimationConfig,
  type PresenceState,
  type ResolvedAnimationConfig,
  getAnimationStyle,
} from "@zealakit/disclosure";

/**
 * Id source for the vanilla adapter.
 *
 * Plan 07-1 (X11): the engine owns the one page-wide counter, so generated ids
 * are `zealakit-<prefix>-<n>` and two adapters never collide. Framework
 * adapters keep their own `useId()` for SSR.
 */
export function nextId(prefix: string): string {
  return engineCreateId(prefix);
}

/** Move inline declarations from one element to another without an HTML sink. */
function copyInlineStyle(from: HTMLElement, to: HTMLElement): void {
  const declarations = from.style;
  if (declarations.length === 0) {
    return;
  }
  for (let index = 0; index < declarations.length; index += 1) {
    const name = declarations.item(index);
    if (name === "") {
      continue;
    }
    to.style.setProperty(
      name,
      declarations.getPropertyValue(name),
      declarations.getPropertyPriority(name),
    );
  }
  from.removeAttribute("style");
}

export function parseBooleanAttribute(
  element: Element,
  name: string,
  defaultValue = false,
): boolean {
  if (!element.hasAttribute(name)) {
    return defaultValue;
  }
  const value = element.getAttribute(name);
  if (value === null || value === "" || value === "true") {
    return true;
  }
  if (value === "false") {
    return false;
  }
  return defaultValue;
}

export function parseNumberAttribute(
  element: Element,
  name: string,
): number | undefined {
  const raw = element.getAttribute(name);
  if (raw == null || raw === "") {
    return undefined;
  }
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

/**
 * Reads the animation config from the root's attributes.
 *
 * - `data-animation` (`"false"` disables; `""` / `"true"` enable)
 * - `data-animation-duration`, `data-animation-delay`, `data-animation-easing`
 */
export function readAnimationSetting(root: Element): AnimationConfig {
  const enabled = root.hasAttribute("data-animation")
    ? parseBooleanAttribute(root, "data-animation", true)
    : undefined;
  const duration = parseNumberAttribute(root, "data-animation-duration");
  const delay = parseNumberAttribute(root, "data-animation-delay");
  const easing = root.getAttribute("data-animation-easing") || undefined;
  // An absent attribute leaves its key out, so the default applies.
  return {
    ...(enabled === undefined ? {} : { enabled }),
    ...(duration === undefined ? {} : { duration }),
    ...(delay === undefined ? {} : { delay }),
    ...(easing === undefined ? {} : { easing }),
  };
}

/** Writes the animation CSS variables onto the content element. */
export function applyAnimationStyle(
  content: HTMLElement,
  config: ResolvedAnimationConfig,
): void {
  for (const [name, value] of Object.entries(getAnimationStyle(config))) {
    content.style.setProperty(name, value);
  }
}

export function setDataState(element: Element, open: boolean): void {
  element.setAttribute("data-state", open ? "open" : "closed");
}

export function setDisabledAttr(element: Element, disabled: boolean): void {
  if (disabled) {
    element.setAttribute("data-disabled", "");
  } else {
    element.removeAttribute("data-disabled");
  }
}

export function setInert(element: HTMLElement, inert: boolean): void {
  if (inert) {
    element.setAttribute("inert", "");
  } else {
    element.removeAttribute("inert");
  }
}

/**
 * Find descendants matching `selector` that belong to `owner` via `closestAttr`,
 * without descending into nested owners with the same attribute.
 */
export function queryOwned(
  owner: Element,
  closestAttr: string,
  selector: string,
): HTMLElement[] {
  return Array.from(owner.querySelectorAll<HTMLElement>(selector)).filter(
    (node) => node.closest(closestAttr) === owner,
  );
}

export function ensureContentWrapper(content: HTMLElement): HTMLElement {
  const existing = content.querySelector<HTMLElement>(
    ":scope > [data-collapsible-content-wrapper]",
  );
  if (existing) {
    return existing;
  }

  const wrapper = document.createElement("div");
  wrapper.setAttribute("data-collapsible-content-wrapper", "");

  // Mirror framework packages: consumer chrome (class/style) lands on the
  // clipped inner wrapper, not the animated viewport.
  if (content.className) {
    wrapper.className = content.className;
    content.removeAttribute("class");
  }
  // Copy the consumer's inline style property by property through CSSOM: writing
  // a whole inline style attribute is a Trusted-Types/CSP sink (NS3), and the
  // engine's source rules ban that form outright.
  copyInlineStyle(content, wrapper);

  while (content.firstChild) {
    wrapper.appendChild(content.firstChild);
  }
  content.appendChild(wrapper);
  return wrapper;
}

export function unwrapContentWrapper(content: HTMLElement): void {
  const wrapper = content.querySelector<HTMLElement>(
    ":scope > [data-collapsible-content-wrapper]",
  );
  if (!wrapper) {
    return;
  }

  if (wrapper.className) {
    content.className = content.className
      ? `${content.className} ${wrapper.className}`
      : wrapper.className;
  }
  copyInlineStyle(wrapper, content);

  while (wrapper.firstChild) {
    content.insertBefore(wrapper.firstChild, wrapper);
  }
  wrapper.remove();
}

export type PresenceController = {
  sync: (open: boolean) => void;
  destroy: () => void;
};

/**
 * Mirrors framework presence: keep content mounted through exit animation,
 * then detach from the DOM unless forceMount is set.
 */
export function createPresence(options: {
  content: HTMLElement;
  animated: boolean;
  forceMount: boolean;
  duration?: number;
  delay?: number;
  getOpen: () => boolean;
}): PresenceController {
  const { content, forceMount, getOpen } = options;
  const shouldAnimate = (): boolean =>
    resolveAnimated(options.animated, undefined, options.duration);
  let state: PresenceState = initialPresenceState(getOpen(), forceMount);
  let frame = 0;
  let exitTimer: ReturnType<typeof setTimeout> | undefined;
  // Use parentNode (not isConnected) so nested instances inside a detached
  // ancestor can still swap themselves for a placeholder comment.
  let placeholder: Comment | null = null;

  const clearExitTimer = (): void => {
    if (exitTimer !== undefined) {
      clearTimeout(exitTimer);
      exitTimer = undefined;
    }
  };

  const applyDom = (): void => {
    const animated = shouldAnimate();
    setDataState(content, state.present);
    const wrapper = content.querySelector<HTMLElement>(
      ":scope > [data-collapsible-content-wrapper]",
    );
    if (wrapper) {
      setDataState(wrapper, state.present);
    }

    if (animated) {
      content.setAttribute("data-animated", "");
    } else {
      content.removeAttribute("data-animated");
    }

    const hide = !state.present && !animated;
    if (hide) {
      content.setAttribute("hidden", "");
    } else {
      content.removeAttribute("hidden");
    }

    setInert(content, !getOpen());
  };

  const attach = (): void => {
    if (!placeholder?.parentNode) {
      return;
    }
    placeholder.parentNode.insertBefore(content, placeholder);
    placeholder.remove();
    placeholder = null;
  };

  const detach = (): void => {
    if (forceMount || placeholder || !content.parentNode) {
      return;
    }
    placeholder = document.createComment("zealakit-disclosure-content");
    content.parentNode.insertBefore(placeholder, content);
    content.remove();
  };

  const onTransitionEnd = (event: TransitionEvent): void => {
    if (!isExitTransitionEnd(event)) {
      return;
    }
    clearExitTimer();
    state = exitPresenceState(state, { open: getOpen(), forceMount });
    if (!state.mounted) {
      detach();
    }
  };

  content.addEventListener("transitionend", onTransitionEnd);

  let currentOpen: boolean | undefined;

  const sync = (open: boolean): void => {
    if (currentOpen === open) {
      return;
    }
    currentOpen = open;
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    clearExitTimer();

    if (open) {
      attach();
      if (!shouldAnimate()) {
        state = { mounted: true, present: true };
        applyDom();
        return;
      }
      // Vanilla keeps its long-standing enter step: an animated open starts
      // closed and becomes present on the next frame, including on init.
      state = { mounted: true, present: false };
      applyDom();
      frame = requestAnimationFrame(() => {
        state = enterFrameState(state);
        applyDom();
        frame = 0;
      });
      return;
    }

    state = nextPresenceState(state, false, {
      animated: shouldAnimate(),
      forceMount,
    }).state;
    if (!state.mounted) {
      detach();
    } else if (!forceMount && shouldAnimate()) {
      exitTimer = setTimeout(
        () => {
          exitTimer = undefined;
          if (!canFinishExit(getOpen(), forceMount)) {
            return;
          }
          state = exitPresenceState(state, { open: getOpen(), forceMount });
          if (!state.mounted) {
            detach();
          }
        },
        resolveExitTimeoutMs(options.duration, options.delay),
      );
    }
    applyDom();
  };

  const initiallyOpen = getOpen();
  if (!initiallyOpen && !forceMount) {
    detach();
  } else {
    applyDom();
  }

  return {
    sync,
    destroy: () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      clearExitTimer();
      content.removeEventListener("transitionend", onTransitionEnd);
      const open = getOpen();
      if (placeholder?.parentNode) {
        // Restore author markup after destroy.
        attach();
      }
      content.removeAttribute("data-animated");
      content.removeAttribute("inert");
      content.style.removeProperty("--collapsible-animation-duration");
      content.style.removeProperty("--collapsible-animation-easing");
      content.style.removeProperty("--collapsible-animation-delay");
      if (content.style.length === 0) {
        content.removeAttribute("style");
      }
      // Keep closed panels hidden in the static HTML after teardown.
      if (!open && !forceMount) {
        content.setAttribute("hidden", "");
      } else {
        content.removeAttribute("hidden");
      }
    },
  };
}
