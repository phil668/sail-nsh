import { signal, Text, View, type ViewRef } from "nsh";
import { Select as BaseSelect, type SelectItem } from "nsh/base";
import { Icon, type IconSize } from "./Icon";
import {
  colorMotion,
  sailFocusRing,
  sailPopupEnding,
  sailPopupStarting,
  sailPopupSurface,
} from "./motion";
import type { InputSize } from "./Input";

export type SelectOption = SelectItem;

export interface SelectProps {
  /** Selectable options (supports optional `group` and `disabled`). */
  items: SelectOption[];
  /** Controlled selected option value. */
  value?: string | null;
  /** Initial uncontrolled value. */
  defaultValue?: string | null;
  /** Placeholder shown when no option is selected. */
  placeholder?: string;
  /** Size tier matching Sail Button/Input (`sm` 24pt, `md` 32pt, `lg` 40pt; default: `"md"`). */
  size?: InputSize;
  /** Enables inline option search inside the dropdown panel. */
  searchable?: boolean;
  /** Placeholder for the search field. */
  searchPlaceholder?: string;
  /** Shows a clear button when an option is selected. */
  cleanable?: boolean;
  /** Marks the select invalid. */
  invalid?: boolean;
  /** Disables opening and selection. */
  disabled?: boolean;
  /** Accessible name (set automatically by `Field`). */
  accessibilityLabel?: string;
  /** Ref to help/error text. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller (width, flex, margin). */
  class?: string;
  /** Called when selection changes. */
  onChange?: (event: { value: string | null }) => void;
}

const SIZE_TRIGGER: Record<InputSize, string> = {
  sm: "min-h-6 px-2 text-xs leading-4",
  md: "min-h-8 px-2.5 text-sm leading-5",
  lg: "min-h-10 px-3 text-base leading-6",
};

const SIZE_ICON: Record<InputSize, IconSize> = {
  sm: "sm",
  md: "md",
  lg: "lg",
};

const SIZE_ITEM_PAD: Record<InputSize, string> = {
  sm: "px-2 py-1.5 text-xs leading-4",
  md: "px-2.5 py-1.5 text-sm leading-5",
  lg: "px-3 py-2 text-base leading-6",
};

/**
 * Sail NSH Select wrapping `nsh/base` `Select`.
 * Preserves native desktop popup width matching the trigger, keyboard navigation,
 * typeahead, Escape dismissal, and SVG chevron indicator.
 */
export function Select(props: SelectProps) {
  const size = () => props.size ?? "md";
  const open = signal(false);

  const selectedTitle = () => {
    const val = props.value;
    if (val === null || val === undefined) return null;
    return props.items.find((item) => item.value === val)?.title ?? null;
  };

  const triggerBorder = () => {
    if (props.disabled) return "border-border-strong bg-surface-subtle";
    if (props.invalid) return "border-destructive bg-card";
    if (open()) return "border-foreground bg-card";
    return "border-input bg-card hover:border-foreground";
  };

  return (
    <BaseSelect
      items={props.items}
      value={props.value}
      defaultValue={props.defaultValue}
      placeholder={props.placeholder}
      searchable={props.searchable}
      searchPlaceholder={props.searchPlaceholder ?? "Search…"}
      cleanable={props.cleanable}
      disabled={props.disabled}
      open={open()}
      onOpenChange={(e) => open.set(e.open)}
      onChange={props.onChange}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
      testID={props.testID}
      offset={4}
      class={`w-full flex-row items-center gap-1 ${props.class ?? ""}`}
      trigger={
        <View
          class={`flex-1 flex-row items-center justify-between gap-2 rounded-(--radius) border ${SIZE_TRIGGER[size()]} ${triggerBorder()} ${colorMotion} ${sailFocusRing}`}
        >
          <Text
            class={`flex-1 truncate ${
              props.disabled
                ? "text-text-disabled"
                : selectedTitle()
                  ? "text-foreground"
                  : "text-text-tertiary"
            }`}
          >
            {selectedTitle() ?? props.placeholder ?? "Select an option"}
          </Text>
          <Icon
            name={open() ? "chevron-up" : "chevron-down"}
            size={SIZE_ICON[size()]}
            tone={props.disabled ? "disabled" : "tertiary"}
          />
        </View>
      }
      popupClass={`py-1.5 ${sailPopupSurface}`}
      popupStartingClass={sailPopupStarting}
      popupEndingClass={sailPopupEnding}
      backdropClass="bg-transparent"
      listClass="max-h-64"
      searchClass="mx-2 mb-1.5 min-h-8 rounded-(--radius) border border-input bg-card px-2.5 text-sm text-foreground placeholder:text-text-tertiary"
      groupClass="px-2.5 pt-2 pb-1 text-xs font-medium text-text-tertiary"
      itemClass={`group flex-row items-center justify-between gap-2 ${SIZE_ITEM_PAD[size()]} text-foreground hover:bg-surface-subtle focus:bg-surface-subtle selected:bg-primary-light selected:text-primary disabled:text-text-disabled ${colorMotion}`}
      clearButtonClass="size-5 items-center justify-center rounded-(--radius-full) hover:bg-surface-hover"
      clearButton={<Icon name="x" size="xs" tone="tertiary" />}
      empty={
        <View class="items-center py-4">
          <Text class="text-xs text-text-tertiary">No matching options</Text>
        </View>
      }
      renderItem={(entry) => (
        <View class="w-full flex-row items-center justify-between gap-2">
          <Text
            class={`flex-1 ${
              entry.disabled
                ? "text-text-disabled"
                : "text-foreground group-selected:font-medium group-selected:text-primary"
            }`}
          >
            {entry.title}
          </Text>
          <If when={props.value === entry.value}>
            <Icon name="check" size="sm" tone="primary" />
          </If>
        </View>
      )}
    />
  );
}
