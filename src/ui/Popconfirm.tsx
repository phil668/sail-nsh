import { signal, Text, View, type JSX } from "nsh";
import { Popover as BasePopover, type Align, type Placement } from "nsh/base";
import { Button } from "./Button";
import { Icon, type IconName, type IconTone } from "./Icon";
import { sailPopupEnding, sailPopupStarting, sailPopupSurface } from "./motion";

export type PopconfirmTone = "warning" | "danger" | "info";

export interface PopconfirmProps {
  /** Short confirmation question naming the action and object. */
  title: string;
  /** Optional supporting consequence explanation. */
  description?: string;
  /** Severity tone controlling icon and confirm button treatment (default: `"warning"`). */
  tone?: PopconfirmTone;
  /** Verb label on the confirm button (default: `"Confirm"`). */
  confirmLabel?: string;
  /** Label on the cancel button (default: `"Cancel"`). */
  cancelLabel?: string;
  /** Placement relative to trigger (default: `"top"`). */
  placement?: Placement;
  /** Alignment along edge (default: `"center"`). */
  align?: Align;
  /** Trigger element that opens the confirmation popover. */
  trigger: JSX.Element;
  /** Layout classes on the host. */
  class?: string;
  /** Called when the user confirms. */
  onConfirm?: () => void;
  /** Called when the user cancels. */
  onCancel?: () => void;
}

function iconFor(tone: PopconfirmTone): { name: IconName; tone: IconTone } {
  switch (tone) {
    case "danger":
      return { name: "alert-circle", tone: "destructive" };
    case "info":
      return { name: "info", tone: "info" };
    case "warning":
      return { name: "alert-triangle", tone: "warning" };
  }
}

/**
 * Sail NSH anchored Popconfirm wrapping `nsh/base` `Popover`.
 * Ideal for lightweight inline confirmations (such as removing a table row or tag).
 */
export function Popconfirm(props: PopconfirmProps) {
  const open = signal(false);
  const tone = () => props.tone ?? "warning";
  const glyph = () => iconFor(tone());

  const cancel = () => {
    open.set(false);
    props.onCancel?.();
  };

  const confirm = () => {
    open.set(false);
    props.onConfirm?.();
  };

  return (
    <BasePopover
      open={open()}
      onOpenChange={(e) => open.set(e.open)}
      placement={props.placement ?? "top"}
      align={props.align ?? "center"}
      offset={6}
      trigger={props.trigger}
      class={props.class}
      popupClass={`w-72 p-4 gap-3 ${sailPopupSurface}`}
      popupStartingClass={sailPopupStarting}
      popupEndingClass={sailPopupEnding}
    >
      <View class="flex-row items-start gap-2.5">
        <View class="pt-0.5">
          <Icon name={glyph().name} size="md" tone={glyph().tone} />
        </View>
        <View class="flex-1 gap-1">
          <Text class="text-sm leading-5 font-medium text-popover-foreground">
            {props.title}
          </Text>
          <If when={props.description !== undefined}>
            <Text class="text-xs leading-4 text-text-secondary">{props.description}</Text>
          </If>
        </View>
      </View>
      <View class="flex-row items-center justify-end gap-2">
        <Button
          size="sm"
          variant="outline"
          label={props.cancelLabel ?? "Cancel"}
          onPress={cancel}
        />
        <Button
          size="sm"
          variant={tone() === "danger" ? "danger" : "primary"}
          label={props.confirmLabel ?? "Confirm"}
          onPress={confirm}
        />
      </View>
    </BasePopover>
  );
}
