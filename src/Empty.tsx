import { Text, View, type JSX } from "nsh";
import { Icon, type IconName } from "./Icon";

export type EmptySize = "sm" | "md" | "lg";

export interface EmptyProps {
  /** Headline describing the empty state. */
  title: string;
  /** Optional guidance explaining why it is empty or what to do next. */
  description?: string;
  /** Icon rendered inside the Sail empty-state emblem (default: `"inbox"`). */
  icon?: IconName;
  /** Vertical breathing room tier (`sm`, `md` default, `lg`). */
  size?: EmptySize;
  /** Optional primary/secondary action buttons. */
  actions?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

const PAD: Record<EmptySize, string> = {
  sm: "py-6 px-4 gap-2",
  md: "py-10 px-6 gap-3",
  lg: "py-16 px-8 gap-4",
};

/**
 * Sail NSH Empty state component for lists, tables, search results, and panels.
 */
export function Empty(props: EmptyProps) {
  const size = () => props.size ?? "md";

  return (
    <View class={`w-full items-center justify-center ${PAD[size()]} ${props.class ?? ""}`}>
      <View class="size-12 items-center justify-center rounded-(--radius-full) bg-surface-subtle">
        <Icon name={props.icon ?? "inbox"} size="xl" tone="tertiary" />
      </View>
      <View class="items-center gap-1">
        <Text class="text-base leading-6 font-medium text-foreground">{props.title}</Text>
        <If when={props.description !== undefined}>
          <Text class="max-w-sm text-center text-xs leading-5 text-text-tertiary">
            {props.description}
          </Text>
        </If>
      </View>
      <If when={props.actions !== undefined}>
        <View class="mt-1 flex-row items-center gap-2">{props.actions}</View>
      </If>
    </View>
  );
}
