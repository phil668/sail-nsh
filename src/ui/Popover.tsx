import { Text, View, type JSX } from "nsh";
import { Popover as BasePopover, type Align, type Placement } from "nsh/base";
import { sailPopupEnding, sailPopupStarting, sailPopupSurface } from "./motion";

export interface PopoverProps {
  /** Controlled open state. */
  open?: boolean;
  /** Default open state when uncontrolled. */
  defaultOpen?: boolean;
  /** Placement relative to trigger (default: `"bottom"`). */
  placement?: Placement;
  /** Alignment along trigger edge (default: `"start"`). */
  align?: Align;
  /** Optional header title inside the popover card. */
  title?: string;
  /** Trigger element anchoring the popover. */
  trigger: JSX.Element;
  /** Popover body content. */
  children?: JSX.Element;
  /** Layout classes on the popover host. */
  class?: string;
  /** Called when open state changes. */
  onOpenChange?: (event: { open: boolean }) => void;
}

/**
 * Sail NSH anchored Popover wrapping `nsh/base` `Popover`.
 * Uses the unified Sail popup surface and grow-from-trigger animation.
 */
export function Popover(props: PopoverProps) {
  return (
    <BasePopover
      open={props.open}
      defaultOpen={props.defaultOpen}
      placement={props.placement ?? "bottom"}
      align={props.align ?? "start"}
      offset={6}
      onOpenChange={(e) => props.onOpenChange?.({ open: e.open })}
      trigger={props.trigger}
      class={props.class}
      popupClass={`min-w-56 max-w-80 p-3.5 gap-2 ${sailPopupSurface}`}
      popupStartingClass={sailPopupStarting}
      popupEndingClass={sailPopupEnding}
    >
      <If when={props.title !== undefined}>
        <Text class="text-sm leading-5 font-medium text-popover-foreground">{props.title}</Text>
      </If>
      {props.children}
    </BasePopover>
  );
}
