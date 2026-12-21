import {
  isItemOpen as readItemOpen,
  nextMultipleValue,
  nextSingleValue,
  nextTriggerIndex,
  normalizeAnimationConfig,
} from "@zealakit/disclosure";
import {
  applyAnimationStyle,
  createPresence,
  ensureContentWrapper,
  nextId,
  parseBooleanAttribute,
  readAnimationSetting,
  queryOwned,
  setDataState,
  setDisabledAttr,
  unwrapContentWrapper,
  type PresenceController,
} from "./dom.js";
import { ensureCollapsibleStyles } from "@zealakit/disclosure";

export type AccordionInstance = {
  root: HTMLElement;
  destroy: () => void;
};

type AccordionItemState = {
  item: HTMLElement;
  value: string;
  disabled: boolean;
  trigger: HTMLButtonElement;
  content: HTMLElement;
  triggerId: string;
  contentId: string;
  originalRole: string | null;
  originalAriaLabelledBy: string | null;
  lastOpen: boolean | undefined;
  presence: PresenceController;
  onClick: (event: Event) => void;
  onKeyDown: (event: KeyboardEvent) => void;
};

function parseDefaultValues(
  root: HTMLElement,
  type: "single" | "multiple",
): string | null | string[] {
  const raw =
    root.getAttribute("data-default-value") ??
    root.getAttribute("data-value") ??
    "";
  if (!raw) {
    return type === "multiple" ? [] : null;
  }
  if (type === "multiple") {
    return raw
      .split(/[\s,]+/)
      .map((part) => part.trim())
      .filter(Boolean);
  }
  return raw.trim() || null;
}

export function initAccordion(root: HTMLElement): AccordionInstance {
  const rootNode = root.getRootNode();
  ensureCollapsibleStyles(
    rootNode.nodeType === 9 || (rootNode.nodeType === 11 && "host" in rootNode)
      ? { root: rootNode as Document | ShadowRoot }
      : undefined,
  );

  const typeAttr =
    root.getAttribute("data-accordion-type") ??
    root.getAttribute("data-type") ??
    "single";
  const type: "single" | "multiple" =
    typeAttr === "multiple" ? "multiple" : "single";
  const collapsible =
    type === "single"
      ? parseBooleanAttribute(root, "data-collapsible", false)
      : false;
  const rootDisabled = parseBooleanAttribute(root, "data-disabled", false);
  const animation = normalizeAnimationConfig(readAnimationSetting(root));

  let singleValue: string | null =
    type === "single"
      ? (parseDefaultValues(root, "single") as string | null)
      : null;
  let multipleValue: string[] =
    type === "multiple"
      ? [...(parseDefaultValues(root, "multiple") as string[])]
      : [];

  root.setAttribute("data-slot", "accordion");
  root.setAttribute("data-orientation", "vertical");
  setDisabledAttr(root, rootDisabled);

  const itemElements = queryOwned(
    root,
    "[data-accordion]",
    "[data-accordion-item]",
  );

  const items: AccordionItemState[] = [];
  const itemsByValue = new Map<string, AccordionItemState>();
  const enabledOrder: string[] = [];

  const isItemOpen = (value: string): boolean =>
    readItemOpen(type, singleValue, multipleValue, value);

  const getEnabledTriggerValues = (): string[] =>
    enabledOrder.filter((value) => {
      const item = itemsByValue.get(value);
      return Boolean(item && !item.disabled && !item.trigger.disabled);
    });

  const focusTrigger = (value: string): void => {
    itemsByValue.get(value)?.trigger.focus();
  };

  const toggleItem = (value: string): void => {
    if (rootDisabled) {
      return;
    }
    const item = itemsByValue.get(value);
    if (!item || item.disabled) {
      return;
    }

    if (type === "multiple") {
      multipleValue = nextMultipleValue(multipleValue, value);
      // oxlint-disable-next-line no-use-before-define -- const arrow is defined below but only invoked after setup completes
      applyAll();
      return;
    }

    const next = nextSingleValue(singleValue, value, collapsible);
    if (next === singleValue) {
      return;
    }
    singleValue = next;
    // oxlint-disable-next-line no-use-before-define -- const arrow is defined below but only invoked after setup completes
    applyAll();
  };

  const applyItem = (item: AccordionItemState): void => {
    const open = isItemOpen(item.value);
    if (item.lastOpen === open) {
      return;
    }
    item.lastOpen = open;
    setDataState(item.item, open);
    setDataState(item.trigger, open);
    setDisabledAttr(item.item, item.disabled);
    setDisabledAttr(item.trigger, item.disabled);
    item.trigger.setAttribute("aria-expanded", open ? "true" : "false");
    if (item.disabled) {
      item.trigger.setAttribute("disabled", "");
    } else {
      item.trigger.removeAttribute("disabled");
    }
    item.presence.sync(open);
  };

  const applyAll = (): void => {
    for (const item of items) {
      applyItem(item);
    }
  };

  for (const itemEl of itemElements) {
    const value = itemEl.getAttribute("data-value");
    if (!value) {
      continue;
    }

    const trigger = queryOwned(
      itemEl,
      "[data-accordion-item]",
      "[data-accordion-trigger]",
    )[0] as HTMLButtonElement | undefined;
    const content = queryOwned(
      itemEl,
      "[data-accordion-item]",
      "[data-accordion-content]",
    )[0];

    if (!trigger || !content) {
      continue;
    }

    const itemDisabled =
      rootDisabled || parseBooleanAttribute(itemEl, "data-disabled", false);
    const triggerId = trigger.id || nextId("accordion-trigger");
    const contentId = content.id || nextId("accordion-content");
    trigger.id = triggerId;
    content.id = contentId;

    const originalRole = content.getAttribute("role");
    const originalAriaLabelledBy = content.getAttribute("aria-labelledby");

    itemEl.setAttribute("data-slot", "accordion-item");
    trigger.setAttribute("data-slot", "accordion-trigger");
    content.setAttribute("data-slot", "accordion-content");
    content.setAttribute("aria-labelledby", triggerId);
    trigger.setAttribute("type", trigger.getAttribute("type") ?? "button");
    trigger.setAttribute("aria-controls", contentId);

    // Prefer wrapping heading semantics when author used a bare button.
    if (
      trigger.parentElement &&
      !trigger.parentElement.hasAttribute("data-slot") &&
      /^H[1-6]$/.test(trigger.parentElement.tagName)
    ) {
      trigger.parentElement.setAttribute("data-slot", "accordion-heading");
    }

    if (trigger.tagName !== "BUTTON") {
      console.warn(
        '[@zealakit/disclosure-vanilla] Accordion triggers should be <button type="button"> elements.',
      );
    }

    ensureContentWrapper(content);

    applyAnimationStyle(content, animation);

    // Promote content element to section semantics when possible.
    if (content.tagName === "DIV") {
      content.setAttribute("role", "region");
    }

    const presence = createPresence({
      content,
      animated: animation.enabled,
      forceMount: parseBooleanAttribute(content, "data-force-mount", false),
      duration: animation.duration,
      delay: animation.delay,
      getOpen: () => isItemOpen(value),
    });

    const onClick = (event: Event): void => {
      if (event.defaultPrevented || itemDisabled) {
        return;
      }
      toggleItem(value);
    };

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.defaultPrevented || itemDisabled) {
        return;
      }

      const enabled = getEnabledTriggerValues();
      const currentIndex = enabled.indexOf(value);
      if (currentIndex === -1 || enabled.length === 0) {
        return;
      }

      const target = nextTriggerIndex(event.key, currentIndex, enabled.length);
      const next = target === null ? undefined : enabled[target];
      if (next !== undefined) {
        event.preventDefault();
        focusTrigger(next);
      }
    };

    trigger.addEventListener("click", onClick);
    trigger.addEventListener("keydown", onKeyDown);

    const state: AccordionItemState = {
      item: itemEl,
      value,
      disabled: itemDisabled,
      trigger,
      content,
      triggerId,
      contentId,
      originalRole,
      originalAriaLabelledBy,
      lastOpen: undefined,
      presence,
      onClick,
      onKeyDown,
    };
    items.push(state);
    if (!itemsByValue.has(value)) {
      itemsByValue.set(value, state);
    }
    if (!itemDisabled) {
      enabledOrder.push(value);
    }
  }

  applyAll();

  return {
    root,
    destroy: () => {
      for (const item of items) {
        item.trigger.removeEventListener("click", item.onClick);
        item.trigger.removeEventListener("keydown", item.onKeyDown);
        item.presence.destroy();
        item.item.removeAttribute("data-slot");
        item.item.removeAttribute("data-state");
        item.item.removeAttribute("data-disabled");
        item.trigger.removeAttribute("data-slot");
        item.trigger.removeAttribute("data-state");
        item.trigger.removeAttribute("data-disabled");
        item.trigger.removeAttribute("aria-expanded");
        item.content.removeAttribute("data-slot");
        item.content.removeAttribute("data-state");
        if (item.originalRole === null) {
          item.content.removeAttribute("role");
        } else {
          item.content.setAttribute("role", item.originalRole);
        }
        if (item.originalAriaLabelledBy === null) {
          item.content.removeAttribute("aria-labelledby");
        } else {
          item.content.setAttribute(
            "aria-labelledby",
            item.originalAriaLabelledBy,
          );
        }
        unwrapContentWrapper(item.content);
      }
      root.removeAttribute("data-slot");
      root.removeAttribute("data-orientation");
      root.removeAttribute("data-disabled");
    },
  };
}
