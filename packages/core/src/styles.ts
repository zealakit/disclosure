const STYLE_ID = "zealakit-collapsible-styles";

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
  const ownerDoc = "head" in root ? root : (root.ownerDocument ?? document);
  const existing =
    typeof (root as Document).getElementById === "function"
      ? (root as Document).getElementById(STYLE_ID)
      : (root as ShadowRoot).querySelector(`#${STYLE_ID}`);
  if (existing) {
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
}

export function prefersReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
