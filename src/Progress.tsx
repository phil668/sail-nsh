import { Text, View } from "nsh";
import { Progress as BaseProgress } from "nsh/base";

export type ProgressTone = "brand" | "success" | "warning" | "danger";
export type ProgressSize = "sm" | "md" | "lg";

export interface ProgressProps {
  /** Completion percentage from `0` to `100`. */
  value?: number;
  /** Unknown duration / indeterminate state. */
  indeterminate?: boolean;
  /** Semantic bar color (default: `"brand"`). */
  tone?: ProgressTone;
  /** Track height (`sm` 4pt, `md` 6pt default, `lg` 10pt). */
  size?: ProgressSize;
  /** Optional leading label shown above the track. */
  label?: string;
  /** Show numeric percentage readout (default: `true` when determinate). */
  showValue?: boolean;
  /** Accessible name override. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
}

const TRACK_HEIGHT: Record<ProgressSize, string> = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2.5",
};

function indicatorToneClass(tone: ProgressTone): string {
  switch (tone) {
    case "brand":
      return "bg-primary";
    case "success":
      return "bg-success";
    case "warning":
      return "bg-warning";
    case "danger":
      return "bg-destructive";
  }
}

/**
 * Sail NSH Progress bar wrapping `nsh/base` `Progress`.
 */
export function Progress(props: ProgressProps) {
  const tone = () => props.tone ?? "brand";
  const size = () => props.size ?? "md";
  const clamped = () => Math.max(0, Math.min(100, Math.round(props.value ?? 0)));
  const showValue = () => (props.showValue ?? true) && !props.indeterminate;

  return (
    <View class={`w-full gap-1.5 ${props.class ?? ""}`}>
      <If when={props.label !== undefined || showValue()}>
        <View class="flex-row items-center justify-between gap-2">
          <If when={props.label !== undefined} else={<View />}>
            <Text class="text-xs leading-4 font-medium text-foreground">{props.label}</Text>
          </If>
          <If when={showValue()}>
            <Text class="text-xs leading-4 text-text-secondary tabular-nums">{clamped()}%</Text>
          </If>
        </View>
      </If>
      <BaseProgress
        value={props.indeterminate ? undefined : clamped()}
        indeterminate={props.indeterminate}
        accessibilityLabel={props.accessibilityLabel ?? props.label ?? "Progress"}
        testID={props.testID}
        class="w-full"
        trackClass={`w-full overflow-hidden rounded-(--radius-full) bg-surface-active ${TRACK_HEIGHT[size()]}`}
        indicatorClass={`h-full rounded-(--radius-full) ${indicatorToneClass(tone())} ${
          props.indeterminate
            ? "w-1/3 animate-pulse motion-reduce:animate-none"
            : "transition-all duration-200 ease-out motion-reduce:transition-none"
        }`}
      />
    </View>
  );
}
