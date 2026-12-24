import { Text, View, type JSX } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName, type IconSize, type IconTone } from "./Icon";
import { controlPressMotion, iconPressMotion, sailFocusRing } from "./motion";
import { isMobileUI, triggerSelectionHaptic } from "./platform";

/** Visual hierarchy variants aligned with Sail Design for Web. */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-primary"
  | "ghost"
  | "danger";

/** Control size scale shared across Sail desktop controls (`sm` 24pt, `md` 32pt, `lg` 40pt). */
export type ButtonSize = "sm" | "md" | "lg";

/** Corner radius shape. */
export type ButtonShape = "default" | "round";

export interface ButtonProps {
  /** Visual variant expressing local hierarchy (default: `"outline"`). */
  variant?: ButtonVariant;
  /** Size tier governing height, padding, font size, and icon size (default: `"md"`). */
  size?: ButtonSize;
  /** Density override (`"auto"` follows `uiPlatform()`, `"desktop"` or `"mobile"` locks density). */
  density?: "auto" | "desktop" | "mobile";
  /** Corner shape (`"default"` uses `--radius`, `"round"` uses `--radius-full`). */
  shape?: ButtonShape;
  /** Stretches button to full container width. */
  block?: boolean;
  /** Disables interaction and removes hover/press styling. */
  disabled?: boolean;
  /** Shows spinner, sets `busy`, and prevents duplicate presses while preserving size. */
  loading?: boolean;
  /** Persistent selected or menu-open state. */
  selected?: boolean;
  /** Leading icon from the Sail SVG icon set. */
  icon?: IconName;
  /** Trailing icon from the Sail SVG icon set. */
  trailingIcon?: IconName;
  /** Button label text (always rendered inside `<Text>`). */
  label?: string;
  /** Optional custom children (text or inline composition). */
  children?: JSX.Element;
  /** Accessible name override (required when no visible label text exists). */
  accessibilityLabel?: string;
  /** Optional tooltip element (use `<Tooltip>`). */
  tooltip?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller (width, flex, margin, alignment). */
  class?: string;
  /** Called when activated by pointer or keyboard. */
  onPress?: () => void;
}

const SIZE_CONTAINER_DESKTOP: Record<ButtonSize, string> = {
  sm: "min-h-6 px-2 gap-1",
  md: "min-h-8 px-3 gap-1.5",
  lg: "min-h-10 px-4 gap-2",
};

const SIZE_CONTAINER_MOBILE: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 gap-1.5",
  md: "min-h-11 px-4 gap-2",
  lg: "min-h-12 px-5 gap-2",
};

const SIZE_TEXT_DESKTOP: Record<ButtonSize, string> = {
  sm: "text-xs leading-4 font-medium",
  md: "text-sm leading-5 font-medium",
  lg: "text-base leading-6 font-medium",
};

const SIZE_TEXT_MOBILE: Record<ButtonSize, string> = {
  sm: "text-sm leading-5 font-medium",
  md: "text-base leading-6 font-medium",
  lg: "text-base leading-6 font-semibold",
};

const SIZE_ICON: Record<ButtonSize, IconSize> = {
  sm: "sm",
  md: "md",
  lg: "lg",
};

function variantContainer(variant: ButtonVariant): string {
  switch (variant) {
    case "primary":
      return "bg-primary hover:bg-primary-hover active:bg-primary-active selected:bg-primary-active disabled:bg-surface-subtle";
    case "secondary":
      return "bg-primary-light hover:bg-surface-hover active:bg-surface-active selected:bg-surface-active disabled:bg-surface-subtle";
    case "outline":
      return "border border-border-strong bg-card hover:bg-surface-hover active:bg-surface-active selected:bg-surface-active disabled:border-border disabled:bg-card";
    case "outline-primary":
      return "border border-primary bg-card hover:bg-primary-light active:bg-surface-active selected:bg-primary-light disabled:border-border disabled:bg-card";
    case "ghost":
      return "bg-transparent hover:bg-surface-hover active:bg-surface-active selected:bg-surface-active disabled:bg-transparent";
    case "danger":
      return "bg-destructive hover:bg-destructive-hover active:bg-destructive-active selected:bg-destructive-active disabled:bg-surface-subtle";
  }
}

function variantTextClass(variant: ButtonVariant, disabled: boolean): string {
  if (disabled) return "text-text-disabled";
  switch (variant) {
    case "primary":
      return "text-primary-foreground";
    case "secondary":
    case "outline-primary":
      return "text-primary";
    case "outline":
    case "ghost":
      return "text-foreground";
    case "danger":
      return "text-destructive-foreground";
  }
}

function variantIconTone(variant: ButtonVariant, disabled: boolean): IconTone {
  if (disabled) return "disabled";
  switch (variant) {
    case "primary":
    case "danger":
      return "primary-foreground";
    case "secondary":
    case "outline-primary":
      return "primary";
    case "outline":
    case "ghost":
      return "foreground";
  }
}

/**
 * Sail NSH Button wrapping `nsh/base` `Button`.
 * Preserves native keyboard activation, focus ring, disabled/busy accessibility state,
 * and Sail visual hierarchy across light and dark appearances.
 */
export function Button(props: ButtonProps) {
  const variant = () => props.variant ?? "outline";
  const size = () => props.size ?? "md";
  const shape = () => props.shape ?? "default";
  const isDisabled = () => Boolean(props.disabled || props.loading);

  const useMobile = () =>
    props.density === "mobile" || (props.density !== "desktop" && isMobileUI());
  const sizeBox = () =>
    (useMobile() ? SIZE_CONTAINER_MOBILE : SIZE_CONTAINER_DESKTOP)[size()];
  const sizeText = () => (useMobile() ? SIZE_TEXT_MOBILE : SIZE_TEXT_DESKTOP)[size()];

  return (
    <BaseButton
      disabled={isDisabled()}
      busy={props.loading}
      selected={props.selected}
      accessibilityLabel={props.accessibilityLabel}
      tooltip={props.tooltip}
      testID={props.testID}
      onPress={() => {
        triggerSelectionHaptic();
        props.onPress?.();
      }}
      class={`flex-row items-center justify-center ${
        shape() === "round" ? "rounded-(--radius-full)" : "rounded-(--radius)"
      } ${sizeBox()} ${variantContainer(variant())} ${
        props.block ? "w-full" : "self-start"
      } ${props.loading ? "opacity-80" : ""} ${controlPressMotion} ${sailFocusRing} ${
        props.class ?? ""
      }`}
    >
      <If when={props.loading}>
        <Icon
          name="loader"
          size={SIZE_ICON[size()]}
          tone={variantIconTone(variant(), false)}
          spin
        />
      </If>
      <If when={!props.loading ? props.icon : undefined}>
        {(name) => (
          <Icon
            name={name()}
            size={SIZE_ICON[size()]}
            tone={variantIconTone(variant(), Boolean(props.disabled))}
          />
        )}
      </If>
      <If when={props.label !== undefined}>
        <Text class={`${sizeText()} ${variantTextClass(variant(), Boolean(props.disabled))}`}>
          {props.label}
        </Text>
      </If>
      {props.children}
      <If when={!props.loading ? props.trailingIcon : undefined}>
        {(name) => (
          <Icon
            name={name()}
            size={SIZE_ICON[size()]}
            tone={variantIconTone(variant(), Boolean(props.disabled))}
          />
        )}
      </If>
    </BaseButton>
  );
}

export interface IconButtonProps {
  /** Icon name from the Sail SVG icon set. */
  icon: IconName;
  /** Accessible name (required for every icon-only control). */
  accessibilityLabel: string;
  /** Visual variant (default: `"ghost"`). */
  variant?: ButtonVariant;
  /** Square button size (`sm` 24pt, `md` 32pt, `lg` 40pt; default: `"md"`). */
  size?: ButtonSize;
  /** Density override (`"auto"` follows `uiPlatform()`, `"desktop"` or `"mobile"` locks density). */
  density?: "auto" | "desktop" | "mobile";
  /** Corner shape (`"default"` or `"round"`). */
  shape?: ButtonShape;
  /** Disables interaction. */
  disabled?: boolean;
  /** Shows loading spinner and prevents duplicate activation. */
  loading?: boolean;
  /** Persistent selected or open state. */
  selected?: boolean;
  /** Optional tooltip explaining an unfamiliar icon or shortcut. */
  tooltip?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when activated. */
  onPress?: () => void;
}

const ICON_BTN_BOX_DESKTOP: Record<ButtonSize, string> = {
  sm: "size-6",
  md: "size-8",
  lg: "size-10",
};

const ICON_BTN_BOX_MOBILE: Record<ButtonSize, string> = {
  sm: "size-9",
  md: "size-11",
  lg: "size-12",
};

/**
 * Square icon-only Sail button wrapping `nsh/base` `Button`.
 * Always requires `accessibilityLabel` for screen readers and tests.
 */
export function IconButton(props: IconButtonProps) {
  const variant = () => props.variant ?? "ghost";
  const size = () => props.size ?? "md";
  const shape = () => props.shape ?? "default";
  const isDisabled = () => Boolean(props.disabled || props.loading);
  const useMobile = () =>
    props.density === "mobile" || (props.density !== "desktop" && isMobileUI());
  const boxSize = () => (useMobile() ? ICON_BTN_BOX_MOBILE : ICON_BTN_BOX_DESKTOP)[size()];

  return (
    <BaseButton
      disabled={isDisabled()}
      busy={props.loading}
      selected={props.selected}
      accessibilityLabel={props.accessibilityLabel}
      tooltip={props.tooltip}
      testID={props.testID}
      onPress={() => {
        triggerSelectionHaptic();
        props.onPress?.();
      }}
      class={`items-center justify-center ${boxSize()} ${
        shape() === "round" ? "rounded-(--radius-full)" : "rounded-(--radius)"
      } ${variantContainer(variant())} ${props.loading ? "opacity-80" : ""} ${
        iconPressMotion
      } ${sailFocusRing} ${props.class ?? ""}`}
    >
      <Icon
        name={props.loading ? "loader" : props.icon}
        size={SIZE_ICON[size()]}
        tone={variantIconTone(variant(), Boolean(props.disabled))}
        spin={props.loading}
      />
    </BaseButton>
  );
}

export interface ButtonGroupProps {
  /** Grouped buttons rendered in a single horizontal strip. */
  children?: JSX.Element;
  /** Accessible group label. */
  accessibilityLabel?: string;
  /** Optional layout classes. */
  class?: string;
}

/** Groups related buttons on a single horizontal band with consistent spacing. */
export function ButtonGroup(props: ButtonGroupProps) {
  return (
    <View
      role="group"
      accessibilityLabel={props.accessibilityLabel}
      class={`flex-row items-center gap-2 ${props.class ?? ""}`}
    >
      {props.children}
    </View>
  );
}
