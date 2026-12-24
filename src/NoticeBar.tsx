import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName, type IconTone } from "./Icon";
import { colorMotion, iconPressMotion, sailFocusRing } from "./motion";
import { triggerSelectionHaptic } from "./platform";

export type NoticeBarTone = "warning" | "info" | "success" | "danger";
export type NoticeBarMode = "default" | "link" | "closable";

export interface NoticeBarProps {
  /** Announcement text displayed in the bar. */
  text: string;
  /** Semantic tone (default: `"warning"`). */
  tone?: NoticeBarTone;
  /** Trailing interaction mode (`"default"`, `"link"` chevron, or `"closable"`). */
  mode?: NoticeBarMode;
  /** Optional custom leading icon override. */
  icon?: IconName;
  /** Wrap long text across multiple lines instead of single-line truncation (default: `false`). */
  wrap?: boolean;
  /** Optional trailing text action label. */
  actionLabel?: string;
  /** Invoked when pressing the bar in `"link"` mode or pressing `actionLabel`. */
  onAction?: () => void;
  /** Invoked when dismissing the bar in `"closable"` mode. */
  onClose?: () => void;
  /** Layout classes from caller. */
  class?: string;
}

const SURFACE: Record<NoticeBarTone, string> = {
  warning: "bg-warning-light border-warning/30",
  info: "bg-info-light border-info/30",
  success: "bg-success-light border-success/30",
  danger: "bg-destructive-light border-destructive/30",
};

const TEXT_TONE: Record<NoticeBarTone, string> = {
  warning: "text-warning",
  info: "text-info",
  success: "text-success",
  danger: "text-destructive",
};

const DEFAULT_ICON: Record<NoticeBarTone, IconName> = {
  warning: "warning-solid",
  info: "info-solid",
  success: "check-circle",
  danger: "error-solid",
};

const ICON_TONE: Record<NoticeBarTone, IconTone> = {
  warning: "warning",
  info: "info",
  success: "success",
  danger: "destructive",
};

/**
 * Sail NSH Mobile NoticeBar aligned with Sail Design for Mobile (`NoticeBar 通知栏`).
 * Compact inline status and announcement strip with link or dismiss actions.
 */
export function NoticeBar(props: NoticeBarProps) {
  const tone = () => props.tone ?? "warning";
  const mode = () => props.mode ?? "default";
  const iconName = () => props.icon ?? DEFAULT_ICON[tone()];

  return (
    <View
      role="status"
      class={`min-h-10 w-full flex-row items-center gap-2 rounded-(--radius) border px-3 py-2 ${SURFACE[tone()]} ${
        props.class ?? ""
      }`}
    >
      <Icon name={iconName()} size="md" tone={ICON_TONE[tone()]} />
      <Text
        class={`flex-1 text-xs leading-4 font-medium ${props.wrap ? "" : "truncate"} ${TEXT_TONE[tone()]}`}
      >
        {props.text}
      </Text>
      <If when={props.actionLabel !== undefined}>
        <BaseButton
          accessibilityLabel={props.actionLabel}
          onPress={() => {
            triggerSelectionHaptic();
            props.onAction?.();
          }}
          class={`rounded-(--radius-micro) px-2 py-1 hover:opacity-80 ${colorMotion} ${sailFocusRing}`}
        >
          <Text class={`text-xs leading-4 font-semibold ${TEXT_TONE[tone()]}`}>
            {props.actionLabel}
          </Text>
        </BaseButton>
      </If>
      <If when={mode() === "link"}>
        <BaseButton
          accessibilityLabel="View notice details"
          onPress={() => {
            triggerSelectionHaptic();
            props.onAction?.();
          }}
          class={`size-7 items-center justify-center rounded-(--radius-micro) hover:opacity-80 ${iconPressMotion} ${sailFocusRing}`}
        >
          <Icon name="arrow-right" size="sm" tone={ICON_TONE[tone()]} />
        </BaseButton>
      </If>
      <If when={mode() === "closable"}>
        <BaseButton
          accessibilityLabel="Dismiss notice"
          onPress={() => {
            triggerSelectionHaptic();
            props.onClose?.();
          }}
          class={`size-7 items-center justify-center rounded-(--radius-micro) hover:opacity-80 ${iconPressMotion} ${sailFocusRing}`}
        >
          <Icon name="close" size="sm" tone={ICON_TONE[tone()]} />
        </BaseButton>
      </If>
    </View>
  );
}
