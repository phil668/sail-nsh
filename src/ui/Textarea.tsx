import { Text, View, type InputRef, type ViewRef } from "nsh";
import { Input as BaseInput } from "nsh/base";
import { colorMotion } from "./motion";
import type { InputSize } from "./Input";

export interface TextareaProps {
  /** Controlled multiline value. */
  value?: string;
  /** Initial uncontrolled value. */
  defaultValue?: string;
  /** Placeholder example hint. */
  placeholder?: string;
  /** Size tier controlling text and padding scale (default: `"md"`). */
  size?: InputSize;
  /** Marks field invalid. */
  invalid?: boolean;
  /** Disables editing. */
  disabled?: boolean;
  /** Allows selection without editing. */
  readonly?: boolean;
  /** Character limit enforced natively; also enables counter when `showCount` is true. */
  maxLength?: number;
  /** Displays character counter below the field. */
  showCount?: boolean;
  /** Accessible name (set automatically by `Field`). */
  accessibilityLabel?: string;
  /** Ref to help/error text describing this textarea. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Imperative ref. */
  ref?: InputRef | ((node: InputRef) => void);
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when value changes. */
  onChange?: (event: { value: string }) => void;
}

const SIZE_BOX: Record<InputSize, string> = {
  sm: "min-h-16 px-2 py-1.5 text-xs leading-4",
  md: "min-h-20 px-2.5 py-2 text-sm leading-5",
  lg: "min-h-24 px-3 py-2.5 text-base leading-6",
};

/**
 * Sail NSH multiline text area wrapping `nsh/base` `Input` (`multiline`).
 */
export function Textarea(props: TextareaProps) {
  const size = () => props.size ?? "md";
  const count = () => (props.value ?? "").length;
  const overLimit = () => props.maxLength !== undefined && count() > props.maxLength;

  const borderClass = () => {
    if (props.disabled) return "border-border-strong bg-surface-subtle";
    if (props.invalid || overLimit()) {
      return "border-destructive bg-card hover:border-destructive-hover focus:border-destructive";
    }
    return "border-input bg-card hover:border-foreground focus:border-foreground";
  };

  return (
    <View class={`w-full gap-1 ${props.class ?? ""}`}>
      <BaseInput
        ref={props.ref}
        multiline
        value={props.value}
        defaultValue={props.defaultValue}
        placeholder={props.placeholder}
        readonly={Boolean(props.readonly || props.disabled)}
        maxLength={props.maxLength}
        accessibilityLabel={props.accessibilityLabel}
        accessibilityState={{
          disabled: Boolean(props.disabled),
          invalid: Boolean(props.invalid || overLimit()),
        }}
        accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
        testID={props.testID}
        onChange={props.onChange}
        class={`w-full rounded-(--radius) border ${SIZE_BOX[size()]} ${borderClass()} ${
          props.disabled ? "text-text-disabled" : "text-foreground"
        } placeholder:text-text-tertiary ${colorMotion}`}
      />
      <If when={props.showCount}>
        <View class="flex-row justify-end">
          <Text
            class={`text-xs leading-4 tabular-nums ${
              overLimit() ? "text-destructive" : "text-text-tertiary"
            }`}
          >
            {props.maxLength !== undefined ? `${count()} / ${props.maxLength}` : `${count()}`}
          </Text>
        </View>
      </If>
    </View>
  );
}
