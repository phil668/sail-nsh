import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export interface NavItemProps {
  /** Visible item label. */
  label: string;
  /** Optional leading icon. */
  icon?: IconName;
  /** Optional trailing metadata (count or shortcut). */
  trailing?: string;
  /** Whether this navigation destination is active. */
  selected?: boolean;
  /** Disables activation. */
  disabled?: boolean;
  /** Accessible name override (defaults to `label`). */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when activated by pointer or keyboard. */
  onPress?: () => void;
}

/**
 * Sail NSH sidebar navigation row wrapping `nsh/base` `Button`.
 * Uses surface wash on hover and deepen on press (without scaling), plus a subtle
 * leading brand bar when selected so active state is clear in both light and dark themes.
 */
export function NavItem(props: NavItemProps) {
  return (
    <BaseButton
      selected={props.selected}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      testID={props.testID}
      onPress={props.onPress}
      class={`w-full min-h-7 flex-row items-center justify-between gap-2 rounded-(--radius) px-2 py-1 ${
        props.selected
          ? "bg-sidebar-accent"
          : "bg-transparent hover:bg-sidebar-accent/70 active:bg-surface-active"
      } disabled:opacity-40 disabled:hover:bg-transparent ${colorMotion} ${sailFocusRing} ${
        props.class ?? ""
      }`}
    >
      <View class="min-w-0 flex-1 flex-row items-center gap-2">
        <View
          class={`h-3.5 w-0.5 rounded-(--radius-full) ${
            props.selected ? "bg-primary" : "bg-transparent"
          } ${colorMotion}`}
        />
        <If when={props.icon}>
          {(name) => (
            <Icon
              name={name()}
              size="sm"
              tone={props.disabled ? "disabled" : props.selected ? "primary" : "secondary"}
            />
          )}
        </If>
        <Text
          class={`flex-1 truncate text-sm leading-5 ${
            props.disabled
              ? "text-text-disabled"
              : props.selected
                ? "font-medium text-sidebar-foreground"
                : "text-text-secondary"
          }`}
        >
          {props.label}
        </Text>
      </View>
      <If when={props.trailing !== undefined}>
        <Text class="font-mono text-xs leading-4 text-text-tertiary tabular-nums">
          {props.trailing}
        </Text>
      </If>
    </BaseButton>
  );
}
