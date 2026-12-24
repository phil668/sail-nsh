import { Text, View, type JSX } from "nsh";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps {
  /** Optional card title in the header band. */
  title?: string;
  /** Optional secondary subtitle under the title. */
  subtitle?: string;
  /** Optional trailing header slot (actions or status). */
  extra?: JSX.Element;
  /** Optional footer slot separated by a subtle hairline. */
  footer?: JSX.Element;
  /** Shows subtle border (default: `true`). */
  bordered?: boolean;
  /** Body padding tier (`none`, `sm` 12pt, `md` 16pt default, `lg` 24pt). */
  padding?: CardPadding;
  /** Card content. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

const BODY_PAD: Record<CardPadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

/**
 * Sail NSH surface Card container.
 * Uses flat Sail card surface (`bg-card`) and hairline border (`border-border-subtle`),
 * reserving elevation shadows for floating overlays.
 */
export function Card(props: CardProps) {
  const bordered = () => props.bordered ?? true;
  const padding = () => props.padding ?? "md";
  const hasHeader = () =>
    props.title !== undefined || props.subtitle !== undefined || props.extra !== undefined;

  return (
    <View
      class={`overflow-hidden rounded-(--radius) bg-card ${
        bordered() ? "border border-border-subtle" : ""
      } ${props.class ?? ""}`}
    >
      <If when={hasHeader()}>
        <View class="flex-row items-center justify-between gap-3 border-b border-border-subtle px-4 py-3">
          <View class="flex-1 gap-0.5">
            <If when={props.title !== undefined}>
              <Text role="header" class="text-base leading-6 font-medium text-card-foreground">
                {props.title}
              </Text>
            </If>
            <If when={props.subtitle !== undefined}>
              <Text class="text-xs leading-4 text-text-tertiary">{props.subtitle}</Text>
            </If>
          </View>
          {props.extra}
        </View>
      </If>
      <View class={BODY_PAD[padding()]}>{props.children}</View>
      <If when={props.footer !== undefined}>
        <View class="flex-row items-center justify-end gap-2 border-t border-border-subtle px-4 py-3">
          {props.footer}
        </View>
      </If>
    </View>
  );
}
