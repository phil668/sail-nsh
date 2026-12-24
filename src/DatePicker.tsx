import { signal, Text, View, type JSX, type ViewRef } from "nsh";
import {
  Calendar as BaseCalendar,
  DatePicker as BaseDatePicker,
  type CalendarEntry,
  type CalendarValue,
  type DateMatcher,
  type DatePickerValue,
  type DateRangePreset,
  type MenuPresentation,
  type TimePrecision,
} from "nsh/base";
import { Icon, type IconSize } from "./Icon";
import {
  colorMotion,
  sailFocusRing,
  sailPopupEnding,
  sailPopupStarting,
  sailPopupSurface,
} from "./motion";
import { adaptivePresentation, isMobileUI } from "./platform";
import type { InputSize } from "./Input";

export type { CalendarValue, DateMatcher, DatePickerValue, DateRangePreset, TimePrecision };

const WEEKDAY_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function renderCalendarEntry(entry: CalendarEntry): JSX.Element {
  switch (entry.kind) {
    case "previous":
      return <Icon name="arrow-left" size="sm" tone="secondary" />;
    case "next":
      return <Icon name="arrow-right" size="sm" tone="secondary" />;
    case "weekday":
      return (
        <Text class="text-xs leading-4 font-medium text-text-tertiary">
          {WEEKDAY_SHORT[entry.value] ?? ""}
        </Text>
      );
    case "monthToggle":
      return (
        <Text class="text-sm leading-5 font-medium text-foreground">
          {MONTH_SHORT[entry.month - 1] ?? String(entry.month)}
        </Text>
      );
    case "yearToggle":
      return (
        <Text class="text-sm leading-5 font-medium text-foreground tabular-nums">
          {String(entry.year)}
        </Text>
      );
    case "month":
      return (
        <Text class="text-xs leading-4 font-medium group-selected:text-primary-foreground">
          {MONTH_SHORT[entry.value - 1] ?? String(entry.value)}
        </Text>
      );
    case "year":
      return (
        <Text class="text-xs leading-4 font-medium tabular-nums group-selected:text-primary-foreground">
          {String(entry.value)}
        </Text>
      );
    case "day":
      return (
        <Text
          class={`text-xs leading-4 tabular-nums ${
            entry.outside ? "text-text-disabled" : "text-foreground"
          } group-data-range-middle:text-primary group-selected:font-medium group-selected:text-primary-foreground group-data-range-start:text-primary-foreground group-data-range-end:text-primary-foreground group-disabled:text-text-disabled`}
        >
          {String(entry.value)}
        </Text>
      );
  }
}

const SHARED_CALENDAR_CLASSES = {
  calendarClass: "p-3 gap-2",
  headerClass: "flex-row items-center justify-between pb-2 border-b border-border-subtle gap-1",
  bodyClass: "flex-row gap-4 pt-1",
  monthClass: "w-64 gap-1",
  rowClass: "flex-row items-center justify-between gap-0.5",
  itemClass: `group h-8 min-w-8 flex-1 items-center justify-center rounded-(--radius) hover:bg-surface-hover data-today:border data-today:border-primary selected:bg-primary selected:hover:bg-primary-hover data-range-middle:rounded-none data-range-middle:bg-primary-light data-range-middle:hover:bg-primary-light data-range-preview-middle:rounded-none data-range-preview-middle:bg-primary-light/60 data-range-start:rounded-l-(--radius) data-range-start:rounded-r-none data-range-start:bg-primary data-range-end:rounded-r-(--radius) data-range-end:rounded-l-none data-range-end:bg-primary disabled:hover:bg-transparent ${colorMotion} ${sailFocusRing}`,
};

function formatDisplayValue(value: DatePickerValue | undefined, range: boolean): string | null {
  if (value === null || value === undefined) return null;
  if (Array.isArray(value)) {
    const [start, end] = value;
    if (!start && !end) return null;
    if (start && end) return `${start.replace("T", " ")}  →  ${end.replace("T", " ")}`;
    return `${(start ?? "…").replace("T", " ")}  →  ${(end ?? "…").replace("T", " ")}`;
  }
  if (range) return value.replace("T", " ");
  return value.replace("T", " ");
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

export interface DatePickerProps {
  /** Controlled date, date-time, or `[start, end]` range value (ISO strings). */
  value?: DatePickerValue;
  /** Initial uncontrolled value. */
  defaultValue?: DatePickerValue;
  /** Enables picking a `[start, end]` date range. */
  range?: boolean;
  /** Number of months shown side by side (defaults to `2` when `range` is true, else `1`). */
  numberOfMonths?: number;
  /** Enables inline time editing (`"minute"` or `"second"`). */
  timePrecision?: TimePrecision;
  /** Quick shortcut presets rendered in the Sail left shortcuts panel. */
  presets?: DateRangePreset[];
  /** Dates that cannot be picked (weekday array, bounds object, or predicate). */
  disabledMatcher?: DateMatcher;
  /** First day of week (`0` Sunday default to `6` Saturday). */
  firstDayOfWeek?: number;
  /** Shows a clear button beside the trigger when a value is selected. */
  cleanable?: boolean;
  /** Placeholder text when no date is selected. */
  placeholder?: string;
  /** Size tier matching Sail Button/Input/Select (`sm` 24pt, `md` 32pt default, `lg` 40pt on desktop; 36/44/48pt on mobile). */
  size?: InputSize;
  /** Overlay presentation (`"auto"` adapts to popover on desktop, bottom sheet on mobile). */
  presentation?: MenuPresentation;
  /** Marks field invalid with destructive border. */
  invalid?: boolean;
  /** Disables opening and editing. */
  disabled?: boolean;
  /** Accessible name (set automatically by `Field`). */
  accessibilityLabel?: string;
  /** Ref to help/error line. */
  accessibilityDescribedBy?: ViewRef | null;
  /** Optional custom footer slot inside the popup. */
  footer?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when a date, range, preset, or time changes. */
  onChange?: (event: { value: DatePickerValue }) => void;
}

/**
 * Sail NSH DatePicker wrapping `nsh/base` `DatePicker`.
 * Supports single date, date range, date-time editing, Sail shortcuts panel,
 * SVG calendar navigation, and unified popup motion.
 */
export function DatePicker(props: DatePickerProps) {
  const size = () => props.size ?? "md";
  const isRange = () => Boolean(props.range);
  const open = signal(false);
  const display = () => formatDisplayValue(props.value, isRange());
  const presentation = () => adaptivePresentation(props.presentation);
  const triggerSize = () => {
    if (!isMobileUI()) return SIZE_TRIGGER[size()];
    switch (size()) {
      case "sm":
        return "min-h-9 px-3 text-sm leading-5";
      case "lg":
        return "min-h-12 px-4 text-base leading-6";
      default:
        return "min-h-11 px-3.5 text-base leading-6";
    }
  };

  const triggerBorder = () => {
    if (props.disabled) return "border-border-strong bg-surface-subtle";
    if (props.invalid) return "border-destructive bg-card";
    if (open()) return "border-foreground bg-card";
    return "border-input bg-card hover:border-foreground";
  };

  return (
    <BaseDatePicker
      value={props.value}
      defaultValue={props.defaultValue}
      range={isRange()}
      numberOfMonths={props.numberOfMonths ?? (isRange() && !isMobileUI() ? 2 : 1)}
      presentation={presentation()}
      timePrecision={props.timePrecision}
      presets={props.presets}
      disabledMatcher={props.disabledMatcher}
      firstDayOfWeek={props.firstDayOfWeek}
      cleanable={props.cleanable}
      disabled={props.disabled}
      open={open()}
      onOpenChange={(e) => open.set(e.open)}
      onChange={props.onChange}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityDescribedBy={props.accessibilityDescribedBy ?? undefined}
      previousAccessibilityLabel="Previous month"
      nextAccessibilityLabel="Next month"
      clearButtonAccessibilityLabel="Clear date"
      testID={props.testID}
      offset={4}
      class={`w-full flex-row items-center gap-1 ${props.class ?? ""}`}
      trigger={
        <View
          class={`flex-1 flex-row items-center justify-between gap-2 rounded-(--radius) border ${triggerSize()} ${triggerBorder()} ${colorMotion} ${sailFocusRing}`}
        >
          <Text
            class={`flex-1 truncate tabular-nums ${
              props.disabled
                ? "text-text-disabled"
                : display()
                  ? "text-foreground"
                  : "text-text-tertiary"
            }`}
          >
            {display() ??
              props.placeholder ??
              (isRange() ? "Start date  →  End date" : "Select date")}
          </Text>
          <Icon
            name="calendar"
            size={SIZE_ICON[size()]}
            tone={props.disabled ? "disabled" : "tertiary"}
          />
        </View>
      }
      clearButtonClass={`size-6 items-center justify-center rounded-(--radius-full) hover:bg-surface-hover active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
      clearButton={<Icon name="clear" size="xs" tone="tertiary" />}
      popupClass={
        presentation() === "sheet"
          ? "w-full overflow-hidden rounded-t-(--radius-lg) border-t border-border bg-popover shadow-xl"
          : `overflow-hidden ${sailPopupSurface}`
      }
      popupStartingClass={sailPopupStarting}
      popupEndingClass={sailPopupEnding}
      backdropClass={presentation() === "sheet" ? "bg-scrim" : "bg-transparent"}
      contentClass="flex-row items-stretch"
      presetsClass="min-w-32 gap-1.5 border-r border-border-subtle p-3 bg-card"
      presetClass={`w-full items-start rounded-(--radius-micro) bg-surface-subtle px-2.5 py-1.5 text-xs leading-4 text-foreground hover:bg-surface-hover active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
      presetDescriptionClass="text-xs leading-4 text-text-tertiary tabular-nums"
      calendarClass={SHARED_CALENDAR_CLASSES.calendarClass}
      headerClass={SHARED_CALENDAR_CLASSES.headerClass}
      bodyClass={SHARED_CALENDAR_CLASSES.bodyClass}
      monthClass={SHARED_CALENDAR_CLASSES.monthClass}
      rowClass={SHARED_CALENDAR_CLASSES.rowClass}
      itemClass={SHARED_CALENDAR_CLASSES.itemClass}
      renderItem={renderCalendarEntry}
      timeClass="flex-row items-center justify-between gap-3 border-t border-border-subtle px-3 py-2.5"
      timeLabel={
        <View class="flex-row items-center gap-1.5">
          <Icon name="clock" size="sm" tone="secondary" />
          <Text class="text-xs leading-4 font-medium text-text-secondary">Time</Text>
        </View>
      }
      timeFieldClass="flex-row items-center gap-1 rounded-(--radius) border border-input bg-card px-2 py-1"
      segmentClass={`rounded-(--radius-micro) px-1 py-0.5 text-sm leading-5 text-foreground tabular-nums focus:bg-primary-light focus:text-primary ${colorMotion}`}
      separatorClass="text-sm leading-5 text-text-tertiary"
      footer={props.footer}
    />
  );
}

export interface CalendarProps {
  /** Controlled date or `[start, end]` range value. */
  value?: CalendarValue;
  /** Initial uncontrolled value. */
  defaultValue?: CalendarValue;
  /** Enables range selection. */
  range?: boolean;
  /** Number of months shown side by side (default: `1`). */
  numberOfMonths?: number;
  /** First day of week (`0` Sunday default to `6` Saturday). */
  firstDayOfWeek?: number;
  /** Dates that cannot be picked. */
  disabledMatcher?: DateMatcher;
  /** Layout classes from caller. */
  class?: string;
  /** Called when a date or range completes. */
  onChange?: (event: { value: CalendarValue }) => void;
}

/**
 * Sail NSH standalone Calendar panel wrapping `nsh/base` `Calendar`.
 */
export function Calendar(props: CalendarProps) {
  return (
    <BaseCalendar
      value={props.value}
      defaultValue={props.defaultValue}
      range={props.range}
      numberOfMonths={props.numberOfMonths ?? 1}
      firstDayOfWeek={props.firstDayOfWeek}
      disabledMatcher={props.disabledMatcher}
      previousAccessibilityLabel="Previous month"
      nextAccessibilityLabel="Next month"
      onChange={props.onChange}
      class={`self-start rounded-(--radius) border border-border-subtle bg-card ${SHARED_CALENDAR_CLASSES.calendarClass} ${
        props.class ?? ""
      }`}
      headerClass={SHARED_CALENDAR_CLASSES.headerClass}
      bodyClass={SHARED_CALENDAR_CLASSES.bodyClass}
      monthClass={SHARED_CALENDAR_CLASSES.monthClass}
      rowClass={SHARED_CALENDAR_CLASSES.rowClass}
      itemClass={SHARED_CALENDAR_CLASSES.itemClass}
      renderItem={renderCalendarEntry}
    />
  );
}
