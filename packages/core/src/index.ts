/**
 * Internal, framework-free kernel for every Disclosure adapter.
 *
 * Private by contract: the package is never published. Each adapter vendors the
 * build into its own `dist/vendor/core` at build time (see
 * `scripts/vendor-core.mjs`), so a packed adapter is self-contained and no
 * published package lists this one as a dependency.
 */
export * from "./animation.js";
export * from "./accordion-value.js";
export * from "./keyboard.js";
export * from "./presence.js";
export * from "./styles.js";
