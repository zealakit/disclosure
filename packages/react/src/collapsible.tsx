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
  type MouseEvent,
} from "react";
import {
  getAnimationStyle,
  normalizeAnimationConfig,
} from "@zealakit/disclosure";
import {
  CollapsibleContext,
  useCollapsibleContext,
} from "./collapsible-context.js";
import { ensureCollapsibleStyles } from "@zealakit/disclosure";
import type {
  CollapsibleContentProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from "./collapsible-types.js";
import { usePresence } from "./use-presence.js";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type {
  CollapsibleContentProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
  AnimationConfig,
  AnimationEasing,
  AnimationSetting,
  AnimationTimingFunction,
  ResolvedAnimationConfig,
} from "./collapsible-types.js";

function CollapsibleRoot({
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  disabled = false,
  animation: animationProp,
  children,
  ...props
}: CollapsibleProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;
  const animation = normalizeAnimationConfig(animationProp);

  const reactId = useId();
  const defaultTriggerId = `collapsible-trigger-${reactId}`;
  const defaultContentId = `collapsible-content-${reactId}`;
  const [customTriggerId, setCustomTriggerId] = useState<string | undefined>(
    undefined,
  );
  const [customContentId, setCustomContentId] = useState<string | undefined>(
    undefined,
  );
  const triggerId = customTriggerId ?? defaultTriggerId;
  const contentId = customContentId ?? defaultContentId;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const { enabled, duration, delay, easing } = animation;
  const contextValue = useMemo(
    () => ({
      open,
      disabled,
      animation: { enabled, duration, delay, easing },
      contentId,
      triggerId,
      setOpen,
      setContentId: setCustomContentId,
      setTriggerId: setCustomTriggerId,
    }),
    [
      open,
      disabled,
      enabled,
      duration,
      delay,
      easing,
      contentId,
      triggerId,
      setOpen,
    ],
  );

  return (
    <CollapsibleContext.Provider value={contextValue}>
      <div
        {...props}
        data-slot="collapsible"
        data-state={open ? "open" : "closed"}
        data-disabled={disabled ? "" : undefined}
      >
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
}

function CollapsibleTrigger({
  disabled: disabledProp,
  onClick,
  children,
  ...props
}: CollapsibleTriggerProps) {
  const {
    open,
    disabled: contextDisabled,
    contentId,
    triggerId,
    setOpen,
    setTriggerId,
  } = useCollapsibleContext();
  const disabled = disabledProp ?? contextDisabled;

  useIsomorphicLayoutEffect(() => {
    setTriggerId(props.id);
    return () => setTriggerId(undefined);
  }, [props.id, setTriggerId]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) {
      return;
    }
    setOpen(!open);
  };

  return (
    <button
      type="button"
      {...props}
      id={props.id ?? triggerId}
      aria-expanded={open}
      aria-controls={contentId}
      disabled={disabled}
      data-slot="collapsible-trigger"
      data-state={open ? "open" : "closed"}
      data-disabled={disabled ? "" : undefined}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

function CollapsibleContent({
  forceMount = false,
  children,
  className,
  style,
  id,
  onTransitionEnd,
  ...props
}: CollapsibleContentProps) {
  const { open, animation, contentId, setContentId } = useCollapsibleContext();
  const presence = usePresence(open, {
    animated: animation.enabled,
    forceMount,
    duration: animation.duration,
    delay: animation.delay,
  });

  useIsomorphicLayoutEffect(() => {
    setContentId(id);
    return () => setContentId(undefined);
  }, [id, setContentId]);

  const contentRef = useRef<HTMLDivElement | null>(null);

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
    if (!open) {
      node.setAttribute("inert", "");
    } else {
      node.removeAttribute("inert");
    }
  }, [open, presence.mounted]);

  if (!presence.mounted) {
    return null;
  }

  const state = presence.present ? "open" : "closed";
  const animationStyle = getAnimationStyle(animation) as CSSProperties;

  return (
    <div
      ref={contentRef}
      id={id ?? contentId}
      data-slot="collapsible-content"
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
    </div>
  );
}

type CollapsibleComponent = typeof CollapsibleRoot & {
  Trigger: typeof CollapsibleTrigger;
  Content: typeof CollapsibleContent;
};

const Collapsible = CollapsibleRoot as CollapsibleComponent;
Collapsible.Trigger = CollapsibleTrigger;
Collapsible.Content = CollapsibleContent;

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  useCollapsibleContext,
};
