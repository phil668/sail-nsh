import { Scroll, Text, View, type JSX } from "nsh";
import {
  Dialog as BaseDialog,
  Sheet as BaseSheet,
  type Placement,
  type SheetDetent,
} from "nsh/base";
import { IconButton } from "./Button";

export interface PopupProps {
  /** Controlled open visibility. */
  open: boolean;
  /** Syncs controlled state on backdrop press, swipe, Escape, or close button. */
  onOpenChange: (open: boolean) => void;
  /** Screen edge the popup slides from (default: `"bottom"`). */
  side?: Placement;
  /** Optional header title (also used as `accessibilityLabel`). */
  title?: string;
  /** Optional subtitle below the title. */
  description?: string;
  /** Rounded corners on the open edge (default: `true`). */
  round?: boolean;
  /** Shows a drag grabber pill on bottom popups (default: `true` for bottom). */
  grabber?: boolean;
  /** Allows downward swipe to dismiss on bottom popups (default: `true` for bottom). */
  closeOnSwipe?: boolean;
  /** Optional snap detents for bottom sheets (e.g. `["medium", "large"]`). */
  detents?: SheetDetent[];
  /** Shows top-right close button when header is shown (default: `true`). */
  closable?: boolean;
  /** Allow Escape/Android Back dismissal (default: `true`). */
  closeOnEscape?: boolean;
  /** Allow backdrop tap dismissal (default: `true`). */
  closeOnBackdropPress?: boolean;
  /** Accessible dialog name when `title` is omitted. */
  accessibilityLabel?: string;
  /** Popup body content. */
  children?: JSX.Element;
  /** Optional sticky footer slot. */
  footer?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
}

/**
 * Sail NSH Mobile Popup wrapping `nsh/base` `Sheet`.
 * Aligned with Sail Design for Mobile (`Popup 弹出层`) with bottom/top/left/right edge
 * presentations, swipe-to-dismiss, optional detents, and drag grabber.
 */
export function Popup(props: PopupProps) {
  const side = () => props.side ?? "bottom";
  const round = () => props.round ?? true;
  const isBottom = () => side() === "bottom";
  const isHorizontal = () => side() === "left" || side() === "right";
  const showGrabber = () => props.grabber ?? isBottom();
  const closable = () => props.closable ?? true;

  const cornerClass = () => {
    if (!round()) return "";
    switch (side()) {
      case "bottom":
        return "rounded-t-(--radius-lg) border-t";
      case "top":
        return "rounded-b-(--radius-lg) border-b";
      case "left":
        return "rounded-r-(--radius-lg) border-r";
      case "right":
        return "rounded-l-(--radius-lg) border-l";
    }
  };

  return (
    <BaseSheet
      open={props.open}
      onOpenChange={(e) => props.onOpenChange(e.open)}
      side={side()}
      detents={isBottom() ? props.detents : undefined}
      closeOnEscape={props.closeOnEscape ?? true}
      closeOnBackdropPress={props.closeOnBackdropPress ?? true}
      closeOnSwipe={props.closeOnSwipe ?? isBottom()}
      grabber={showGrabber()}
      grabberClass="items-center pt-2.5 pb-1"
      grabberContent={<View class="h-1 w-9 rounded-(--radius-full) bg-border-strong" />}
      accessibilityLabel={props.accessibilityLabel ?? props.title ?? "Popup"}
      testID={props.testID}
      backdropClass="bg-scrim"
      popupClass={`bg-card border-border shadow-xl ${cornerClass()} ${
        isHorizontal() ? "w-80 max-w-[85%] h-full" : "w-full max-h-[85%]"
      }`}
      footerClass="flex-row items-center justify-end gap-2 border-t border-border-subtle px-4 py-3 bg-card"
      footer={props.footer}
    >
      <View class="flex-1">
        <If when={props.title !== undefined || props.description !== undefined}>
          <View class="flex-row items-start justify-between gap-3 border-b border-border-subtle px-4 py-3">
            <View class="flex-1 gap-0.5">
              <If when={props.title !== undefined}>
                <Text role="header" class="text-base leading-6 font-semibold text-foreground">
                  {props.title}
                </Text>
              </If>
              <If when={props.description !== undefined}>
                <Text class="text-xs leading-4 text-text-tertiary">{props.description}</Text>
              </If>
            </View>
            <If when={closable()}>
              <IconButton
                icon="close"
                size="sm"
                variant="ghost"
                accessibilityLabel="Close popup"
                onPress={() => props.onOpenChange(false)}
              />
            </If>
          </View>
        </If>
        <Scroll class="flex-1" contentClass="p-4 gap-4">
          {props.children}
        </Scroll>
      </View>
    </BaseSheet>
  );
}

export interface OverlayProps {
  /** Controlled scrim visibility. */
  open: boolean;
  /** Syncs controlled state on backdrop press or Escape/Back. */
  onOpenChange: (open: boolean) => void;
  /** Allow dismissing when pressing the backdrop scrim (default: `true`). */
  closeOnBackdropPress?: boolean;
  /** Allow Escape/Back dismissal (default: `true`). */
  closeOnEscape?: boolean;
  /** Accessible label for the modal overlay. */
  accessibilityLabel?: string;
  /** Centered content rendered above the scrim. */
  children?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
}

/**
 * Sail NSH Mobile Overlay wrapping `nsh/base` `Dialog`.
 * Aligned with Sail Design for Mobile (`Overlay 遮罩`) for modal scrims with custom centered views.
 */
export function Overlay(props: OverlayProps) {
  return (
    <BaseDialog
      open={props.open}
      onOpenChange={(e) => props.onOpenChange(e.open)}
      closeOnEscape={props.closeOnEscape ?? true}
      closeOnBackdropPress={props.closeOnBackdropPress ?? true}
      accessibilityLabel={props.accessibilityLabel ?? "Overlay"}
      animation="fade"
      testID={props.testID}
      backdropClass="bg-scrim"
      class="m-auto items-center justify-center p-6"
    >
      {props.children}
    </BaseDialog>
  );
}
