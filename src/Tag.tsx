import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName, type IconTone } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

/** Semantic Sail Tag tones. Keep ordinary metadata neutral; reserve semantic tones for real status. */
export type TagTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";
export type TagVariant = "light" | "solid" | "outline";
export type TagSize = "sm" | "md" | "lg";
export type TagShape = "square" | "round";

export interface TagProps {
  /** Short tag label text. */
  label: string;
  /** Semantic tone (default: `"neutral"`). */
  tone?: TagTone;
  /** Surface fill style (default: `"light"`). */
  variant?: TagVariant;
  /** Size tier (`sm` 20pt, `md` 24pt default, `lg` 32pt). */
  size?: TagSize;
  /** Corner style (`square` uses `--radius-micro`, `round` uses `--radius-full`). */
  shape?: TagShape;
  /** Optional leading icon. */
  icon?: IconName;
  /** Shows a dismiss button and invokes `onClose`. */
  closable?: boolean;
  /** Called when the close icon button is activated. */
  onClose?: () => void;
  /** Layout classes from caller. */
  class?: string;
}

const SIZE_BOX: Record<TagSize, string> = {
  sm: "min-h-5 px-2 gap-1",
  md: "min-h-6 px-2.5 gap-1",
  lg: "min-h-8 px-3 gap-1.5",
};

const SIZE_TEXT: Record<TagSize, string> = {
  sm: "text-xs leading-4 font-medium",
  md: "text-xs leading-4 font-medium",
  lg: "text-sm leading-5 font-medium",
};

function surfaceClass(tone: TagTone, variant: TagVariant): string {
  if (variant === "solid") {
    switch (tone) {
      case "brand":
        return "bg-primary";
      case "success":
        return "bg-success";
      case "warning":
        return "bg-warning";
      case "danger":
        return "bg-destructive";
      case "info":
        return "bg-info";
      case "neutral":
        return "bg-neutral";
    }
  }
  if (variant === "outline") {
    switch (tone) {
      case "brand":
        return "border border-primary bg-card";
      case "success":
        return "border border-success bg-card";
      case "warning":
        return "border border-warning bg-card";
      case "danger":
        return "border border-destructive bg-card";
      case "info":
        return "border border-info bg-card";
      case "neutral":
        return "border border-border-strong bg-card";
    }
  }
  // light
  switch (tone) {
    case "brand":
      return "bg-primary-light";
    case "success":
      return "bg-success-light";
    case "warning":
      return "bg-warning-light";
    case "danger":
      return "bg-destructive-light";
    case "info":
      return "bg-info-light";
    case "neutral":
      return "bg-neutral-light";
  }
}

function textClass(tone: TagTone, variant: TagVariant): string {
  if (variant === "solid") {
    if (tone === "success") return "text-success-foreground";
    return "text-primary-foreground";
  }
  switch (tone) {
    case "brand":
      return "text-primary";
    case "success":
      return "text-success";
    case "warning":
      return "text-warning";
    case "danger":
      return "text-destructive";
    case "info":
      return "text-info";
    case "neutral":
      return "text-neutral";
  }
}

function tagIconTone(tone: TagTone, variant: TagVariant): IconTone {
  if (variant === "solid") return "primary-foreground";
  switch (tone) {
    case "brand":
      return "primary";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "danger":
      return "destructive";
    case "info":
      return "info";
    case "neutral":
      return "neutral";
  }
}

/**
 * Sail NSH Tag component for compact status or classification labels.
 */
export function Tag(props: TagProps) {
  const tone = () => props.tone ?? "neutral";
  const variant = () => props.variant ?? "light";
  const size = () => props.size ?? "md";
  const shape = () => props.shape ?? "square";

  return (
    <View
      class={`self-start flex-row items-center ${SIZE_BOX[size()]} ${
        shape() === "round" ? "rounded-(--radius-full)" : "rounded-(--radius-micro)"
      } ${surfaceClass(tone(), variant())} ${props.class ?? ""}`}
    >
      <If when={props.icon}>
        {(name) => <Icon name={name()} size="xs" tone={tagIconTone(tone(), variant())} />}
      </If>
      <Text class={`${SIZE_TEXT[size()]} ${textClass(tone(), variant())}`}>{props.label}</Text>
      <If when={props.closable}>
        <BaseButton
          accessibilityLabel={`Remove ${props.label}`}
          onPress={() => props.onClose?.()}
          class={`size-4 items-center justify-center rounded-(--radius-full) hover:opacity-75 ${colorMotion} ${sailFocusRing}`}
        >
          <Icon name="close" size="xs" tone={tagIconTone(tone(), variant())} />
        </BaseButton>
      </If>
    </View>
  );
}
