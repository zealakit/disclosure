export const CONTRACT_VERSION = "1.0.0" as const;

export const REACT_PROP_NAMES = Object.freeze({
  tabindex: "tabIndex",
  readonly: "readOnly",
  class: "className",
  for: "htmlFor",
  autofocus: "autoFocus",
  autocomplete: "autoComplete",
  contenteditable: "contentEditable",
} as const);

export type ReactPropAliasMap = typeof REACT_PROP_NAMES;

type ReactPropKey<K extends string> = K extends keyof ReactPropAliasMap
  ? ReactPropAliasMap[K]
  : K;

export type ReactProps<T extends Record<string, unknown>> = {
  [K in keyof T as K extends string ? ReactPropKey<K> : K]: T[K];
};

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export function toReactProps<T extends Record<string, unknown>>(
  props: T,
): ReactProps<T> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    const mapped = Object.hasOwn(REACT_PROP_NAMES, key)
      ? REACT_PROP_NAMES[key as keyof ReactPropAliasMap]
      : undefined;
    const targetKey = mapped ?? key;
    if (FORBIDDEN_KEYS.has(targetKey)) {
      continue;
    }
    if (mapped !== undefined && Object.hasOwn(props, mapped)) {
      continue;
    }
    Object.defineProperty(out, targetKey, {
      value,
      enumerable: true,
      writable: true,
      configurable: true,
    });
  }
  return out as ReactProps<T>;
}

export const PRIMITIVE_CONTRACT = Object.freeze({
  version: CONTRACT_VERSION,
  reactPropNames: REACT_PROP_NAMES,
  toReactProps,
});
