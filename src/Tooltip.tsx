import { Text, View } from "nsh";
import { Tooltip as BaseTooltip, type Align, type Placement } from "nsh/base";

export interface TooltipProps {
  /** Short explanatory text shown when hovering or focusing the owner control. */
  content: string;
  /** Optional keyboard shortcut rendered in monospace beside the label. */
  shortcut?: string;
  /** Placement relative to owner control (default: `"top"`). */
  placement?: Placement;
  /** Alignment along edge (default: `"center"`). */
  align?: Align;
  /** Hover rest delay in milliseconds (default: `400`). */
  delay?: number;
  /** Disables tooltip display. */
  disabled?: boolean;
}

/**
 * Sail NSH Tooltip wrapping `nsh/base` `Tooltip`.
 * Pass as the `tooltip` prop of any Sail control (e.g. `<IconButton tooltip={<Tooltip content="Settings" shortcut="⌘," />} />`).
 */
export function Tooltip(props: TooltipProps) {
  return (
    <BaseTooltip
      placement={props.placement ?? "top"}
      align={props.align ?? "center"}
      offset={6}
      delay={props.delay ?? 400}
      disabled={props.disabled}
      class="max-w-80 rounded-(--radius) bg-tooltip px-2.5 py-1.5 shadow-md transition-all duration-150 ease-out motion-reduce:transition-none"
      startingClass="opacity-0 scale-95 motion-reduce:scale-100"
      endingClass="opacity-0 scale-95 motion-reduce:scale-100"
    >
      <View class="flex-row items-center gap-2">
        <Text class="text-xs leading-4 text-tooltip-foreground">{props.content}</Text>
        <If when={props.shortcut !== undefined}>
          <Text class="font-mono text-xs leading-4 text-tooltip-foreground/75">
            {props.shortcut}
          </Text>
        </If>
      </View>
    </BaseTooltip>
  );
}
