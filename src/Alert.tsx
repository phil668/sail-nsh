import { Text, View, type JSX } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName, type IconTone } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  /** Semantic severity (default: `"info"`). */
  tone?: AlertTone;
  /** Primary alert message or title. */
  title: string;
  /** Optional supporting details or recovery steps. */
  description?: string;
  /** Show leading semantic icon (default: `true`). */
  showIcon?: boolean;
  /** Optional inline action button(s). */
  action?: JSX.Element;
  /** Show a dismiss button and call `onClose`. */
  closable?: boolean;
  /** Invoked when the alert is dismissed. */
  onClose?: () => void;
  /** Layout classes from caller. */
  class?: string;
}

function surfaceClasses(tone: AlertTone): string {
  switch (tone) {
    case "info":
      return "border-info/30 bg-info-light";
    case "success":
      return "border-success/30 bg-success-light";
    case "warning":
      return "border-warning/30 bg-warning-light";
    case "danger":
      return "border-destructive/30 bg-destructive-light";
  }
}

function defaultIcon(tone: AlertTone): IconName {
  switch (tone) {
    case "info":
      return "info";
    case "success":
      return "check-circle";
    case "warning":
      return "warning-solid";
    case "danger":
      return "error-solid";
  }
}

function iconTone(tone: AlertTone): IconTone {
  switch (tone) {
    case "info":
      return "info";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "danger":
      return "destructive";
  }
}

/**
 * Sail NSH inline Alert banner for exceptional status or actionable warnings.
 * Never communicates severity by color alone: pairs semantic fill with icon and copy.
 */
export function Alert(props: AlertProps) {
  const tone = () => props.tone ?? "info";
  const showIcon = () => props.showIcon ?? true;

  return (
    <View
      role={tone() === "danger" || tone() === "warning" ? "alert" : "status"}
      class={`w-full flex-row items-start gap-2.5 rounded-(--radius) border px-3.5 py-2.5 ${surfaceClasses(
        tone(),
      )} ${props.class ?? ""}`}
    >
      <If when={showIcon()}>
        <View class="pt-0.5">
          <Icon name={defaultIcon(tone())} size="md" tone={iconTone(tone())} />
        </View>
      </If>
      <View class="flex-1 gap-1">
        <Text class="text-sm leading-5 font-medium text-foreground">{props.title}</Text>
        <If when={props.description !== undefined}>
          <Text class="text-xs leading-5 text-text-secondary">{props.description}</Text>
        </If>
        <If when={props.action !== undefined}>
          <View class="mt-1 flex-row items-center gap-2">{props.action}</View>
        </If>
      </View>
      <If when={props.closable}>
        <BaseButton
          accessibilityLabel="Dismiss alert"
          onPress={() => props.onClose?.()}
          class={`size-6 items-center justify-center rounded-(--radius) hover:bg-surface-hover/60 active:bg-surface-active/60 ${colorMotion} ${sailFocusRing}`}
        >
          <Icon name="close" size="sm" tone="secondary" />
        </BaseButton>
      </If>
    </View>
  );
}
