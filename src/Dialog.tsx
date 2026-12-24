import { Text, View, type JSX } from "nsh";
import { AlertDialog, Dialog as BaseDialog, type AlertDialogPresentation } from "nsh/base";
import { IconButton } from "./Button";
import { isMobileUI } from "./platform";

export type DialogSize = "sm" | "md" | "lg";

export interface DialogProps {
  /** Controlled visibility of the dialog. */
  open: boolean;
  /** Keeps controlled `open` in sync on Escape, backdrop press, or close button. */
  onOpenChange: (open: boolean) => void;
  /** Dialog title shown in header and exposed as `accessibilityLabel`. */
  title: string;
  /** Optional subtitle exposed as `accessibilityDescription`. */
  description?: string;
  /** Sail width tier (`sm` 480pt default, `md` 640pt, `lg` 800pt). */
  size?: DialogSize;
  /** Show top-right close button (default: `true`). */
  closable?: boolean;
  /** Allow Escape to close (default: `true`). */
  closeOnEscape?: boolean;
  /** Allow clicking outside to close (default: `true`). */
  closeOnBackdropPress?: boolean;
  /** Dialog body content. */
  children?: JSX.Element;
  /** Footer actions (Cancel first, primary verb last). */
  footer?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
}

const WIDTH_CLASS: Record<DialogSize, string> = {
  sm: "w-[480px] max-w-full",
  md: "w-[640px] max-w-full",
  lg: "w-[800px] max-w-full",
};

/**
 * Sail NSH modal Dialog wrapping `nsh/base` `Dialog`.
 * Follows NSH Desktop conventions: transparent backdrop on desktops (border + shadow
 * separate the surface), scrim backdrop on phones, automatic focus trap & return.
 */
export function Dialog(props: DialogProps) {
  const size = () => props.size ?? "sm";
  const closable = () => props.closable ?? true;

  return (
    <BaseDialog
      open={props.open}
      onOpenChange={(e) => props.onOpenChange(e.open)}
      closeOnEscape={props.closeOnEscape ?? true}
      closeOnBackdropPress={props.closeOnBackdropPress ?? true}
      accessibilityLabel={props.title}
      accessibilityDescription={props.description}
      animation="fade"
      testID={props.testID}
      backdropClass={isMobileUI() ? "bg-scrim" : "bg-transparent"}
      class={`m-auto ${
        isMobileUI() ? "w-[340px] max-w-[92%] rounded-(--radius-lg)" : `${WIDTH_CLASS[size()]} rounded-(--radius)`
      } overflow-hidden border border-border bg-popover shadow-xl`}
    >
      <View class="flex-row items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
        <View class="flex-1 gap-1">
          <Text role="header" class="text-lg leading-6 font-semibold text-popover-foreground">
            {props.title}
          </Text>
          <If when={props.description !== undefined}>
            <Text class="text-sm leading-5 text-text-secondary">{props.description}</Text>
          </If>
        </View>
        <If when={closable()}>
          <IconButton
            icon="close"
            size="sm"
            variant="ghost"
            accessibilityLabel="Close dialog"
            onPress={() => props.onOpenChange(false)}
          />
        </If>
      </View>
      <View class="gap-4 px-6 py-5">{props.children}</View>
      <If when={props.footer !== undefined}>
        <View class="flex-row items-center justify-end gap-2 border-t border-border-subtle px-6 py-4">
          {props.footer}
        </View>
      </If>
    </BaseDialog>
  );
}

export interface ConfirmOptions {
  /** Specific action & object in the title (e.g. `"Delete workspace “Acme”?"`). */
  title: string;
  /** Consequence copy (e.g. `"This cannot be undone."`). */
  description?: string;
  /** Verb label for the confirm button (e.g. `"Delete"`). */
  confirmLabel: string;
  /** Label for cancel button (default: `"Cancel"`). */
  cancelLabel?: string;
  /** Mark confirm action destructive (default: `false`). */
  destructive?: boolean;
  /** Native alert dialog or mobile action sheet presentation (default: `"alert"`). */
  presentation?: AlertDialogPresentation;
}

/**
 * Platform-native confirmation alert wrapping `nsh/base` `AlertDialog.show`.
 * Use for irreversible or consequential decisions instead of a custom red dialog.
 */
export async function confirmAction(options: ConfirmOptions): Promise<boolean> {
  const { action } = await AlertDialog.show({
    title: options.title,
    description: options.description,
    presentation: options.presentation,
    actions: [
      { id: "cancel", label: options.cancelLabel ?? "Cancel", role: "cancel" },
      {
        id: "confirm",
        label: options.confirmLabel,
        role: options.destructive ? "destructive" : "default",
      },
    ],
  });
  return action === "confirm";
}
