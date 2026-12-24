import { Text, View, type JSX } from "nsh";
import {
  Tab as BaseTab,
  Tabs as BaseTabs,
  Toggle as BaseToggle,
  ToggleGroup as BaseToggleGroup,
} from "nsh/base";
import { Icon, type IconName } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export type TabsVariant = "line" | "pill";
export type TabsSize = "md" | "lg";

export interface TabsProps {
  /** Visual style: Sail underline `"line"` (default) or surface `"pill"`. */
  variant?: TabsVariant;
  /** Accessible name for the tab list. */
  accessibilityLabel?: string;
  /** `<Tab>` children. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH Tabs wrapping `nsh/base` `Tabs`.
 * Uses NSH's native sliding indicator (`indicatorClass`) with zero manual measurement.
 */
export function Tabs(props: TabsProps) {
  const variant = () => props.variant ?? "line";

  return (
    <BaseTabs
      accessibilityLabel={props.accessibilityLabel}
      class={
        variant() === "pill"
          ? `flex-row items-center gap-1 rounded-(--radius) bg-surface-subtle p-1 self-start ${props.class ?? ""}`
          : `w-full flex-row items-center border-b border-border ${props.class ?? ""}`
      }
      indicatorClass={
        variant() === "pill"
          ? "rounded-(--radius) bg-card shadow-xs transition-all duration-200 ease-in-out motion-reduce:transition-none"
          : "bottom-0 h-0.5 bg-primary transition-all duration-200 ease-in-out motion-reduce:transition-none"
      }
    >
      {props.children}
    </BaseTabs>
  );
}

export interface TabProps {
  /** Tab label text. */
  label: string;
  /** Whether this tab is currently active. */
  selected?: boolean;
  /** Disables selection. */
  disabled?: boolean;
  /** Size tier (`md` 40pt default, `lg` 48pt). */
  size?: TabsSize;
  /** Optional leading icon. */
  icon?: IconName;
  /** Optional compact badge count or text. */
  badge?: string;
  /** Accessible name override (defaults to `label`). */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Called when selected. */
  onPress?: () => void;
}

const TAB_SIZE: Record<TabsSize, string> = {
  md: "min-h-9 px-3 py-2",
  lg: "min-h-11 px-4 py-2.5",
};

/**
 * Sail NSH Tab item wrapping `nsh/base` `Tab`.
 */
export function Tab(props: TabProps) {
  const size = () => props.size ?? "md";
  return (
    <BaseTab
      selected={props.selected}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      accessibilityDescription={props.badge !== undefined ? props.badge : undefined}
      testID={props.testID}
      onPress={props.onPress}
      class={`group flex-row items-center gap-1.5 rounded-(--radius) ${TAB_SIZE[size()]} hover:bg-surface-hover/70 disabled:hover:bg-transparent ${colorMotion} ${sailFocusRing}`}
    >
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
        class={`${size() === "lg" ? "text-base leading-6" : "text-sm leading-5"} ${
          props.disabled
            ? "text-text-disabled"
            : props.selected
              ? "font-medium text-primary"
              : "text-foreground"
        }`}
      >
        {props.label}
      </Text>
      <If when={props.badge !== undefined}>
        <View class="rounded-(--radius-full) bg-surface-subtle px-1.5 py-0.5">
          <Text class="text-xs leading-3 text-text-secondary tabular-nums">{props.badge}</Text>
        </View>
      </If>
    </BaseTab>
  );
}

export interface SegmentedOption {
  /** Option identifier. */
  value: string;
  /** Visible option label. */
  label: string;
  /** Optional icon. */
  icon?: IconName;
  /** Disables this option. */
  disabled?: boolean;
}

export interface SegmentedControlProps {
  /** Mutually exclusive options. */
  options: SegmentedOption[];
  /** Currently selected value. */
  value: string;
  /** Size tier (`sm` 24pt, `md` 32pt default). */
  size?: "sm" | "md";
  /** Accessible name for the group. */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when another segment is chosen. */
  onChange: (value: string) => void;
}

/**
 * Sail NSH SegmentedControl wrapping `nsh/base` `ToggleGroup` + `Toggle`.
 * Keeps outer and inner radii concentric (`--radius` inside `--radius-lg` or matching inset).
 */
export function SegmentedControl(props: SegmentedControlProps) {
  const size = () => props.size ?? "md";

  return (
    <BaseToggleGroup
      axis="horizontal"
      accessibilityLabel={props.accessibilityLabel}
      class={`self-start flex-row items-center gap-0.5 rounded-(--radius) border border-border bg-surface-subtle p-0.5 ${
        props.class ?? ""
      }`}
    >
      <Each of={props.options} key={(o) => o.value}>
        {(opt) => {
          const isSelected = () => props.value === opt().value;
          return (
            <BaseToggle
              pressed={isSelected()}
              disabled={opt().disabled}
              accessibilityLabel={opt().label}
              onChange={({ pressed }) => {
                if (pressed) props.onChange(opt().value);
              }}
              class={`flex-row items-center justify-center gap-1.5 rounded-(--radius-micro) ${
                size() === "sm" ? "min-h-6 px-2.5" : "min-h-7 px-3"
              } ${
                isSelected()
                  ? "bg-card shadow-xs"
                  : "bg-transparent hover:bg-surface-hover/80"
              } disabled:opacity-40 ${colorMotion} ${sailFocusRing}`}
            >
              <If when={opt().icon}>
                {(name) => (
                  <Icon
                    name={name()}
                    size="sm"
                    tone={isSelected() ? "foreground" : "secondary"}
                  />
                )}
              </If>
              <Text
                class={`${size() === "sm" ? "text-xs leading-4" : "text-sm leading-5"} ${
                  isSelected() ? "font-medium text-foreground" : "text-text-secondary"
                }`}
              >
                {opt().label}
              </Text>
            </BaseToggle>
          );
        }}
      </Each>
    </BaseToggleGroup>
  );
}
