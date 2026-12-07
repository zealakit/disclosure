import type { InjectionKey } from "vue";
import type { ResolvedAnimationConfig } from "@zealakit/disclosure";

export type CollapsibleContextValue = {
  open: boolean;
  disabled: boolean;
  animation: ResolvedAnimationConfig;
  contentId: string;
  triggerId: string;
  setOpen: (open: boolean) => void;
  setContentId: (id: string | undefined) => void;
  setTriggerId: (id: string | undefined) => void;
};

export const CollapsibleContextKey: InjectionKey<CollapsibleContextValue> =
  Symbol("zealakit-collapsible");
