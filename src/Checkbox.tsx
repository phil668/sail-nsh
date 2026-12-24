import { Text, type JSX, type ViewRef } from "nsh";
import { Checkbox as BaseCheckbox } from "nsh/base";
import { Icon, type IconSize } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps {
  /** Whether the checkbox is checked. */
  checked?: boolean;
  /** Partial / mixed selection state. */
  indeterminate?: boolean;
  /** Disables interaction. */
  disabled?: boolean;
  /** Marks invalid for form validation. */
  invalid?: boolean;
  /** Size tier (`sm` 16pt box, `md` 16pt box, `lg` 20pt box; default: `"md"`). */
  size?: CheckboxSize;
  /** Card-bordered checkbox layout from Sail Design for Web. */
  variant?: "default" | "card";
  /** Visible label text. */
  label?: string;
  /** Optional custom label children. */
  children?: JSX.Element;
  /** Accessible label override. */
  accessibilityLabel?: string;
  /** Ref to field help/error text. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when toggled. */
  onChange?: (event: { checked: boolean }) => void;
}

const BOX_SIZE: Record<CheckboxSize, string> = {
  sm: "size-4 rounded-(--radius)",
  md: "size-4 rounded-(--radius)",
  lg: "size-5 rounded-(--radius)",
};

const LABEL_SIZE: Record<CheckboxSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
  lg: "text-base leading-6",
};

const ICON_SIZE: Record<CheckboxSize, IconSize> = {
  sm: "xs",
  md: "xs",
  lg: "sm",
};

/**
 * Sail NSH Checkbox wrapping `nsh/base` `Checkbox`.
 * Uses SVG check/minus icons and Sail brand fill tokens.
 */
export function Checkbox(props: CheckboxProps) {
  const size = () => props.size ?? "md";
  const variant = () => props.variant ?? "default";
  const isActive = () => Boolean(props.checked || props.indeterminate);

  const cardClass = () =>
    variant() === "card"
      ? `rounded-(--radius) border px-3 py-2.5 ${
          props.disabled
            ? "border-border bg-surface-subtle"
            : isActive()
              ? "border-primary bg-primary-light/40"
              : "border-border-strong bg-card hover:border-primary"
        }`
      : "";

  return (
    <BaseCheckbox
      checked={props.checked}
      indeterminate={props.indeterminate}
      disabled={props.disabled}
      invalid={props.invalid}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
      testID={props.testID}
      onChange={props.onChange}
      class={`self-start flex-row items-center gap-2 ${cardClass()} ${colorMotion} ${sailFocusRing} ${
        props.class ?? ""
      }`}
      indicatorClass={`items-center justify-center border ${BOX_SIZE[size()]} ${
        props.invalid
          ? "border-destructive bg-card"
          : "border-border-strong bg-card hover:border-primary"
      } checked:border-primary checked:bg-primary checked:hover:border-primary-hover checked:hover:bg-primary-hover indeterminate:border-primary indeterminate:bg-primary disabled:border-border disabled:bg-surface-subtle ${colorMotion}`}
      indicator={
        <If when={isActive()}>
          <Icon
            name={props.indeterminate ? "minus" : "check"}
            size={ICON_SIZE[size()]}
            tone={props.disabled ? "disabled" : "primary-foreground"}
          />
        </If>
      }
    >
      <If when={props.label !== undefined}>
        <Text
          class={`${LABEL_SIZE[size()]} ${
            props.disabled ? "text-text-disabled" : "text-foreground"
          }`}
        >
          {props.label}
        </Text>
      </If>
      {props.children}
    </BaseCheckbox>
  );
}
