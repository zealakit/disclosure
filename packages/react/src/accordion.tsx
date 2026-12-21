"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

import {
  AccordionContext,
  AccordionItemContext,
  useAccordionContext,
  useAccordionItemContext,
} from "./accordion-context.js";
import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionMultipleProps,
  AccordionProps,
  AccordionSingleProps,
  AccordionTriggerProps,
} from "./accordion-types.js";

import {
  ensureCollapsibleStyles,
  getAnimationStyle,
  isItemOpen as readItemOpen,
  nextMultipleValue,
  nextSingleValue,
  nextTriggerIndex,
  normalizeAnimationConfig,
} from "@zealakit/disclosure";

import { usePresence } from "./use-presence.js";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const EMPTY_MULTIPLE_VALUE: string[] = [];

export type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionMultipleProps,
  AccordionProps,
  AccordionSingleProps,
  AccordionTriggerProps,
  AnimationConfig,
  AnimationEasing,
  AnimationSetting,
  AnimationTimingFunction,
  ResolvedAnimationConfig,
} from "./accordion-types.js";

function AccordionRoot(props: AccordionProps) {
  const type = props.type ?? "single";
  const animation = normalizeAnimationConfig(props.animation);
  const disabled = props.disabled ?? false;
  const collapsible =
    type === "single"
      ? ((props as AccordionSingleProps).collapsible ?? false)
      : false;

  const [uncontrolledSingle, setUncontrolledSingle] = useState<string | null>(
    () =>
      type === "single"
        ? ((props as AccordionSingleProps).defaultValue ?? null)
        : null,
  );
  const [uncontrolledMultiple, setUncontrolledMultiple] = useState<string[]>(
    () =>
      type === "multiple"
        ? [...((props as AccordionMultipleProps).defaultValue ?? [])]
        : [],
  );

  const triggersRef = useRef(new Map<string, HTMLButtonElement>());

  const singleProps = props as AccordionSingleProps;
  const multipleProps = props as AccordionMultipleProps;

  const isSingleControlled =
    type === "single" && singleProps.value !== undefined;
  const isMultipleControlled =
    type === "multiple" && multipleProps.value !== undefined;

  const singleValue = isSingleControlled
    ? (singleProps.value ?? null)
    : uncontrolledSingle;
  const multipleValue = isMultipleControlled
    ? (multipleProps.value ?? EMPTY_MULTIPLE_VALUE)
    : uncontrolledMultiple;

  const isItemOpen = useCallback(
    (itemValue: string) =>
      readItemOpen(type, singleValue, multipleValue, itemValue),
    [type, multipleValue, singleValue],
  );

  const latestRef = useRef({
    disabled,
    type,
    multipleValue,
    singleValue,
    collapsible,
    isMultipleControlled,
    isSingleControlled,
    onMultipleChange: multipleProps.onValueChange,
    onSingleChange: singleProps.onValueChange,
  });
  useIsomorphicLayoutEffect(() => {
    latestRef.current = {
      disabled,
      type,
      multipleValue,
      singleValue,
      collapsible,
      isMultipleControlled,
      isSingleControlled,
      onMultipleChange: multipleProps.onValueChange,
      onSingleChange: singleProps.onValueChange,
    };
  });

  const toggleItem = useCallback((itemValue: string) => {
    const current = latestRef.current;
    if (current.disabled) {
      return;
    }

    if (current.type === "multiple") {
      const next = nextMultipleValue(current.multipleValue, itemValue);
      if (!current.isMultipleControlled) {
        setUncontrolledMultiple(next);
      }
      current.onMultipleChange?.(next);
      return;
    }

    const next = nextSingleValue(
      current.singleValue,
      itemValue,
      current.collapsible,
    );
    if (next === current.singleValue) {
      return;
    }
    if (!current.isSingleControlled) {
      setUncontrolledSingle(next);
    }
    current.onSingleChange?.(next);
  }, []);

  const registerTrigger = useCallback(
    (itemValue: string, node: HTMLButtonElement | null) => {
      if (node) {
        triggersRef.current.set(itemValue, node);
      } else {
        triggersRef.current.delete(itemValue);
      }
    },
    [],
  );

  const getEnabledTriggerValues = useCallback(() => {
    return Array.from(triggersRef.current.entries())
      .filter(([, node]) => !node.disabled)
      .sort(([, a], [, b]) => {
        if (a === b) return 0;
        return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
          ? -1
          : 1;
      })
      .map(([value]) => value);
  }, []);

  const focusTrigger = useCallback((itemValue: string) => {
    triggersRef.current.get(itemValue)?.focus();
  }, []);

  const { enabled, easing, duration, delay } = animation;
  const contextValue = useMemo(
    () => ({
      type,
      animation: { enabled, duration, delay, easing },
      disabled,
      collapsible,
      isItemOpen,
      toggleItem,
      registerTrigger,
      getEnabledTriggerValues,
      focusTrigger,
    }),
    [
      type,
      enabled,
      easing,
      duration,
      delay,
      disabled,
      collapsible,
      isItemOpen,
      toggleItem,
      registerTrigger,
      getEnabledTriggerValues,
      focusTrigger,
    ],
  );

  const {
    type: _type,
    value: _value,
    defaultValue: _defaultValue,
    onValueChange: _onValueChange,
    animation: _animation,
    disabled: _disabled,
    children,
    ...rest
  } = props;
  const { collapsible: _collapsible, ...domProps } = rest as typeof rest & {
    collapsible?: boolean;
  };

  return (
    <AccordionContext.Provider value={contextValue}>
      <div
        {...domProps}
        data-slot="accordion"
        data-orientation="vertical"
        data-disabled={disabled ? "" : undefined}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({
  value,
  disabled: disabledProp,
  children,
  ...props
}: AccordionItemProps) {
  const accordion = useAccordionContext();
  const open = accordion.isItemOpen(value);
  const disabled = Boolean(accordion.disabled || disabledProp);
  const reactId = useId();
  const defaultTriggerId = `accordion-trigger-${reactId}`;
  const defaultContentId = `accordion-content-${reactId}`;
  const [customTriggerId, setCustomTriggerId] = useState<string | undefined>(
    undefined,
  );
  const [customContentId, setCustomContentId] = useState<string | undefined>(
    undefined,
  );
  const triggerId = customTriggerId ?? defaultTriggerId;
  const contentId = customContentId ?? defaultContentId;
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const itemContextValue = useMemo(
    () => ({
      value,
      open,
      disabled,
      contentId,
      triggerId,
      triggerRef,
      setContentId: setCustomContentId,
      setTriggerId: setCustomTriggerId,
    }),
    [value, open, disabled, contentId, triggerId],
  );

  return (
    <AccordionItemContext.Provider value={itemContextValue}>
      <div
        {...props}
        data-slot="accordion-item"
        data-state={open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

function AccordionTrigger({
  disabled: disabledProp,
  onClick,
  onKeyDown,
  children,
  ...props
}: AccordionTriggerProps) {
  const accordion = useAccordionContext();
  const item = useAccordionItemContext();
  const disabled = disabledProp ?? item.disabled;

  useIsomorphicLayoutEffect(() => {
    item.setTriggerId(props.id);
    return () => item.setTriggerId(undefined);
  }, [props.id, item.setTriggerId]);

  const { registerTrigger } = accordion;
  const setTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      item.triggerRef.current = node;
      registerTrigger(item.value, disabled ? null : node);
    },
    [registerTrigger, item.triggerRef, item.value, disabled],
  );

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) {
      return;
    }
    accordion.toggleItem(item.value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || disabled) {
      return;
    }

    const enabled = accordion.getEnabledTriggerValues();
    const currentIndex = enabled.indexOf(item.value);
    const target = nextTriggerIndex(event.key, currentIndex, enabled.length);
    const next = target === null ? undefined : enabled[target];
    if (next !== undefined) {
      event.preventDefault();
      accordion.focusTrigger(next);
    }
  };

  return (
    <h3 data-slot="accordion-heading">
      <button
        type="button"
        {...props}
        ref={setTriggerRef}
        id={props.id ?? item.triggerId}
        aria-expanded={item.open}
        aria-controls={item.contentId}
        disabled={disabled}
        data-slot="accordion-trigger"
        data-state={item.open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        {children}
      </button>
    </h3>
  );
}

function AccordionContent({
  forceMount = false,
  children,
  className,
  style,
  id,
  onTransitionEnd,
  ...props
}: AccordionContentProps) {
  const accordion = useAccordionContext();
  const item = useAccordionItemContext();
  const presence = usePresence(item.open, {
    animated: accordion.animation.enabled,
    forceMount,
    duration: accordion.animation.duration,
    delay: accordion.animation.delay,
  });

  useIsomorphicLayoutEffect(() => {
    item.setContentId(id);
    return () => item.setContentId(undefined);
  }, [id, item.setContentId]);

  const contentRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const root = contentRef.current.getRootNode();
    ensureCollapsibleStyles(
      root.nodeType === 9 || (root.nodeType === 11 && "host" in root)
        ? { root: root as Document | ShadowRoot }
        : undefined,
    );
  }, [presence.mounted]);

  useIsomorphicLayoutEffect(() => {
    const node = contentRef.current;
    if (!node) {
      return;
    }
    if (!item.open) {
      node.setAttribute("inert", "");
    } else {
      node.removeAttribute("inert");
    }
  }, [item.open, presence.mounted]);

  if (!presence.mounted) {
    return null;
  }

  const state = presence.present ? "open" : "closed";
  const animationStyle = getAnimationStyle(
    accordion.animation,
  ) as CSSProperties;

  return (
    <section
      ref={contentRef}
      id={id ?? item.contentId}
      aria-labelledby={item.triggerId}
      data-slot="accordion-content"
      data-state={state}
      data-animated={presence.animated ? "" : undefined}
      hidden={!presence.present && !presence.animated}
      style={animationStyle}
      onTransitionEnd={(event) => {
        presence.onTransitionEnd(event);
        onTransitionEnd?.(event);
      }}
    >
      <div
        data-collapsible-content-wrapper=""
        data-state={state}
        className={className}
        style={style}
        {...props}
      >
        {children}
      </div>
    </section>
  );
}

type AccordionComponent = typeof AccordionRoot & {
  Item: typeof AccordionItem;
  Trigger: typeof AccordionTrigger;
  Content: typeof AccordionContent;
};

const Accordion = AccordionRoot as AccordionComponent;
Accordion.Item = AccordionItem;
Accordion.Trigger = AccordionTrigger;
Accordion.Content = AccordionContent;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
