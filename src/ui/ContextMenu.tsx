import { type JSX } from "nsh";
import { ContextMenu as BaseContextMenu } from "nsh/base";
import { sailPopupEnding, sailPopupStarting, sailPopupSurface } from "./motion";

export interface ContextMenuProps {
  /** Region that opens the context menu on secondary click (or long press on touch). */
  trigger: JSX.Element;
  /** `MenuItem`, `MenuSeparator`, `MenuGroupLabel`, and `Submenu` children. */
  children?: JSX.Element;
  /** Disables opening the context menu. */
  disabled?: boolean;
  /** Layout classes on the host container. */
  class?: string;
  /** Called when open state changes. */
  onOpenChange?: (event: { open: boolean }) => void;
}

/**
 * Sail NSH ContextMenu wrapping `nsh/base` `ContextMenu`.
 * Shares the unified Sail popup surface and works with Sail `MenuItem`, `MenuSeparator`,
 * and cascading `Submenu`.
 */
export function ContextMenu(props: ContextMenuProps) {
  return (
    <BaseContextMenu
      disabled={props.disabled}
      onOpenChange={(e) => props.onOpenChange?.({ open: e.open })}
      trigger={props.trigger}
      class={props.class}
      popupClass={`min-w-48 max-w-80 py-1.5 ${sailPopupSurface}`}
      popupStartingClass={sailPopupStarting}
      popupEndingClass={sailPopupEnding}
      backdropClass="bg-transparent"
    >
      {props.children}
    </BaseContextMenu>
  );
}
