import { Text, View } from "nsh";
import { Button as BaseButton, Sheet as BaseSheet } from "nsh/base";
import { Icon, type IconName } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import { triggerSelectionHaptic } from "./platform";

export interface ActionSheetAction {
  /** Stable action identifier. */
  id: string;
  /** Action label text. */
  label: string;
  /** Optional supporting sublabel below the label. */
  description?: string;
  /** Optional leading icon. */
  icon?: IconName;
  /** Destructive action styled in `text-destructive`. */
  destructive?: boolean;
  /** Disables selection. */
  disabled?: boolean;
}

export interface ActionSheetProps {
  /** Controlled open visibility. */
  open: boolean;
  /** Syncs controlled state on dismiss or selection. */
  onOpenChange: (open: boolean) => void;
  /** Optional title explaining the sheet's context. */
  title?: string;
  /** Optional secondary description below the title. */
  description?: string;
  /** Ordered list of touch-sized action rows. */
  actions: ActionSheetAction[];
  /** Label for the separated cancel button (default: `"Cancel"`). Set `null` to hide. */
  cancelLabel?: string | null;
  /** Invoked when an action is selected. */
  onSelect: (action: ActionSheetAction) => void;
  /** Stable test identifier. */
  testID?: string;
}

/**
 * Sail NSH Mobile ActionSheet wrapping `nsh/base` `Sheet`.
 * Presents touch-sized (48pt) contextual commands from the bottom edge with a separated cancel row.
 */
export function ActionSheet(props: ActionSheetProps) {
  const cancelLabel = () => (props.cancelLabel === undefined ? "Cancel" : props.cancelLabel);

  return (
    <BaseSheet
      open={props.open}
      onOpenChange={(e) => props.onOpenChange(e.open)}
      side="bottom"
      closeOnEscape
      closeOnBackdropPress
      closeOnSwipe
      grabber
      grabberClass="items-center pt-2 pb-1"
      grabberContent={<View class="h-1 w-9 rounded-(--radius-full) bg-border-strong" />}
      accessibilityLabel={props.title ?? "Action sheet"}
      testID={props.testID}
      backdropClass="bg-scrim"
      popupClass="w-full rounded-t-(--radius-lg) border-t border-border bg-card shadow-xl"
    >
      <View class="w-full pb-2">
        <If when={props.title !== undefined || props.description !== undefined}>
          <View class="items-center gap-0.5 border-b border-border-subtle px-4 py-3">
            <If when={props.title !== undefined}>
              <Text role="header" class="text-sm leading-5 font-semibold text-foreground">
                {props.title}
              </Text>
            </If>
            <If when={props.description !== undefined}>
              <Text class="text-center text-xs leading-4 text-text-tertiary">
                {props.description}
              </Text>
            </If>
          </View>
        </If>

        <Each of={props.actions} key={(a) => a.id}>
          {(action, index) => (
            <BaseButton
              disabled={action().disabled}
              accessibilityLabel={action().label}
              onPress={() => {
                triggerSelectionHaptic();
                props.onOpenChange(false);
                props.onSelect(action());
              }}
              class={`min-h-12 w-full items-center justify-center px-4 py-3 hover:bg-surface-hover active:bg-surface-active disabled:hover:bg-transparent ${
                index() < props.actions.length - 1 ? "border-b border-border-subtle" : ""
              } ${colorMotion} ${sailFocusRing}`}
            >
              <View class="items-center gap-0.5">
                <View class="flex-row items-center gap-2">
                  <If when={action().icon}>
                    {(name) => (
                      <Icon
                        name={name()}
                        size="md"
                        tone={
                          action().disabled
                            ? "disabled"
                            : action().destructive
                              ? "destructive"
                              : "foreground"
                        }
                      />
                    )}
                  </If>
                  <Text
                    class={`text-base leading-6 font-medium ${
                      action().disabled
                        ? "text-text-disabled"
                        : action().destructive
                          ? "text-destructive"
                          : "text-foreground"
                    }`}
                  >
                    {action().label}
                  </Text>
                </View>
                <If when={action().description !== undefined}>
                  <Text class="text-xs leading-4 text-text-tertiary">{action().description}</Text>
                </If>
              </View>
            </BaseButton>
          )}
        </Each>

        <If when={cancelLabel() !== null}>
          <View class="h-2 w-full bg-surface-subtle" />
          <BaseButton
            accessibilityLabel={cancelLabel() ?? "Cancel"}
            onPress={() => {
              triggerSelectionHaptic();
              props.onOpenChange(false);
            }}
            class={`min-h-12 w-full items-center justify-center px-4 py-3 hover:bg-surface-hover active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
          >
            <Text class="text-base leading-6 font-medium text-text-secondary">
              {cancelLabel()}
            </Text>
          </BaseButton>
        </If>
      </View>
    </BaseSheet>
  );
}
