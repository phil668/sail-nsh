import { type JSX, type ViewRef } from "nsh";
import { NumberInput as BaseNumberInput, type NumberInputRef } from "nsh/base";
import { Icon } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import type { InputSize } from "./Input";

export interface InputNumberProps {
  /** Controlled numeric value. */
  value?: number | null;
  /** Initial uncontrolled value. */
  defaultValue?: number | null;
  /** Minimum allowed number. */
  min?: number;
  /** Maximum allowed number. */
  max?: number;
  /** Step increment/decrement amount (default: `1`). */
  step?: number;
  /** Placeholder text when empty. */
  placeholder?: string;
  /** Size tier aligned with Sail Button/Input (`sm` 24pt, `md` 32pt, `lg` 40pt; default: `"md"`). */
  size?: InputSize;
  /** Marks field invalid. */
  invalid?: boolean;
  /** Disables editing and stepper controls. */
  disabled?: boolean;
  /** Read-only numeric field. */
  readonly?: boolean;
  /** Place increment/decrement controls on the right side (default: `true`). */
  controlsRight?: boolean;
  /** Optional prefix slot (e.g. currency symbol). */
  prefix?: JSX.Element;
  /** Optional suffix slot (e.g. unit). */
  suffix?: JSX.Element;
  /** Accessible name. */
  accessibilityLabel?: string;
  /** Ref to help/error line. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Imperative ref. */
  ref?: NumberInputRef | ((node: NumberInputRef) => void);
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when the numeric value changes. */
  onChange?: (event: { value: number | null }) => void;
  /** Called on Return key submit. */
  onSubmit?: (event: { value: number | null }) => void;
}

const SIZE_HEIGHT: Record<InputSize, string> = {
  sm: "min-h-6",
  md: "min-h-8",
  lg: "min-h-10",
};

const SIZE_INPUT: Record<InputSize, string> = {
  sm: "px-2 text-xs leading-4",
  md: "px-2.5 text-sm leading-5",
  lg: "px-3 text-base leading-6",
};

const SIZE_STEP_BTN: Record<InputSize, string> = {
  sm: "w-6",
  md: "w-7",
  lg: "w-8",
};

/**
 * Sail NSH numeric input with native stepper buttons, wrapping `nsh/base` `NumberInput`.
 */
export function InputNumber(props: InputNumberProps) {
  const size = () => props.size ?? "md";
  const controlsRight = () => props.controlsRight ?? true;

  const frameBorder = () => {
    if (props.disabled) return "border-border-strong bg-surface-subtle";
    if (props.invalid) return "border-destructive bg-card";
    return "border-input bg-card hover:border-foreground focus-within:border-foreground";
  };

  return (
    <BaseNumberInput
      ref={props.ref}
      value={props.value}
      defaultValue={props.defaultValue}
      min={props.min}
      max={props.max}
      step={props.step ?? 1}
      placeholder={props.placeholder}
      disabled={props.disabled}
      readonly={props.readonly}
      controlsRight={controlsRight()}
      prefix={props.prefix}
      suffix={props.suffix}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
      testID={props.testID}
      onChange={props.onChange}
      onSubmit={props.onSubmit}
      class={`w-full flex-row items-center overflow-hidden rounded-(--radius) border ${SIZE_HEIGHT[size()]} ${frameBorder()} ${colorMotion} ${
        props.class ?? ""
      }`}
      inputClass={`flex-1 bg-transparent tabular-nums ${SIZE_INPUT[size()]} ${
        props.disabled ? "text-text-disabled" : "text-foreground"
      } placeholder:text-text-tertiary`}
      controlsClass="self-stretch flex-row items-stretch border-l border-border"
      decrementButtonClass={`self-stretch items-center justify-center ${SIZE_STEP_BTN[size()]} hover:bg-surface-hover active:bg-surface-active disabled:opacity-40 ${colorMotion} ${sailFocusRing}`}
      incrementButtonClass={`self-stretch items-center justify-center border-l border-border ${SIZE_STEP_BTN[size()]} hover:bg-surface-hover active:bg-surface-active disabled:opacity-40 ${colorMotion} ${sailFocusRing}`}
      decrementButton={
        <Icon name="minus" size="xs" tone={props.disabled ? "disabled" : "secondary"} />
      }
      incrementButton={
        <Icon name="plus" size="xs" tone={props.disabled ? "disabled" : "secondary"} />
      }
    />
  );
}
