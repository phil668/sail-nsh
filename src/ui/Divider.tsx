import { Text, View } from "nsh";

export interface DividerProps {
  /** Line orientation (default: `"horizontal"`). */
  orientation?: "horizontal" | "vertical";
  /** Optional centered or aligned label text (horizontal only). */
  label?: string;
  /** Label alignment when `label` is set (default: `"center"`). */
  align?: "start" | "center" | "end";
  /** Optional layout classes (margin, height for vertical). */
  class?: string;
}

/**
 * Hairline separator following Sail Design System border and caption tokens.
 */
export function Divider(props: DividerProps) {
  const orientation = () => props.orientation ?? "horizontal";
  const align = () => props.align ?? "center";

  return (
    <If
      when={orientation() === "vertical"}
      else={
        <If
          when={props.label !== undefined}
          else={
            <View
              accessibilityElementsHidden
              class={`h-px w-full bg-border ${props.class ?? ""}`}
            />
          }
        >
          <View class={`w-full flex-row items-center gap-2 ${props.class ?? ""}`}>
            <View
              accessibilityElementsHidden
              class={`h-px bg-border ${align() === "start" ? "w-6" : "flex-1"}`}
            />
            <Text class="text-xs leading-4 text-text-tertiary">{props.label}</Text>
            <View
              accessibilityElementsHidden
              class={`h-px bg-border ${align() === "end" ? "w-6" : "flex-1"}`}
            />
          </View>
        </If>
      }
    >
      <View
        accessibilityElementsHidden
        class={`w-px self-stretch bg-border ${props.class ?? ""}`}
      />
    </If>
  );
}
