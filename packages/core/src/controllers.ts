export type CollapsibleTriggerProps = {
  readonly type: "button";
  readonly "data-slot": "collapsible-trigger";
  readonly "aria-expanded": boolean;
  readonly "aria-controls"?: string;
  readonly disabled?: true;
  readonly "data-state": "open" | "closed";
  readonly "data-disabled"?: "";
};

export type CollapsibleContentProps = {
  readonly id?: string;
  readonly "data-slot": "collapsible-content";
  readonly "data-state": "open" | "closed";
  readonly "data-disabled"?: "";
  readonly hidden?: true;
  readonly inert?: true;
};

export type CollapsibleController = {
  readonly isOpen: () => boolean;
  readonly setOpen: (next: boolean) => void;
  readonly toggle: () => void;
  readonly subscribe: (listener: (next: boolean) => void) => () => void;
  readonly destroy: () => void;
};

export function getCollapsibleTriggerProps(options: {
  readonly open: boolean;
  readonly disabled?: boolean;
  readonly controlsId?: string;
}): CollapsibleTriggerProps {
  return {
    type: "button",
    "data-slot": "collapsible-trigger",
    "aria-expanded": options.open,
    ...(options.controlsId !== undefined
      ? { "aria-controls": options.controlsId }
      : {}),
    ...(options.disabled ? { disabled: true } : {}),
    "data-state": options.open ? "open" : "closed",
    ...(options.disabled ? { "data-disabled": "" } : {}),
  };
}

export function getCollapsibleContentProps(options: {
  readonly id?: string;
  readonly open: boolean;
  readonly present: boolean;
  readonly animated?: boolean;
  readonly disabled?: boolean;
}): CollapsibleContentProps {
  return {
    ...(options.id !== undefined ? { id: options.id } : {}),
    "data-slot": "collapsible-content",
    "data-state": options.present ? "open" : "closed",
    ...(options.disabled ? { "data-disabled": "" } : {}),
    ...(!options.present && !options.animated ? { hidden: true } : {}),
    ...(!options.open ? { inert: true } : {}),
  };
}

export function createCollapsibleController(
  options: {
    readonly defaultOpen?: boolean;
    readonly disabled?: boolean;
    readonly onOpenChange?: (open: boolean) => void;
  } = {},
): CollapsibleController {
  let open = options.defaultOpen ?? false;
  let revision = 0;
  let destroyed = false;
  const listeners = new Set<(next: boolean) => void>();
  const setOpen = (next: boolean): void => {
    if (destroyed || options.disabled || next === open) return;
    open = next;
    const currentRevision = ++revision;
    options.onOpenChange?.(open);
    if (destroyed || revision !== currentRevision) {
      return;
    }
    for (const listener of Array.from(listeners)) {
      listener(open);
    }
  };
  return {
    isOpen: () => open,
    setOpen,
    toggle: () => setOpen(!open),
    subscribe: (listener: (next: boolean) => void) => {
      if (destroyed) {
        return () => {};
      }
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    destroy: () => {
      destroyed = true;
      listeners.clear();
    },
  };
}
