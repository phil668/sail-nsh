import { Text, View, type JSX } from "nsh";

export type BadgeTone = "danger" | "brand" | "success" | "warning" | "neutral";
export type BadgeSize = "md" | "lg";

export interface BadgeProps {
  /** Numeric count to display (`0` hides unless `showZero` is true). */
  count?: number;
  /** Short text badge override (takes precedence over `count`). */
  text?: string;
  /** Cap count with `+` suffix (default: `99`). */
  max?: number;
  /** Render a compact 6pt status dot instead of a number pill. */
  dot?: boolean;
  /** Show badge when `count` is `0`. */
  showZero?: boolean;
  /** Semantic color tone (default: `"danger"` for unread/alert counts). */
  tone?: BadgeTone;
  /** Pill size (`md` 16pt default, `lg` 20pt). */
  size?: BadgeSize;
  /** Optional wrapped element (icon, button, avatar) to anchor the badge on. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

function toneBg(tone: BadgeTone): string {
  switch (tone) {
    case "danger":
      return "bg-destructive";
    case "brand":
      return "bg-primary";
    case "success":
      return "bg-success";
    case "warning":
      return "bg-warning";
    case "neutral":
      return "bg-neutral";
  }
}

/**
 * Sail NSH Badge for compact unread counts or status indicators.
 */
export function Badge(props: BadgeProps) {
  const tone = () => props.tone ?? "danger";
  const size = () => props.size ?? "md";
  const max = () => props.max ?? 99;

  const displayText = () => {
    if (props.text !== undefined) return props.text;
    if (props.count === undefined) return null;
    if (props.count <= 0 && !props.showZero) return null;
    return props.count > max() ? `${max()}+` : String(props.count);
  };

  const visible = () => Boolean(props.dot || displayText() !== null);

  const pill = () => (
    <If when={visible()}>
      <If
        when={props.dot}
        else={
          <View
            class={`items-center justify-center rounded-(--radius-full) ${toneBg(tone())} ${
              size() === "lg" ? "min-h-5 min-w-5 px-1.5" : "min-h-4 min-w-4 px-1"
            }`}
          >
            <Text class="text-xs leading-3 font-medium text-primary-foreground tabular-nums">
              {displayText()}
            </Text>
          </View>
        }
      >
        <View class={`size-1.5 rounded-(--radius-full) ${toneBg(tone())}`} />
      </If>
    </If>
  );

  return (
    <If
      when={props.children !== undefined}
      else={<View class={`self-start ${props.class ?? ""}`}>{pill()}</View>}
    >
      <View class={`relative self-start ${props.class ?? ""}`}>
        {props.children}
        <View class="absolute -top-1 -right-1">{pill()}</View>
      </View>
    </If>
  );
}
