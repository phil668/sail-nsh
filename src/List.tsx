import { List as BaseList, Text, View, type JSX } from "nsh";
import { Empty } from "./Empty";
import { Spinner } from "./Loading";

export interface VirtualListProps<T> {
  /** Data array rendered via NSH's native virtualized `List`. */
  items: readonly T[];
  /** Stable key extractor for cell recycling. */
  keyExtractor: (item: T, index: number) => string;
  /** Row renderer (receives reactive `item()` and `index()` getters; keep per-row state in data). */
  renderItem: (item: () => T, index: () => number) => JSX.Element;
  /** Optional list header scrolling with the rows. */
  header?: JSX.Element;
  /** Optional list footer (e.g. end-of-list caption or load-more spinner). */
  footer?: JSX.Element;
  /** Shows loading indicator in footer while paginating. */
  loadingMore?: boolean;
  /** Shown when `items` is empty; defaults to Sail `<Empty />`. */
  empty?: JSX.Element;
  /** Empty-state title used when `empty` is omitted. */
  emptyTitle?: string;
  /** Draws hairline separators between rows (default: `true`). */
  divided?: boolean;
  /** Bordered Sail container frame (default: `true`). */
  bordered?: boolean;
  /** Invoked as the user scrolls near the end of the list. */
  onLoadMore?: () => void;
  /** Accessible name for the list. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller (height, flex, width). */
  class?: string;
}

/**
 * Sail NSH virtualized List wrapping NSH's native `List`.
 * Aligned with Sail Design for Mobile (`List 列表`): recycles cells natively for large feeds,
 * supports hairline row dividers, infinite scroll `onLoadMore`, and Sail empty/loading states.
 */
export function VirtualList<T>(props: VirtualListProps<T>) {
  const divided = () => props.divided ?? true;
  const bordered = () => props.bordered ?? true;

  return (
    <BaseList
      each={props.items}
      keyExtractor={props.keyExtractor}
      onLoadMore={props.onLoadMore}
      accessibilityLabel={props.accessibilityLabel}
      testID={props.testID}
      header={props.header}
      footer={
        props.footer ??
        (props.loadingMore ? (
          <View class="flex-row items-center justify-center gap-2 py-3">
            <Spinner size="sm" />
            <Text class="text-xs leading-4 text-text-tertiary">Loading more…</Text>
          </View>
        ) : undefined)
      }
      empty={
        props.empty ?? (
          <Empty
            size="sm"
            icon="inbox"
            title={props.emptyTitle ?? "No items yet"}
            description="New records will appear here automatically."
          />
        )
      }
      separator={divided() ? <View class="h-px w-full bg-border-subtle" /> : undefined}
      class={`w-full bg-card ${
        bordered() ? "overflow-hidden rounded-(--radius-lg) border border-border-subtle" : ""
      } ${props.class ?? ""}`}
    >
      {(item, index) => props.renderItem(item, index)}
    </BaseList>
  );
}
