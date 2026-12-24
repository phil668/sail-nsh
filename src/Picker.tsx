import { Scroll, signal, Text, View } from "nsh";
import { Button as BaseButton, Sheet as BaseSheet } from "nsh/base";
import { Icon } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import { triggerSelectionHaptic } from "./platform";

export interface PickerOption {
  /** Option value. */
  value: string;
  /** Visible option label. */
  label: string;
  /** Optional secondary hint text. */
  description?: string;
  /** Disables selecting this option. */
  disabled?: boolean;
}

export interface PickerColumn {
  /** Column identifier. */
  key: string;
  /** Optional column header label (for multi-column pickers). */
  title?: string;
  /** Selectable options in this column. */
  options: PickerOption[];
}

export interface PickerProps {
  /** Controlled open visibility of the picker sheet. */
  open: boolean;
  /** Syncs open state on Cancel, Confirm, Escape, or backdrop dismiss. */
  onOpenChange: (open: boolean) => void;
  /** One or more selectable columns (single column for simple choice, multi-column for compound values). */
  columns: PickerColumn[];
  /** Controlled selected values (one string per column). */
  value: string[];
  /** Header title shown between Cancel and Confirm. */
  title?: string;
  /** Confirm button label (default: `"Confirm"`). */
  confirmLabel?: string;
  /** Cancel button label (default: `"Cancel"`). */
  cancelLabel?: string;
  /** Invoked when Confirm is pressed with the chosen column values. */
  onConfirm: (values: string[]) => void;
  /** Stable test identifier. */
  testID?: string;
}

/**
 * Sail NSH Mobile Picker wrapping `nsh/base` `Sheet`.
 * Aligned with Sail Design for Mobile (`Picker 选择器`): bottom sheet with Cancel / Title / Confirm
 * bar and one or more touch-sized selectable columns with keyboard & screen-reader support.
 */
export function Picker(props: PickerProps) {
  const draft = signal<string[]>(props.value);

  const openDraftForColumn = (colIndex: number, fallback: string) => {
    const current = draft();
    return current[colIndex] ?? props.value[colIndex] ?? fallback;
  };

  const selectInColumn = (colIndex: number, val: string) => {
    triggerSelectionHaptic();
    const base = props.columns.map(
      (col, idx) => draft()[idx] ?? props.value[idx] ?? col.options[0]?.value ?? "",
    );
    base[colIndex] = val;
    draft.set(base);
  };

  const handleConfirm = () => {
    triggerSelectionHaptic();
    const resolved = props.columns.map(
      (col, idx) => draft()[idx] ?? props.value[idx] ?? col.options[0]?.value ?? "",
    );
    props.onConfirm(resolved);
    props.onOpenChange(false);
  };

  return (
    <BaseSheet
      open={props.open}
      onOpenChange={(e) => {
        if (e.open) {
          draft.set([...props.value]);
        }
        props.onOpenChange(e.open);
      }}
      onOpen={() => draft.set([...props.value])}
      side="bottom"
      closeOnEscape
      closeOnBackdropPress
      closeOnSwipe
      grabber
      grabberClass="items-center pt-2 pb-1"
      grabberContent={<View class="h-1 w-9 rounded-(--radius-full) bg-border-strong" />}
      accessibilityLabel={props.title ?? "Picker"}
      testID={props.testID}
      backdropClass="bg-scrim"
      popupClass="w-full rounded-t-(--radius-lg) border-t border-border bg-card shadow-xl"
    >
      <View class="w-full">
        <View class="min-h-12 flex-row items-center justify-between border-b border-border-subtle px-2">
          <BaseButton
            accessibilityLabel={props.cancelLabel ?? "Cancel"}
            onPress={() => {
              triggerSelectionHaptic();
              props.onOpenChange(false);
            }}
            class={`min-h-11 items-center justify-center rounded-(--radius) px-3 hover:bg-surface-hover active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
          >
            <Text class="text-sm leading-5 text-text-secondary">
              {props.cancelLabel ?? "Cancel"}
            </Text>
          </BaseButton>
          <Text role="header" class="text-base leading-6 font-semibold text-foreground">
            {props.title ?? "Select"}
          </Text>
          <BaseButton
            accessibilityLabel={props.confirmLabel ?? "Confirm"}
            onPress={handleConfirm}
            class={`min-h-11 items-center justify-center rounded-(--radius) px-3 hover:bg-primary-light active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
          >
            <Text class="text-sm leading-5 font-semibold text-primary">
              {props.confirmLabel ?? "Confirm"}
            </Text>
          </BaseButton>
        </View>

        <View class="w-full flex-row">
          <Each of={props.columns} key={(c) => c.key}>
            {(col, colIndex) => (
              <View
                class={`flex-1 ${
                  colIndex() < props.columns.length - 1 ? "border-r border-border-subtle" : ""
                }`}
              >
                <If when={col().title !== undefined}>
                  <View class="border-b border-border-subtle bg-surface-subtle px-3 py-1.5">
                    <Text class="text-center text-xs leading-4 font-medium text-text-tertiary">
                      {col().title}
                    </Text>
                  </View>
                </If>
                <Scroll class="max-h-60" contentClass="py-1.5">
                  <Each of={col().options} key={(o) => o.value}>
                    {(opt) => {
                      const active = () =>
                        openDraftForColumn(colIndex(), col().options[0]?.value ?? "") ===
                        opt().value;
                      return (
                        <BaseButton
                          disabled={opt().disabled}
                          selected={active()}
                          accessibilityLabel={opt().label}
                          onPress={() => selectInColumn(colIndex(), opt().value)}
                          class={`mx-2 my-0.5 min-h-11 flex-row items-center justify-between gap-2 rounded-(--radius) px-3 py-2 ${
                            active()
                              ? "bg-primary-light"
                              : "bg-transparent hover:bg-surface-subtle active:bg-surface-hover"
                          } disabled:opacity-40 ${colorMotion} ${sailFocusRing}`}
                        >
                          <View class="flex-1 gap-0.5">
                            <Text
                              class={`text-sm leading-5 ${
                                opt().disabled
                                  ? "text-text-disabled"
                                  : active()
                                    ? "font-semibold text-primary"
                                    : "text-foreground"
                              }`}
                            >
                              {opt().label}
                            </Text>
                            <If when={opt().description !== undefined}>
                              <Text class="text-xs leading-4 text-text-tertiary">
                                {opt().description}
                              </Text>
                            </If>
                          </View>
                          <If when={active()}>
                            <Icon name="check" size="sm" tone="primary" />
                          </If>
                        </BaseButton>
                      );
                    }}
                  </Each>
                </Scroll>
              </View>
            )}
          </Each>
        </View>
      </View>
    </BaseSheet>
  );
}
