import { Text, View, type JSX } from "nsh";
import { Icon, type IconName, type IconTone } from "./Icon";

export type ResultStatus = "success" | "error" | "warning" | "info" | "forbidden" | "not-found";

export interface ResultProps {
  /** Semantic outcome status (default: `"info"`). */
  status?: ResultStatus;
  /** Primary headline stating what happened. */
  title: string;
  /** Supporting explanation or next-step guidance. */
  subtitle?: string;
  /** Optional custom icon override. */
  icon?: IconName;
  /** Primary / secondary action buttons below the copy. */
  actions?: JSX.Element;
  /** Optional extra detail region rendered below actions. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

function statusVisual(status: ResultStatus): {
  icon: IconName;
  iconTone: IconTone;
  emblemBg: string;
} {
  switch (status) {
    case "success":
      return { icon: "check-circle", iconTone: "success", emblemBg: "bg-success-light" };
    case "error":
      return { icon: "error-solid", iconTone: "destructive", emblemBg: "bg-destructive-light" };
    case "warning":
      return { icon: "warning-solid", iconTone: "warning", emblemBg: "bg-warning-light" };
    case "forbidden":
      return { icon: "error-solid", iconTone: "warning", emblemBg: "bg-warning-light" };
    case "not-found":
      return { icon: "search", iconTone: "neutral", emblemBg: "bg-surface-subtle" };
    case "info":
      return { icon: "info-solid", iconTone: "info", emblemBg: "bg-info-light" };
  }
}

/**
 * Sail NSH Result page/section for decisive workflow outcomes and error boundaries.
 */
export function Result(props: ResultProps) {
  const status = () => props.status ?? "info";
  const visual = () => statusVisual(status());

  return (
    <View
      role={status() === "error" || status() === "warning" ? "alert" : "status"}
      class={`w-full items-center justify-center gap-3 px-6 py-8 ${props.class ?? ""}`}
    >
      <View
        class={`size-14 items-center justify-center rounded-(--radius-full) ${visual().emblemBg}`}
      >
        <Icon name={props.icon ?? visual().icon} size="xl" tone={visual().iconTone} />
      </View>
      <View class="items-center gap-1">
        <Text role="header" class="text-lg leading-6 font-semibold text-foreground">
          {props.title}
        </Text>
        <If when={props.subtitle !== undefined}>
          <Text class="max-w-md text-center text-sm leading-5 text-text-secondary">
            {props.subtitle}
          </Text>
        </If>
      </View>
      <If when={props.actions !== undefined}>
        <View class="mt-1 flex-row flex-wrap items-center justify-center gap-2">
          {props.actions}
        </View>
      </If>
      <If when={props.children !== undefined}>
        <View class="mt-2 w-full max-w-lg rounded-(--radius) border border-border-subtle bg-surface-subtle p-4">
          {props.children}
        </View>
      </If>
    </View>
  );
}
