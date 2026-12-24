import { signal, View, type InputRef, type JSX, type ViewRef } from "nsh";
import { Button as BaseButton, Input as BaseInput } from "nsh/base";
import { Icon, type IconName, type IconSize } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import { isMobileUI } from "./platform";

/** Input size tier matching Sail Button/Select heights (`sm` 24pt, `md` 32pt, `lg` 40pt). */
export type InputSize = "sm" | "md" | "lg";

/** Sail Input visual style (`outlined` default, `underlined` minimal). */
export type InputVariant = "outlined" | "underlined";

export interface InputProps {
  /** Controlled text value. */
  value?: string;
  /** Initial uncontrolled text value. */
  defaultValue?: string;
  /** Example value hint (never replaces a visible Field label). */
  placeholder?: string;
  /** Size tier (default: `"md"`). */
  size?: InputSize;
  /** Density override (`"auto"` follows `uiPlatform()`, `"desktop"` or `"mobile"` locks density). */
  density?: "auto" | "desktop" | "mobile";
  /** Visual variant (default: `"outlined"`). */
  variant?: InputVariant;
  /** Marks input invalid with destructive border and `accessibilityState.invalid`. */
  invalid?: boolean;
  /** Blocks editing and dims container. */
  disabled?: boolean;
  /** Allows focus/selection without editing. */
  readonly?: boolean;
  /** Password input with built-in show/hide toggle. */
  password?: boolean;
  /** Shows clear button when non-empty and editable. */
  clearable?: boolean;
  /** Maximum allowed characters (enforced natively on the main thread). */
  maxLength?: number;
  /** Leading icon inside the input frame. */
  prefixIcon?: IconName;
  /** Trailing icon inside the input frame. */
  suffixIcon?: IconName;
  /** Custom leading slot. */
  prefix?: JSX.Element;
  /** Custom trailing slot. */
  suffix?: JSX.Element;
  /** Keyboard hint for mobile/web input methods. */
  keyboardType?: "default" | "decimal-pad" | "email-address" | "url" | "number-pad";
  /** Return key intent. */
  returnKeyType?: "done" | "go" | "next" | "search" | "send";
  /** Accessible name (automatically set by `Field`). */
  accessibilityLabel?: string;
  /** Ref to help/error text describing this input. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Ref for imperative `focus()` / `blur()`. */
  ref?: InputRef | ((node: InputRef) => void);
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when text changes. */
  onChange?: (event: { value: string }) => void;
  /** Called on Return key press. */
  onSubmit?: (event: { text: string }) => void;
}

const SIZE_FRAME_DESKTOP: Record<InputSize, string> = {
  sm: "min-h-6 px-2 gap-1.5",
  md: "min-h-8 px-2.5 gap-2",
  lg: "min-h-10 px-3 gap-2",
};

const SIZE_FRAME_MOBILE: Record<InputSize, string> = {
  sm: "min-h-9 px-3 gap-2",
  md: "min-h-11 px-3.5 gap-2",
  lg: "min-h-12 px-4 gap-2.5",
};

const SIZE_TEXT_DESKTOP: Record<InputSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
  lg: "text-base leading-6",
};

const SIZE_TEXT_MOBILE: Record<InputSize, string> = {
  sm: "text-sm leading-5",
  md: "text-base leading-6",
  lg: "text-base leading-6",
};

const SIZE_ICON: Record<InputSize, IconSize> = {
  sm: "sm",
  md: "md",
  lg: "lg",
};

/**
 * Sail NSH single-line Input wrapping `nsh/base` `Input`.
 * Supports Sail outlined/underlined styles, prefix/suffix icons, clearable,
 * and password reveal toggle.
 */
export function Input(props: InputProps) {
  const size = () => props.size ?? "md";
  const variant = () => props.variant ?? "outlined";
  const revealed = signal(false);
  const hasValue = () => Boolean(props.value && props.value.length > 0);

  const containerStyle = () => {
    const isUnderlined = variant() === "underlined";
    const bg = isUnderlined
      ? "bg-transparent"
      : props.disabled
        ? "bg-surface-subtle"
        : "bg-card";
    const shape = isUnderlined ? "rounded-none border-b px-0" : "rounded-(--radius) border";
    const border = props.disabled
      ? "border-border-strong"
      : props.invalid
        ? "border-destructive hover:border-destructive-hover focus-within:border-destructive"
        : "border-input hover:border-foreground focus-within:border-foreground";
    return `${bg} ${shape} ${border}`;
  };

  const useMobile = () =>
    props.density === "mobile" || (props.density !== "desktop" && isMobileUI());
  const frameSize = () => (useMobile() ? SIZE_FRAME_MOBILE : SIZE_FRAME_DESKTOP)[size()];
  const textSize = () => (useMobile() ? SIZE_TEXT_MOBILE : SIZE_TEXT_DESKTOP)[size()];

  return (
    <View
      class={`w-full flex-row items-center ${frameSize()} ${containerStyle()} ${colorMotion} ${
        props.class ?? ""
      }`}
    >
      <If when={props.prefixIcon}>
        {(name) => (
          <Icon
            name={name()}
            size={SIZE_ICON[size()]}
            tone={props.disabled ? "disabled" : "tertiary"}
          />
        )}
      </If>
      {props.prefix}
      <BaseInput
        ref={props.ref}
        value={props.value}
        defaultValue={props.defaultValue}
        placeholder={props.placeholder}
        masked={props.password ? !revealed() : false}
        readonly={Boolean(props.readonly || props.disabled)}
        maxLength={props.maxLength}
        keyboardType={props.keyboardType}
        returnKeyType={props.returnKeyType}
        accessibilityLabel={props.accessibilityLabel}
        accessibilityState={{
          disabled: Boolean(props.disabled),
          invalid: Boolean(props.invalid),
        }}
        accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
        testID={props.testID}
        onChange={props.onChange}
        onSubmit={props.onSubmit}
        class={`flex-1 bg-transparent py-0.5 ${textSize()} ${
          props.disabled ? "text-text-disabled" : "text-foreground"
        } placeholder:text-text-tertiary`}
      />
      <If when={props.clearable && hasValue() && !props.disabled && !props.readonly}>
        <BaseButton
          accessibilityLabel="Clear input"
          onPress={() => props.onChange?.({ value: "" })}
          class={`size-5 items-center justify-center rounded-(--radius-full) hover:bg-surface-hover active:bg-surface-active ${sailFocusRing}`}
        >
          <Icon name="clear" size="xs" tone="tertiary" />
        </BaseButton>
      </If>
      <If when={props.password && !props.disabled}>
        <BaseButton
          accessibilityLabel={revealed() ? "Hide password" : "Show password"}
          onPress={() => revealed.update((v) => !v)}
          class={`size-5 items-center justify-center rounded-(--radius-micro) hover:bg-surface-hover active:bg-surface-active ${sailFocusRing}`}
        >
          <Icon name={revealed() ? "eye-closed" : "eye"} size="sm" tone="tertiary" />
        </BaseButton>
      </If>
      <If when={props.suffixIcon}>
        {(name) => (
          <Icon
            name={name()}
            size={SIZE_ICON[size()]}
            tone={props.disabled ? "disabled" : "tertiary"}
          />
        )}
      </If>
      {props.suffix}
    </View>
  );
}
