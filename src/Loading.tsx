import { Text, View, type JSX } from "nsh";
import { Icon, type IconSize } from "./Icon";

export type LoadingSize = "sm" | "md" | "lg";

export interface SpinnerProps {
  /** Spinner size (`sm` 14pt, `md` 24pt default, `lg` 32pt). */
  size?: LoadingSize;
  /** Optional status label shown beside or below the spinner. */
  label?: string;
  /** Layout direction when `label` is set (default: `"horizontal"`). */
  direction?: "horizontal" | "vertical";
  /** Accessible loading label (default: `"Loading"`). */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
}

const SPINNER_ICON: Record<LoadingSize, IconSize> = {
  sm: "sm",
  md: "xl",
  lg: "xl",
};

const LABEL_TEXT: Record<LoadingSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
  lg: "text-base leading-6",
};

/**
 * Sail NSH Spinner using Sail brand token and reduced-motion-safe rotation.
 */
export function Spinner(props: SpinnerProps) {
  const size = () => props.size ?? "md";
  const vertical = () => (props.direction ?? "horizontal") === "vertical";

  return (
    <View
      role="status"
      accessibilityLabel={props.accessibilityLabel ?? props.label ?? "Loading"}
      accessibilityState={{ busy: true }}
      class={`self-start items-center justify-center ${
        vertical() ? "gap-2" : "flex-row gap-2"
      } ${props.class ?? ""}`}
    >
      <Icon name="loader" size={SPINNER_ICON[size()]} tone="primary" spin />
      <If when={props.label !== undefined}>
        <Text class={`${LABEL_TEXT[size()]} text-text-secondary`}>{props.label}</Text>
      </If>
    </View>
  );
}

export interface LoadingProps {
  /** Whether the loading overlay is active. */
  loading: boolean;
  /** Spinner size (default: `"md"`). */
  size?: LoadingSize;
  /** Optional status text below the spinner. */
  tip?: string;
  /** Wrapped region preserved beneath the translucent Sail overlay. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH Loading region wrapper.
 * Preserves layout geometry and dims wrapped content under a semantic translucent overlay.
 */
export function Loading(props: LoadingProps) {
  return (
    <View
      accessibilityState={{ busy: props.loading }}
      class={`relative ${props.class ?? ""}`}
    >
      <View class={props.loading ? "opacity-30" : ""}>{props.children}</View>
      <If when={props.loading}>
        <View class="absolute inset-0 items-center justify-center rounded-(--radius) bg-card/80">
          <Spinner size={props.size} label={props.tip} direction="vertical" class="self-center" />
        </View>
      </If>
    </View>
  );
}
