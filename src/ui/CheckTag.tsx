import { Text, View, type JSX } from "nsh";
import { Toggle as BaseToggle, ToggleGroup as BaseToggleGroup } from "nsh/base";
import { Icon, type IconName, type IconTone } from "./Icon";
import { colorMotion, controlPressMotion, sailFocusRing } from "./motion";

/** Sail CheckTag visual variants from `_comp-check-tag.scss`. */
export type CheckTagVariant = "filled-light" | "filled" | "outlined";
export type CheckTagSize = "sm" | "md" | "lg";
export type CheckTagShape = "square" | "round";

export interface CheckTagProps {
  /** Visible label text. */
  label: string;
  /** Controlled checked/pressed state. */
  checked?: boolean;
  /** Disables toggling. */
  disabled?: boolean;
  /** Sail appearance style (`filled-light` default, `filled`, `outlined`). */
  variant?: CheckTagVariant;
  /** Size tier (`sm` 20pt, `md` 24pt default, `lg` 32pt). */
  size?: CheckTagSize;
  /** Corner style (`square` `--radius-micro` default, `round` `--radius-full`). */
  shape?: CheckTagShape;
  /** Optional leading icon. */
  icon?: IconName;
  /** Accessible label override. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when toggled. */
  onChange?: (event: { checked: boolean }) => void;
}

const SIZE_BOX: Record<CheckTagSize, string> = {
  sm: "min-h-5 px-2 gap-1",
  md: "min-h-6 px-2.5 gap-1",
  lg: "min-h-8 px-3 gap-1.5",
};

const SIZE_TEXT: Record<CheckTagSize, string> = {
  sm: "text-xs leading-4 font-medium",
  md: "text-xs leading-4 font-medium",
  lg: "text-sm leading-5 font-medium",
};

function surfaceClass(variant: CheckTagVariant, checked: boolean, disabled: boolean): string {
  if (disabled) {
    if (variant === "outlined") return "border border-border bg-card";
    return "bg-surface-subtle";
  }
  switch (variant) {
    case "filled":
      return checked
        ? "bg-primary hover:bg-primary-hover active:bg-primary-active"
        : "bg-surface-active hover:bg-border active:bg-border-strong";
    case "filled-light":
      return checked
        ? "bg-primary-light hover:bg-surface-hover active:bg-surface-active"
        : "bg-surface-hover hover:bg-surface-active active:bg-border";
    case "outlined":
      return checked
        ? "border border-primary bg-card hover:bg-primary-light/60 active:bg-primary-light"
        : "border border-border-strong bg-card hover:bg-surface-subtle active:bg-surface-hover";
  }
}

function labelClass(variant: CheckTagVariant, checked: boolean, disabled: boolean): string {
  if (disabled) return "text-text-disabled";
  if (checked) {
    return variant === "filled" ? "text-primary-foreground" : "text-primary";
  }
  return "text-foreground";
}

function iconTone(variant: CheckTagVariant, checked: boolean, disabled: boolean): IconTone {
  if (disabled) return "disabled";
  if (checked) return variant === "filled" ? "primary-foreground" : "primary";
  return "secondary";
}

/**
 * Sail NSH selectable tag wrapping `nsh/base` `Toggle`.
 */
export function CheckTag(props: CheckTagProps) {
  const variant = () => props.variant ?? "filled-light";
  const size = () => props.size ?? "md";
  const shape = () => props.shape ?? "square";
  const checked = () => Boolean(props.checked);
  const disabled = () => Boolean(props.disabled);

  return (
    <BaseToggle
      pressed={checked()}
      disabled={disabled()}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      testID={props.testID}
      onChange={({ pressed }) => props.onChange?.({ checked: pressed })}
      class={`self-start flex-row items-center justify-center ${SIZE_BOX[size()]} ${
        shape() === "round" ? "rounded-(--radius-full)" : "rounded-(--radius-micro)"
      } ${surfaceClass(variant(), checked(), disabled())} ${controlPressMotion} ${sailFocusRing} ${
        props.class ?? ""
      }`}
    >
      <If when={props.icon}>
        {(name) => (
          <Icon name={name()} size="xs" tone={iconTone(variant(), checked(), disabled())} />
        )}
      </If>
      <Text class={`${SIZE_TEXT[size()]} ${labelClass(variant(), checked(), disabled())}`}>
        {props.label}
      </Text>
    </BaseToggle>
  );
}

export interface CheckTagOption {
  /** Stable option key. */
  value: string;
  /** Visible option label. */
  label: string;
  /** Optional leading icon. */
  icon?: IconName;
  /** Disables this tag. */
  disabled?: boolean;
}

export interface CheckTagGroupProps {
  /** Available selectable tag options. */
  options: CheckTagOption[];
  /** Controlled selected option values. */
  value: string[];
  /** Allow selecting multiple tags (default: `true`; set `false` for single choice). */
  multiple?: boolean;
  /** Visual variant applied to all tags. */
  variant?: CheckTagVariant;
  /** Size tier applied to all tags. */
  size?: CheckTagSize;
  /** Corner shape applied to all tags. */
  shape?: CheckTagShape;
  /** Disables the whole group. */
  disabled?: boolean;
  /** Accessible label for the group. */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called with the updated array of selected values. */
  onChange: (event: { value: string[] }) => void;
}

/**
 * Sail NSH CheckTagGroup wrapping `nsh/base` `ToggleGroup`.
 */
export function CheckTagGroup(props: CheckTagGroupProps) {
  const multiple = () => props.multiple ?? true;

  const toggleValue = (val: string, checked: boolean) => {
    if (multiple()) {
      const next = checked
        ? Array.from(new Set([...props.value, val]))
        : props.value.filter((item) => item !== val);
      props.onChange({ value: next });
      return;
    }
    props.onChange({ value: checked ? [val] : [] });
  };

  return (
    <BaseToggleGroup
      axis="horizontal"
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel}
      class={`flex-row flex-wrap items-center gap-2 ${colorMotion} ${props.class ?? ""}`}
    >
      <Each of={props.options} key={(o) => o.value}>
        {(opt) => (
          <CheckTag
            label={opt().label}
            icon={opt().icon}
            variant={props.variant}
            size={props.size}
            shape={props.shape}
            disabled={Boolean(props.disabled || opt().disabled)}
            checked={props.value.includes(opt().value)}
            onChange={({ checked }) => toggleValue(opt().value, checked)}
          />
        )}
      </Each>
    </BaseToggleGroup>
  );
}
