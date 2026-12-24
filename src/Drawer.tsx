import { safeArea, Scroll, Text, View, type JSX } from "nsh";
import { Sheet as BaseSheet, type Placement } from "nsh/base";
import { IconButton } from "./Button";
import { isMobileUI } from "./platform";

export type DrawerSize = "sm" | "md" | "lg";

export interface DrawerProps {
  /** Controlled open state. */
  open: boolean;
  /** Syncs controlled state when closed by Escape, backdrop press, or close button. */
  onOpenChange: (open: boolean) => void;
  /** Drawer title shown in the header and used as `accessibilityLabel`. */
  title: string;
  /** Optional subtitle under the title. */
  subtitle?: string;
  /** Edge the drawer slides from (default: `"right"`). */
  side?: Placement;
  /** Width tier for left/right drawers (`sm` 400pt, `md` 520pt default, `lg` 720pt). */
  size?: DrawerSize;
  /** Show top-right close icon button (default: `true`). */
  closable?: boolean;
  /** Allow Escape dismissal (default: `true`). */
  closeOnEscape?: boolean;
  /** Allow backdrop dismissal (default: `true`). */
  closeOnBackdropPress?: boolean;
  /** Wraps children in a padded vertical Scroll view (default: `true`). Set `false` for custom scroll regions. */
  scroll?: boolean;
  /** Scrollable body content. */
  children?: JSX.Element;
  /** Optional pinned footer actions. */
  footer?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
}

const WIDTH_CLASS: Record<DrawerSize, string> = {
  sm: "w-[320px] max-w-[85%]",
  md: "w-[520px] max-w-[92%]",
  lg: "w-[720px] max-w-[96%]",
};

/**
 * Sail NSH Drawer (edge sheet) wrapping `nsh/base` `Sheet`.
 */
export function Drawer(props: DrawerProps) {
  const side = () => props.side ?? (isMobileUI() ? "bottom" : "right");
  const size = () => props.size ?? "md";
  const closable = () => props.closable ?? true;
  const isHorizontal = () => side() === "left" || side() === "right";
  const isBottom = () => side() === "bottom";

  return (
    <BaseSheet
      open={props.open}
      onOpenChange={(e) => props.onOpenChange(e.open)}
      side={side()}
      closeOnEscape={props.closeOnEscape ?? true}
      closeOnBackdropPress={props.closeOnBackdropPress ?? true}
      closeOnSwipe={isBottom()}
      grabber={isBottom()}
      grabberClass="items-center pt-2 pb-1"
      grabberContent={<View class="h-1 w-9 rounded-(--radius-full) bg-border-strong" />}
      accessibilityLabel={props.title}
      testID={props.testID}
      backdropClass="bg-scrim"
      popupClass={`bg-card border-border shadow-xl ${
        isHorizontal()
          ? `${WIDTH_CLASS[size()]} h-full ${side() === "right" ? "border-l" : "border-r"}`
          : "w-full max-h-[80%] border-t rounded-t-(--radius-lg)"
      }`}
      footerClass="flex-row items-center justify-end gap-2 border-t border-border-subtle px-5 py-3.5 bg-card"
      footer={props.footer}
    >
      <View
        class="flex-1"
        style={isHorizontal() && safeArea().top > 0 ? { paddingTop: safeArea().top } : undefined}
      >
        <View class="flex-row items-center justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
          <View class="flex-1 gap-0.5">
            <Text role="header" class="text-base leading-6 font-semibold text-foreground">
              {props.title}
            </Text>
            <If when={props.subtitle !== undefined}>
              <Text class="text-xs leading-4 text-text-tertiary">{props.subtitle}</Text>
            </If>
          </View>
          <If when={closable()}>
            <IconButton
              icon="close"
              size="sm"
              variant="ghost"
              accessibilityLabel="Close drawer"
              onPress={() => props.onOpenChange(false)}
            />
          </If>
        </View>
        <If
          when={props.scroll ?? true}
          else={<View class="flex-1 min-h-0">{props.children}</View>}
        >
          <Scroll class="flex-1" contentClass="p-5 gap-4">
            {props.children}
          </Scroll>
        </If>
      </View>
    </BaseSheet>
  );
}
