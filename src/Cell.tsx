import { Text, View, type JSX } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import { triggerSelectionHaptic } from "./platform";

export interface CellProps {
  /** Primary row label. */
  title: string;
  /** Optional secondary description below the title. */
  description?: string;
  /** Optional trailing text value (e.g. current selection or metadata). */
  value?: string;
  /** Optional leading icon. */
  icon?: IconName;
  /** Custom trailing slot (e.g. `<Switch />`, `<Tag />`, or `<Badge />`). */
  extra?: JSX.Element;
  /** Displays a trailing disclosure chevron (`arrow-right`). */
  arrow?: boolean;
  /** Renders the row as an interactive button (also enabled automatically when `onPress` is provided). */
  clickable?: boolean;
  /** Marks title as destructive (`text-destructive`). */
  destructive?: boolean;
  /** Disables interaction and dims text. */
  disabled?: boolean;
  /** Draws bottom inset hairline separator (default: `true`). */
  bordered?: boolean;
  /** Accessible name override. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Invoked when an interactive cell is pressed. */
  onPress?: () => void;
}

/**
 * Sail NSH Mobile Cell aligned with Sail Design for Mobile (`Cell 单元格`).
 * Enforces touch-friendly 48pt minimum height, leading icon lane, trailing value/control slot,
 * and quiet press wash without scaling.
 */
export function Cell(props: CellProps) {
  const interactive = () => Boolean(props.clickable || props.onPress);
  const bordered = () => props.bordered ?? true;

  const content = (
    <View class="w-full flex-row items-center justify-between gap-3">
      <View class="flex-1 flex-row items-center gap-3">
        <If when={props.icon}>
          {(name) => (
            <View class="w-5 items-center justify-center">
              <Icon
                name={name()}
                size="md"
                tone={
                  props.disabled
                    ? "disabled"
                    : props.destructive
                      ? "destructive"
                      : "secondary"
                }
              />
            </View>
          )}
        </If>
        <View class="flex-1 gap-0.5">
          <Text
            class={`text-sm leading-5 font-medium ${
              props.disabled
                ? "text-text-disabled"
                : props.destructive
                  ? "text-destructive"
                  : "text-foreground"
            }`}
          >
            {props.title}
          </Text>
          <If when={props.description !== undefined}>
            <Text class="text-xs leading-4 text-text-tertiary">{props.description}</Text>
          </If>
        </View>
      </View>

      <View class="flex-row items-center gap-2">
        <If when={props.value !== undefined}>
          <Text
            class={`text-sm leading-5 ${
              props.disabled ? "text-text-disabled" : "text-text-secondary"
            }`}
          >
            {props.value}
          </Text>
        </If>
        {props.extra}
        <If when={props.arrow}>
          <Icon
            name="arrow-right"
            size="sm"
            tone={props.disabled ? "disabled" : "tertiary"}
          />
        </If>
      </View>
    </View>
  );

  const dividerClass = () => (bordered() ? "border-b border-border-subtle" : "");

  return (
    <If
      when={interactive()}
      else={
        <View
          testID={props.testID}
          class={`min-h-12 w-full justify-center bg-card px-4 py-3 ${dividerClass()} ${
            props.class ?? ""
          }`}
        >
          {content}
        </View>
      }
    >
      <BaseButton
        disabled={props.disabled}
        accessibilityLabel={
          props.accessibilityLabel ??
          (props.value ? `${props.title}, ${props.value}` : props.title)
        }
        testID={props.testID}
        onPress={() => {
          triggerSelectionHaptic();
          props.onPress?.();
        }}
        class={`min-h-12 w-full justify-center bg-card px-4 py-3 hover:bg-surface-hover active:bg-surface-active disabled:hover:bg-card ${dividerClass()} ${colorMotion} ${sailFocusRing} ${
          props.class ?? ""
        }`}
      >
        {content}
      </BaseButton>
    </If>
  );
}

export interface CellGroupProps {
  /** Optional section header above the group. */
  title?: string;
  /** Optional explanatory footer below the group. */
  footer?: string;
  /** Inset rounded card presentation (default: `true`). */
  inset?: boolean;
  /** `<Cell>` children. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Grouped container for Sail Mobile `<Cell>` rows.
 */
export function CellGroup(props: CellGroupProps) {
  const inset = () => props.inset ?? true;

  return (
    <View class={`w-full gap-1.5 ${props.class ?? ""}`}>
      <If when={props.title !== undefined}>
        <Text class="px-1 text-xs leading-4 font-medium text-text-tertiary">{props.title}</Text>
      </If>
      <View
        class={`w-full overflow-hidden bg-card ${
          inset()
            ? "rounded-(--radius-lg) border border-border-subtle"
            : "border-y border-border-subtle"
        }`}
      >
        {props.children}
      </View>
      <If when={props.footer !== undefined}>
        <Text class="px-1 text-xs leading-4 text-text-tertiary">{props.footer}</Text>
      </If>
    </View>
  );
}
