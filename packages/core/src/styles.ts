const STYLE_ID = "zealakit-collapsible-styles";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const injectedStyles = new WeakMap<Document | ShadowRoot, HTMLStyleElement>();

const STYLES = `
[data-slot="collapsible-content"][data-animated],
[data-slot="accordion-content"][data-animated] {
  display: grid;
  overflow: hidden;
  /* margins on the animated viewport cannot animate; keep them out of the layout */
  margin: 0;
  transition: grid-template-rows var(--collapsible-animation-duration, 200ms)
    var(--collapsible-animation-easing, ease-in-out)
    var(--collapsible-animation-delay, 0ms);
}
[data-slot="collapsible-content"][data-animated][data-state="closed"],
[data-slot="accordion-content"][data-animated][data-state="closed"] {
  /* minmax(0, …) forces a zero lower bound; bare 0fr can keep a content min size */
  grid-template-rows: minmax(0, 0fr);
}
[data-slot="collapsible-content"][data-animated][data-state="open"],
[data-slot="accordion-content"][data-animated][data-state="open"] {
  grid-template-rows: minmax(0, 1fr);
}
[data-slot="collapsible-content"][data-animated] > [data-collapsible-content-wrapper],
[data-slot="accordion-content"][data-animated] > [data-collapsible-content-wrapper] {
  overflow: hidden;
  min-height: 0;
}
@media (prefers-reduced-motion: reduce) {
  [data-slot="collapsible-content"][data-animated],
  [data-slot="accordion-content"][data-animated] {
    transition-duration: 0s;
    transition-delay: 0s;
  }
}
`;

export type EnsureCollapsibleStylesOptions = {
  readonly root?: Document | ShadowRoot | null;
  readonly nonce?: string;
};

export function ensureCollapsibleStyles(
  options?: EnsureCollapsibleStylesOptions,
): void {
  if (typeof document === "undefined") {
    return;
  }
  const root = options?.root ?? document;
  const cached = injectedStyles.get(root);
  if (cached?.isConnected) {
    return;
  }
  const ownerDoc = "head" in root ? root : (root.ownerDocument ?? document);
  const existing =
    typeof (root as Document).getElementById === "function"
      ? (root as Document).getElementById(STYLE_ID)
      : (root as ShadowRoot).querySelector(`#${STYLE_ID}`);
  if (existing) {
    injectedStyles.set(root, existing as HTMLStyleElement);
    return;
  }
  const style = ownerDoc.createElement("style");
  style.id = STYLE_ID;
  const nonce =
    options?.nonce ??
    ownerDoc.querySelector('meta[name="csp-nonce"]')?.getAttribute("content") ??
    undefined;
  if (nonce) {
    style.setAttribute("nonce", nonce);
  }
  style.textContent = STYLES;
  if ("head" in root) {
    (root.head ?? root.documentElement)?.appendChild(style);
  } else {
    root.appendChild(style);
  }
  injectedStyles.set(root, style);
}

export function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Subscribe to OS `prefers-reduced-motion: reduce` changes on the client.
 * Safe to call in SSR (returns a no-op unsubscribe without touching `window`).
 */
export function subscribeReducedMotion(
  listener: (reduced: boolean) => void,
): () => void {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  const onChange = (event: MediaQueryListEvent) => {
    listener(event.matches);
  };
  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }
  if (typeof mql.addListener === "function") {
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }
  return () => {};
}
