export function getCollapsibleTriggerProps(options: {
  readonly open: boolean;
  readonly disabled?: boolean;
  readonly controlsId?: string;
}): Record<string, string | boolean | number | undefined> {
  return {
    type: "button",
    "aria-expanded": options.open,
    ...(options.controlsId !== undefined
      ? { "aria-controls": options.controlsId }
      : {}),
    ...(options.disabled ? { disabled: true, "aria-disabled": true } : {}),
    "data-state": options.open ? "open" : "closed",
    ...(options.disabled ? { "data-disabled": "" } : {}),
  };
}

export function getCollapsibleContentProps(options: {
  readonly id?: string;
  readonly open: boolean;
  readonly present: boolean;
  readonly disabled?: boolean;
}): Record<string, string | boolean | undefined> {
  return {
    ...(options.id !== undefined ? { id: options.id } : {}),
    "data-state": options.open ? "open" : "closed",
    ...(options.disabled ? { "data-disabled": "" } : {}),
    ...(options.present ? {} : { hidden: true }),
  };
}

export function createCollapsibleController(
  options: {
    readonly defaultOpen?: boolean;
    readonly onOpenChange?: (open: boolean) => void;
  } = {},
) {
  let open = options.defaultOpen ?? false;
  const listeners = new Set<(next: boolean) => void>();
  const setOpen = (next: boolean): void => {
    if (next === open) return;
    open = next;
    options.onOpenChange?.(open);
    for (const listener of listeners) {
      listener(open);
    }
  };
  return {
    isOpen: () => open,
    setOpen,
    toggle: () => setOpen(!open),
    subscribe: (listener: (next: boolean) => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
