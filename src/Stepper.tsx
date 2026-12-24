import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon } from "./Icon";
import { controlPressMotion, sailFocusRing } from "./motion";
import { isMobileUI, triggerSelectionHaptic } from "./platform";

export type StepperSize = "sm" | "md" | "lg";

export interface StepperProps {
  /** Controlled numeric value. */
  value: number;
  /** Minimum allowed value (default: `0`). */
  min?: number;
  /** Maximum allowed value (default: `999`). */
  max?: number;
  /** Step increment/decrement amount (default: `1`). */
  step?: number;
  /** Size tier (`sm`, `md` default, `lg`). Adapts automatically to touch height on mobile. */
  size?: StepperSize;
  /** Disables both stepper buttons. */
  disabled?: boolean;
  /** Accessible name for the stepper group. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called whenever the numeric value changes. */
  onChange: (value: number) => void;
}

const BTN_DESKTOP: Record<StepperSize, string> = {
  sm: "size-6",
  md: "size-8",
  lg: "size-10",
};

const BTN_MOBILE: Record<StepperSize, string> = {
  sm: "size-9",
  md: "size-11",
  lg: "size-12",
};

const VALUE_WIDTH: Record<StepperSize, string> = {
  sm: "min-w-9 text-xs leading-4",
  md: "min-w-11 text-sm leading-5",
  lg: "min-w-12 text-base leading-6",
};

/**
 * Sail NSH Stepper aligned with Sail Design for Mobile (`Stepper 步进器`).
 * Touch-friendly `− [value] +` counter with min/max clamping, haptic selection feedback,
 * and keyboard-accessible decrement/increment buttons.
 */
export function Stepper(props: StepperProps) {
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 999;
  const step = () => props.step ?? 1;
  const size = () => props.size ?? "md";
  const canDec = () => !props.disabled && props.value > min();
  const canInc = () => !props.disabled && props.value < max();
  const btnSize = () => (isMobileUI() ? BTN_MOBILE : BTN_DESKTOP)[size()];

  const update = (next: number) => {
    const clamped = Math.min(max(), Math.max(min(), next));
    if (clamped !== props.value) {
      triggerSelectionHaptic();
      props.onChange(clamped);
    }
  };

  return (
    <View
      role="group"
      accessibilityLabel={props.accessibilityLabel ?? "Stepper"}
      testID={props.testID}
      class={`self-start flex-row items-center overflow-hidden rounded-(--radius) border border-border bg-card ${
        props.disabled ? "opacity-50" : ""
      } ${props.class ?? ""}`}
    >
      <BaseButton
        disabled={!canDec()}
        accessibilityLabel="Decrease"
        onPress={() => update(props.value - step())}
        class={`items-center justify-center border-r border-border-subtle bg-surface-subtle hover:bg-surface-hover active:bg-surface-active disabled:hover:bg-surface-subtle ${btnSize()} ${controlPressMotion} ${sailFocusRing}`}
      >
        <Icon name="minus" size="sm" tone={canDec() ? "foreground" : "disabled"} />
      </BaseButton>
      <View class="items-center justify-center px-2">
        <Text
          class={`text-center font-medium text-foreground tabular-nums ${VALUE_WIDTH[size()]}`}
        >
          {props.value}
        </Text>
      </View>
      <BaseButton
        disabled={!canInc()}
        accessibilityLabel="Increase"
        onPress={() => update(props.value + step())}
        class={`items-center justify-center border-l border-border-subtle bg-surface-subtle hover:bg-surface-hover active:bg-surface-active disabled:hover:bg-surface-subtle ${btnSize()} ${controlPressMotion} ${sailFocusRing}`}
      >
        <Icon name="plus" size="sm" tone={canInc() ? "foreground" : "disabled"} />
      </BaseButton>
    </View>
  );
}
