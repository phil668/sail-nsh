import { ShortcutInput as BaseShortcutInput } from "nsh/base";
import { colorMotion, sailFocusRing } from "./motion";
import type { InputSize } from "./Input";

export interface ShortcutInputProps {
  /** Controlled keystroke string (e.g. `"mod+k"`). */
  value?: string | null;
  /** Initial uncontrolled keystroke. */
  defaultValue?: string;
  /** Placeholder shown while unset (default: `"Press shortcut…"`). */
  placeholder?: string;
  /** Size tier matching Sail Button/Input (`sm`, `md` default, `lg`). */
  size?: InputSize;
  /** Disables recording. */
  disabled?: boolean;
  /** Accessible name (default: `"Keyboard shortcut"`). */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when the user records or clears a shortcut. */
  onChange?: (event: { value: string }) => void;
}

const SIZE_BOX: Record<InputSize, string> = {
  sm: "min-h-6 px-2 text-xs leading-4",
  md: "min-h-8 px-2.5 text-sm leading-5",
  lg: "min-h-10 px-3 text-base leading-6",
};

/**
 * Sail NSH keyboard shortcut recorder wrapping `nsh/base` `ShortcutInput`.
 */
export function ShortcutInput(props: ShortcutInputProps) {
  const size = () => props.size ?? "md";

  return (
    <BaseShortcutInput
      value={props.value}
      defaultValue={props.defaultValue}
      placeholder={props.placeholder ?? "Press shortcut…"}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? "Keyboard shortcut"}
      testID={props.testID}
      onChange={props.onChange}
      class={`self-start min-w-36 items-center justify-center rounded-(--radius) border font-mono ${
        SIZE_BOX[size()]
      } ${
        props.disabled
          ? "border-border bg-surface-subtle text-text-disabled"
          : "border-input bg-card text-foreground hover:border-foreground focus:border-primary focus:bg-primary-light/40"
      } ${colorMotion} ${sailFocusRing} ${props.class ?? ""}`}
    />
  );
}
