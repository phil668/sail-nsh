import { Text, View } from "nsh";
import { Icon } from "./Icon";

export type StatisticTrend = "up" | "down" | "flat";

export interface StatisticProps {
  /** Metric label shown above the figure. */
  title: string;
  /** Formatted primary metric value (rendered with `tabular-nums`). */
  value: string;
  /** Optional leading affix (e.g. `"HKD"`, `"$"`). */
  prefix?: string;
  /** Optional trailing unit (e.g. `"%"`, `"ms"`). */
  suffix?: string;
  /** Optional trend direction with icon and semantic color. */
  trend?: StatisticTrend;
  /** Optional delta text beside the trend arrow (e.g. `"+4.2%"`). */
  delta?: string;
  /** Optional helper caption below the metric. */
  caption?: string;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH Statistic KPI block aligned with `_comp-statistic.scss`.
 */
export function Statistic(props: StatisticProps) {
  const trendColor = () => {
    if (props.trend === "up") return "text-success";
    if (props.trend === "down") return "text-destructive";
    return "text-text-tertiary";
  };

  return (
    <View class={`gap-1.5 ${props.class ?? ""}`}>
      <Text class="text-xs leading-4 text-text-tertiary">{props.title}</Text>
      <View class="flex-row items-baseline gap-1.5">
        <If when={props.prefix !== undefined}>
          <Text class="text-xs leading-4 font-medium text-text-secondary">{props.prefix}</Text>
        </If>
        <Text class="select-text text-2xl leading-8 font-semibold text-foreground tabular-nums">
          {props.value}
        </Text>
        <If when={props.suffix !== undefined}>
          <Text class="text-xs leading-4 font-medium text-text-secondary">{props.suffix}</Text>
        </If>
      </View>
      <If when={props.delta !== undefined || props.caption !== undefined}>
        <View class="flex-row items-center gap-1.5">
          <If when={props.trend === "up"}>
            <Icon name="arrow-rise" size="xs" tone="success" />
          </If>
          <If when={props.trend === "down"}>
            <Icon name="arrow-fall" size="xs" tone="destructive" />
          </If>
          <If when={props.delta !== undefined}>
            <Text class={`text-xs leading-4 font-medium tabular-nums ${trendColor()}`}>
              {props.delta}
            </Text>
          </If>
          <If when={props.caption !== undefined}>
            <Text class="text-xs leading-4 text-text-tertiary">{props.caption}</Text>
          </If>
        </View>
      </If>
    </View>
  );
}
