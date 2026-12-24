import { Text, View, type JSX, type ViewRef } from "nsh";
import { Radio as BaseRadio, RadioGroup as BaseRadioGroup } from "nsh/base";
import { colorMotion, sailFocusRing } from "./motion";

export type RadioSize = "sm" | "md" | "lg";

export interface RadioGroupProps {
  /** Layout direction (default: `"vertical"`). */
  axis?: "horizontal" | "vertical";
  /** Accessible group name. */
  accessibilityLabel?: string;
  /** Marks the group invalid. */
  invalid?: boolean;
  /** Ref to field help/error text. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Radio items. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH RadioGroup wrapping `nsh/base` `RadioGroup`.
 * Owns arrow-key navigation and single Tab stop behavior.
 */
export function RadioGroup(props: RadioGroupProps) {
  const axis = () => props.axis ?? "vertical";
  return (
    <BaseRadioGroup
      axis={axis()}
      invalid={props.invalid}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
      class={`${axis() === "horizontal" ? "flex-row flex-wrap gap-4" : "gap-2.5"} ${
        props.class ?? ""
      }`}
    >
      {props.children}
    </BaseRadioGroup>
  );
}

export interface RadioProps {
  /** Whether this radio option is selected. */
  checked?: boolean;
  /** Disables selection. */
  disabled?: boolean;
  /** Marks invalid. */
  invalid?: boolean;
  /** Size tier (`sm`, `md` default, `lg`). */
  size?: RadioSize;
  /** Sail presentation style (`default` or bordered `card`). */
  variant?: "default" | "card";
  /** Visible option label. */
  label?: string;
  /** Optional secondary description line (recommended in `card` variant). */
  description?: string;
  /** Custom children. */
  children?: JSX.Element;
  /** Accessible label override. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when selected. */
  onChange?: (event: { checked: boolean }) => void;
}

const OUTER_SIZE: Record<RadioSize, string> = {
  sm: "size-4",
  md: "size-4",
  lg: "size-5",
};

const DOT_SIZE: Record<RadioSize, string> = {
  sm: "size-1.5",
  md: "size-1.5",
  lg: "size-2.5",
};

const LABEL_TEXT: Record<RadioSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
  lg: "text-base leading-6",
};

/**
 * Sail NSH Radio option wrapping `nsh/base` `Radio`.
 */
export function Radio(props: RadioProps) {
  const size = () => props.size ?? "md";
  const variant = () => props.variant ?? "default";

  const cardClass = () =>
    variant() === "card"
      ? `rounded-(--radius) border px-3 py-2.5 ${
          props.disabled
            ? "border-border bg-surface-subtle"
            : props.checked
              ? "border-primary bg-primary-light/40"
              : "border-border-strong bg-card hover:border-primary"
        }`
      : "";

  return (
    <BaseRadio
      checked={props.checked}
      disabled={props.disabled}
      invalid={props.invalid}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      testID={props.testID}
      onChange={props.onChange}
      class={`group self-start flex-row items-center gap-2 ${cardClass()} ${colorMotion} ${sailFocusRing} ${
        props.class ?? ""
      }`}
    >
      <View
        class={`items-center justify-center rounded-(--radius-full) border ${OUTER_SIZE[size()]} ${
          props.disabled
            ? props.checked
              ? "border-border bg-surface-active"
              : "border-border bg-surface-subtle"
            : props.checked
              ? "border-primary bg-primary group-hover:border-primary-hover group-hover:bg-primary-hover"
              : props.invalid
                ? "border-destructive bg-card"
                : "border-border-strong bg-card group-hover:border-primary"
        } ${colorMotion}`}
      >
        <If when={props.checked}>
          <View class={`rounded-(--radius-full) bg-primary-foreground ${DOT_SIZE[size()]}`} />
        </If>
      </View>
      <If when={props.label !== undefined || props.description !== undefined}>
        <View class="gap-0.5">
          <If when={props.label !== undefined}>
            <Text
              class={`${LABEL_TEXT[size()]} ${
                props.disabled ? "text-text-disabled" : "text-foreground"
              }`}
            >
              {props.label}
            </Text>
          </If>
          <If when={props.description !== undefined}>
            <Text class="text-xs leading-4 text-text-tertiary">{props.description}</Text>
          </If>
        </View>
      </If>
      {props.children}
    </BaseRadio>
  );
}
