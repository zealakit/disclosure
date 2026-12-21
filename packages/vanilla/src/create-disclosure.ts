import { initAccordion, type AccordionInstance } from "./accordion.js";
import { initCollapsible, type CollapsibleInstance } from "./collapsible.js";

export type CreateDisclosureOptions = {
  /**
   * Scope initialization to this subtree. Defaults to `document`.
   */
  root?: ParentNode | null;
};

export type DisclosureController = {
  /**
   * Tear down all managed instances and restore content nodes.
   */
  destroy: () => void;
  /**
   * Prune disconnected roots and initialize any newly inserted disclosure or
   * accordion markup under the root without tearing down connected instances.
   */
  refresh: () => void;
};

const initializedRoots = new WeakSet<Element>();

function resolveRoot(
  input?: CreateDisclosureOptions | ParentNode | null,
): ParentNode {
  if (input == null) {
    return document;
  }
  if (typeof input === "object" && "nodeType" in input) {
    return input;
  }
  return input.root ?? document;
}

function depthOf(element: Element): number {
  let depth = 0;
  let current: Element | null = element;
  while (current) {
    depth += 1;
    current = current.parentElement;
  }
  return depth;
}

function collectRoots(scope: ParentNode, selector: string): HTMLElement[] {
  const roots: HTMLElement[] = [];
  if (scope instanceof Element && scope.matches(selector)) {
    roots.push(scope as HTMLElement);
  }
  for (const el of scope.querySelectorAll<HTMLElement>(selector)) {
    roots.push(el);
  }
  const depths = new Map<HTMLElement, number>();
  for (const el of roots) {
    depths.set(el, depthOf(el));
  }
  // Deepest first so nested instances can detach before ancestors do.
  return roots.sort((a, b) => (depths.get(b) ?? 0) - (depths.get(a) ?? 0));
}

function bindScope(scope: ParentNode): {
  collapsibles: CollapsibleInstance[];
  accordions: AccordionInstance[];
} {
  const collapsibles: CollapsibleInstance[] = [];
  const accordions: AccordionInstance[] = [];

  for (const root of collectRoots(scope, "[data-disclosure]")) {
    if (initializedRoots.has(root)) {
      continue;
    }
    initializedRoots.add(root);
    collapsibles.push(initCollapsible(root));
  }

  for (const root of collectRoots(scope, "[data-accordion]")) {
    if (initializedRoots.has(root)) {
      continue;
    }
    initializedRoots.add(root);
    accordions.push(initAccordion(root));
  }

  return { collapsibles, accordions };
}

/**
 * Initialize all `[data-disclosure]` and `[data-accordion]` trees under `root`.
 *
 * @example
 * ```ts
 * import { createDisclosure } from "@zealakit/disclosure-vanilla";
 *
 * const disclosure = createDisclosure();
 * // later…
 * disclosure.refresh();
 * disclosure.destroy();
 * ```
 */
export function createDisclosure(
  options?: CreateDisclosureOptions | ParentNode | null,
): DisclosureController {
  if (typeof document === "undefined") {
    return {
      refresh: () => {},
      destroy: () => {},
    };
  }
  const scope = resolveRoot(options);
  let collapsibles: CollapsibleInstance[] = [];
  let accordions: AccordionInstance[] = [];
  let destroyed = false;

  const mount = (): void => {
    const bound = bindScope(scope);
    collapsibles = bound.collapsibles;
    accordions = bound.accordions;
  };

  const teardown = (): void => {
    for (const instance of collapsibles) {
      initializedRoots.delete(instance.root);
      instance.destroy();
    }
    for (const instance of accordions) {
      initializedRoots.delete(instance.root);
      instance.destroy();
    }
    collapsibles = [];
    accordions = [];
  };

  mount();

  return {
    refresh: () => {
      if (destroyed) {
        return;
      }
      collapsibles = collapsibles.filter((instance) => {
        if (!instance.root.isConnected) {
          initializedRoots.delete(instance.root);
          instance.destroy();
          return false;
        }
        return true;
      });
      accordions = accordions.filter((instance) => {
        if (!instance.root.isConnected) {
          initializedRoots.delete(instance.root);
          instance.destroy();
          return false;
        }
        return true;
      });
      const bound = bindScope(scope);
      collapsibles.push(...bound.collapsibles);
      accordions.push(...bound.accordions);
    },
    destroy: () => {
      if (destroyed) {
        return;
      }
      destroyed = true;
      teardown();
    },
  };
}
