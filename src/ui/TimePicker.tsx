import { View, type ViewRef } from "nsh";
import {
  TimeField as BaseTimeField,
  type HourCycle,
  type TimePrecision,
} from "nsh/base";
import { Icon, type IconSize } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import type { InputSize } from "./Input";

export interface TimePickerProps {
  /** Controlled ISO time string (`"09:30"` or `"09:30:15"`). */
  value?: string | null;
  /** Initial uncontrolled time (default `"00:00"`). */
  defaultValue?: string;
  /** Earliest selectable time. */
  min?: string;
  /** Latest selectable time. */
  max?: string;
  /** Smallest editable unit (`"minute"` default or `"second"`). */
  precision?: TimePrecision;
  /** 12- or 24-hour clock (`"h23"` default or `"h12"`). */
  hourCycle?: HourCycle;
  /** Size tier matching Sail Button/Input/Select (`sm` 24pt, `md` 32pt default, `lg` 40pt). */
  size?: InputSize;
  /** Marks field invalid. */
  invalid?: boolean;
  /** Disables keyboard focus and editing. */
  disabled?: boolean;
  /** Accessible name (set automatically by `Field`). */
  accessibilityLabel?: string;
  /** Ref to help/error text. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called whenever a segment changes. */
  onChange?: (event: { value: string }) => void;
}

const SIZE_BOX: Record<InputSize, string> = {
  sm: "min-h-6 px-2 gap-1.5",
  md: "min-h-8 px-2.5 gap-2",
  lg: "min-h-10 px-3 gap-2",
};

const SIZE_TEXT: Record<InputSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
  lg: "text-base leading-6",
};

const SIZE_ICON: Record<InputSize, IconSize> = {
  sm: "sm",
  md: "md",
  lg: "lg",
};

/**
 * Sail NSH TimePicker wrapping `nsh/base` `TimeField`.
 * Supports native segment keyboard editing (arrows, digits, Tab) with Sail tokens.
 */
export function TimePicker(props: TimePickerProps) {
  const size = () => props.size ?? "md";

  const frameBorder = () => {
    if (props.disabled) return "border-border-strong bg-surface-subtle";
    if (props.invalid) return "border-destructive bg-card";
    return "border-input bg-card hover:border-foreground focus-within:border-foreground";
  };

  return (
    <View
      class={`self-start flex-row items-center rounded-(--radius) border ${SIZE_BOX[size()]} ${frameBorder()} ${colorMotion} ${
        props.class ?? ""
      }`}
    >
      <Icon
        name="clock"
        size={SIZE_ICON[size()]}
        tone={props.disabled ? "disabled" : "tertiary"}
      />
      <BaseTimeField
        value={props.value}
        defaultValue={props.defaultValue}
        min={props.min}
        max={props.max}
        precision={props.precision ?? "minute"}
        hourCycle={props.hourCycle ?? "h23"}
        disabled={props.disabled}
        accessibilityLabel={props.accessibilityLabel}
        accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
        testID={props.testID}
        onChange={props.onChange}
        class="flex-row items-center gap-0.5"
        segmentClass={`rounded-(--radius-micro) px-1 py-0.5 tabular-nums ${SIZE_TEXT[size()]} ${
          props.disabled ? "text-text-disabled" : "text-foreground"
        } focus:bg-primary-light focus:text-primary ${colorMotion} ${sailFocusRing}`}
        separatorClass={`${SIZE_TEXT[size()]} text-text-tertiary`}
      />
    </View>
  );
}
