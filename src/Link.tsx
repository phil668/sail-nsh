import { Text, type JSX } from "nsh";
import { Link as BaseLink } from "nsh/base";
import { Icon, type IconName, type IconSize, type IconTone } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

/** Sail link color hierarchy. Reserve Link for external URLs, docs, or mailto targets. */
export type LinkVariant = "brand" | "neutral" | "danger";

/** Link typography scale. */
export type LinkSize = "sm" | "md" | "lg";

export interface LinkProps {
  /** External URL or email address opened by the platform. */
  href: string;
  /** Link text label. */
  label?: string;
  /** Optional custom inline children. */
  children?: JSX.Element;
  /** Semantic color variant (default: `"brand"`). */
  variant?: LinkVariant;
  /** Typography size tier (default: `"md"`). */
  size?: LinkSize;
  /** Show underline styling (default: `"hover"`). */
  underline?: "always" | "hover" | "none";
  /** Optional leading icon. */
  icon?: IconName;
  /** Show trailing external-link indicator (default: `false`). */
  external?: boolean;
  /** Disables navigation and dims label. */
  disabled?: boolean;
  /** Accessible name override. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called before or when opening the link. */
  onOpen?: (event: { href: string }) => void;
  /** Called when pressed. */
  onPress?: () => void;
}

const SIZE_TEXT: Record<LinkSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
  lg: "text-base leading-6",
};

const SIZE_ICON: Record<LinkSize, IconSize> = {
  sm: "xs",
  md: "sm",
  lg: "md",
};

function textToneClass(variant: LinkVariant, disabled: boolean): string {
  if (disabled) return "text-text-disabled";
  switch (variant) {
    case "brand":
      return "text-primary group-hover:text-primary-hover group-active:text-primary-active";
    case "neutral":
      return "text-foreground group-hover:text-primary-hover group-active:text-primary-active";
    case "danger":
      return "text-destructive group-hover:text-destructive-hover group-active:text-destructive-active";
  }
}

function iconTone(variant: LinkVariant, disabled: boolean): IconTone {
  if (disabled) return "disabled";
  switch (variant) {
    case "brand":
      return "primary";
    case "neutral":
      return "foreground";
    case "danger":
      return "destructive";
  }
}

/**
 * Sail NSH external link wrapping `nsh/base` `Link`.
 * Per NSH Design Guides, use `Link` strictly for external URLs/docs/email;
 * use `Button` for in-app actions and navigation.
 */
export function Link(props: LinkProps) {
  const variant = () => props.variant ?? "brand";
  const size = () => props.size ?? "md";
  const underline = () => props.underline ?? "hover";

  const underlineClass = () => {
    if (props.disabled) return "";
    if (underline() === "always") return "underline";
    if (underline() === "hover") return "group-hover:underline";
    return "";
  };

  return (
    <BaseLink
      href={props.href}
      disabled={props.disabled}
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      testID={props.testID}
      onOpen={props.onOpen}
      onPress={props.onPress}
      class={`group self-start flex-row items-center gap-1 rounded-(--radius-micro) ${
        props.disabled ? "" : "cursor-pointer"
      } ${colorMotion} ${sailFocusRing} ${props.class ?? ""}`}
    >
      <If when={props.icon}>
        {(name) => (
          <Icon
            name={name()}
            size={SIZE_ICON[size()]}
            tone={iconTone(variant(), Boolean(props.disabled))}
          />
        )}
      </If>
      <If when={props.label !== undefined}>
        <Text
          class={`${SIZE_TEXT[size()]} ${textToneClass(variant(), Boolean(props.disabled))} ${underlineClass()}`}
        >
          {props.label}
        </Text>
      </If>
      {props.children}
      <If when={props.external}>
        <Icon
          name="external-link"
          size={SIZE_ICON[size()]}
          tone={iconTone(variant(), Boolean(props.disabled))}
        />
      </If>
    </BaseLink>
  );
}
