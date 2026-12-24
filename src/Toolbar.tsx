import { type JSX } from "nsh";
import {
  Toolbar as BaseToolbar,
  ToolbarGroup as BaseToolbarGroup,
  ToolbarSeparator as BaseToolbarSeparator,
  type Axis,
} from "nsh/base";

export interface ToolbarProps {
  /** Toolbar layout axis (`"horizontal"` default or `"vertical"`). */
  axis?: Axis;
  /** Disables all controls inside the toolbar. */
  disabled?: boolean;
  /** Accessible toolbar name. */
  accessibilityLabel?: string;
  /** Toolbar buttons, groups, and separators. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH desktop Toolbar wrapping `nsh/base` `Toolbar` with arrow-key roving focus.
 */
export function Toolbar(props: ToolbarProps) {
  const axis = () => props.axis ?? "horizontal";
  return (
    <BaseToolbar
      axis={axis()}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? "Toolbar"}
      class={`${
        axis() === "horizontal" ? "flex-row items-center" : "items-center"
      } gap-1.5 rounded-(--radius) border border-border-subtle bg-surface-subtle p-1.5 ${
        props.class ?? ""
      }`}
    >
      {props.children}
    </BaseToolbar>
  );
}

export interface ToolbarGroupProps {
  /** Accessible label for this command group. */
  accessibilityLabel?: string;
  /** Disables all controls in this group. */
  disabled?: boolean;
  /** Grouped toolbar controls. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

/** Groups related toolbar controls together. */
export function ToolbarGroup(props: ToolbarGroupProps) {
  return (
    <BaseToolbarGroup
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel}
      class={`flex-row items-center gap-1 ${props.class ?? ""}`}
    >
      {props.children}
    </BaseToolbarGroup>
  );
}

/** Hairline vertical separator between toolbar groups. */
export function ToolbarSeparator(props: { class?: string }) {
  return (
    <BaseToolbarSeparator
      class={`mx-1 h-5 w-px bg-border ${props.class ?? ""}`}
    />
  );
}
