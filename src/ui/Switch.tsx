import { Text, type JSX, type ViewRef } from "nsh";
import { Switch as BaseSwitch } from "nsh/base";
import { colorMotion, sailFocusRing } from "./motion";

export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchProps {
  /** Controlled on/off value. */
  checked?: boolean;
  /** Disables toggling. */
  disabled?: boolean;
  /** Marks invalid. */
  invalid?: boolean;
  /** Sail size scale (`sm` 32x16, `md` 36x20 default, `lg` 44x24). */
  size?: SwitchSize;
  /** Visible label placed beside the switch. */
  label?: string;
  /** Optional custom children beside the track. */
  children?: JSX.Element;
  /** Accessible name override (required when no label is rendered). */
  accessibilityLabel?: string;
  /** Ref to help/error text. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when toggled. */
  onChange?: (event: { checked: boolean }) => void;
}

const TRACK_SIZE: Record<SwitchSize, string> = {
  sm: "h-4 w-8 p-0.5",
  md: "h-5 w-9 p-0.5",
  lg: "h-6 w-11 p-1",
};

const THUMB_SIZE: Record<SwitchSize, string> = {
  sm: "size-3 checked:translate-x-4",
  md: "size-4 checked:translate-x-4",
  lg: "size-4 checked:translate-x-5",
};

const LABEL_TEXT: Record<SwitchSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
  lg: "text-base leading-6",
};

/**
 * Sail NSH Switch wrapping `nsh/base` `Switch`.
 * Styles both `trackClass` and `thumbClass` with Sail brand active color and smooth thumb motion.
 */
export function Switch(props: SwitchProps) {
  const size = () => props.size ?? "md";

  return (
    <BaseSwitch
      checked={props.checked}
      disabled={props.disabled}
      invalid={props.invalid}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
      testID={props.testID}
      onChange={props.onChange}
      class={`self-start flex-row items-center gap-2.5 rounded-(--radius) ${sailFocusRing} ${
        props.class ?? ""
      }`}
      trackClass={`justify-center rounded-(--radius-full) bg-text-tertiary checked:bg-primary hover:opacity-90 disabled:opacity-40 ${TRACK_SIZE[size()]} ${colorMotion}`}
      thumbClass={`rounded-(--radius-full) bg-primary-foreground shadow-sm transition-transform duration-150 ease-in-out motion-reduce:transition-none ${THUMB_SIZE[size()]}`}
    >
      <If when={props.label !== undefined}>
        <Text
          class={`${LABEL_TEXT[size()]} ${
            props.disabled ? "text-text-disabled" : "text-foreground"
          }`}
        >
          {props.label}
        </Text>
      </If>
      {props.children}
    </BaseSwitch>
  );
}
