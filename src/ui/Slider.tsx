import { Text, View, type ViewRef } from "nsh";
import { Slider as BaseSlider, type SliderValue } from "nsh/base";
import { colorMotion, sailFocusRing } from "./motion";

export type { SliderValue };

export interface SliderProps {
  /** Controlled value (number for single thumb, `[start, end]` for range). */
  value?: SliderValue;
  /** Initial uncontrolled value. */
  defaultValue?: SliderValue;
  /** Minimum value (default: `0`). */
  min?: number;
  /** Maximum value (default: `100`). */
  max?: number;
  /** Step increment (default: `1`). */
  step?: number;
  /** Optional label rendered above the track. */
  label?: string;
  /** Optional unit suffix shown beside the numeric readout (e.g. `"%"`, `"pt"`). */
  unit?: string;
  /** Show live numeric readout beside `label` (default: `true` when `label` is set). */
  showValue?: boolean;
  /** Disables dragging and keyboard stepping. */
  disabled?: boolean;
  /** Accessible label override. */
  accessibilityLabel?: string;
  /** Ref to help/error text. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called continuously as the thumb moves. */
  onChange?: (event: { value: SliderValue }) => void;
  /** Called when the user releases the thumb. */
  onChangeEnd?: (event: { value: SliderValue }) => void;
}

function formatSliderValue(value: SliderValue | undefined, unit?: string): string {
  if (value === undefined) return "";
  const suffix = unit ?? "";
  if (Array.isArray(value)) return `${value[0]}${suffix} – ${value[1]}${suffix}`;
  return `${value}${suffix}`;
}

/**
 * Sail NSH Slider wrapping `nsh/base` `Slider`.
 * Follows 1:1 pointer tracking natively on the UI thread with Sail brand range fill.
 */
export function Slider(props: SliderProps) {
  const showValue = () => (props.showValue ?? true) && props.value !== undefined;

  return (
    <View class={`w-full gap-2 ${props.class ?? ""}`}>
      <If when={props.label !== undefined || showValue()}>
        <View class="flex-row items-center justify-between gap-2">
          <If when={props.label !== undefined} else={<View />}>
            <Text
              class={`text-xs leading-4 font-medium ${
                props.disabled ? "text-text-disabled" : "text-foreground"
              }`}
            >
              {props.label}
            </Text>
          </If>
          <If when={showValue()}>
            <Text class="text-xs leading-4 text-text-secondary tabular-nums">
              {formatSliderValue(props.value, props.unit)}
            </Text>
          </If>
        </View>
      </If>

      <BaseSlider
        value={props.value}
        defaultValue={props.defaultValue}
        min={props.min ?? 0}
        max={props.max ?? 100}
        step={props.step ?? 1}
        disabled={props.disabled}
        accessibilityLabel={props.accessibilityLabel ?? props.label ?? "Slider"}
        accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
        testID={props.testID}
        onChange={props.onChange}
        onChangeEnd={props.onChangeEnd}
        class="h-5 w-full justify-center"
        trackClass="h-1.5 w-full rounded-(--radius-full) bg-surface-active"
        rangeClass={`h-full rounded-(--radius-full) ${
          props.disabled ? "bg-text-disabled" : "bg-primary"
        }`}
        thumbClass={`size-4 rounded-(--radius-full) border-2 ${
          props.disabled
            ? "border-text-disabled bg-surface-subtle"
            : "border-primary bg-card hover:scale-110 active:scale-105"
        } shadow-sm ${colorMotion} ${sailFocusRing}`}
      />
    </View>
  );
}
