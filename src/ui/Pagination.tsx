import { signal, Text, View } from "nsh";
import {
  Pagination as BasePagination,
  type PaginationItemState,
} from "nsh/base";
import { Icon } from "./Icon";
import { Input } from "./Input";
import { colorMotion, controlPressMotion, sailFocusRing } from "./motion";

export type PaginationSize = "sm" | "md";

export interface PaginationProps {
  /** Current 1-based page number (controlled). */
  page: number;
  /** Total number of pages (at least `1`). */
  totalPages: number;
  /** Optional total record count displayed before the pager (`Total N items`). */
  total?: number;
  /** Maximum visible page buttons including first and last (default: `7`, minimum `5`). */
  visiblePages?: number;
  /** Compact prev/label/next layout for narrow regions. */
  compact?: boolean;
  /** Size tier aligned with Sail tokens (`sm` 24pt, `md` 32pt default). */
  size?: PaginationSize;
  /** Shows a quick jump-to-page numeric input. */
  showQuickJumper?: boolean;
  /** Disables all pagination items. */
  disabled?: boolean;
  /** Accessible navigation landmark label. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when the user selects another page. */
  onChange: (event: { page: number }) => void;
}

const ITEM_BOX: Record<PaginationSize, string> = {
  sm: "h-6 min-w-6 px-1.5",
  md: "h-8 min-w-8 px-2",
};

const ITEM_TEXT: Record<PaginationSize, string> = {
  sm: "text-xs leading-4",
  md: "text-sm leading-5",
};

/**
 * Sail NSH Pagination wrapping `nsh/base` `Pagination`.
 * Follows Sail `_comp-pagination.scss`: filled brand current page, outlined peer pages,
 * quiet SVG chevron navigation buttons, and optional total / quick-jumper controls.
 */
export function Pagination(props: PaginationProps) {
  const size = () => props.size ?? "md";
  const jumpDraft = signal("");

  const submitJump = () => {
    const parsed = Number.parseInt(jumpDraft().trim(), 10);
    jumpDraft.set("");
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(1, Math.min(props.totalPages, parsed));
    if (clamped !== props.page) {
      props.onChange({ page: clamped });
    }
  };

  const renderItem = (item: PaginationItemState) => {
    if (item.kind === "previous") {
      return (
        <Icon
          name="chevron-left"
          size={size() === "sm" ? "xs" : "sm"}
          tone={item.disabled ? "disabled" : "foreground"}
        />
      );
    }
    if (item.kind === "next") {
      return (
        <Icon
          name="chevron-right"
          size={size() === "sm" ? "xs" : "sm"}
          tone={item.disabled ? "disabled" : "foreground"}
        />
      );
    }
    if (item.kind === "ellipsis") {
      return (
        <Icon
          name="more-horizontal"
          size={size() === "sm" ? "xs" : "sm"}
          tone={item.disabled ? "disabled" : "secondary"}
        />
      );
    }
    return (
      <Text
        class={`${ITEM_TEXT[size()]} tabular-nums ${
          item.disabled
            ? "text-text-disabled"
            : item.current
              ? "font-medium text-primary-foreground"
              : "text-foreground"
        }`}
      >
        {String(item.page)}
      </Text>
    );
  };

  return (
    <View class={`flex-row flex-wrap items-center gap-4 ${props.class ?? ""}`}>
      <If when={props.total !== undefined}>
        <Text class="text-xs leading-4 text-text-secondary tabular-nums">
          Total {props.total} items
        </Text>
      </If>

      <BasePagination
        page={props.page}
        totalPages={Math.max(1, props.totalPages)}
        visiblePages={props.visiblePages ?? 7}
        compact={props.compact}
        disabled={props.disabled}
        accessibilityLabel={props.accessibilityLabel ?? "Pagination"}
        previousAccessibilityLabel="Previous page"
        nextAccessibilityLabel="Next page"
        testID={props.testID}
        onChange={props.onChange}
        class="flex-row items-center gap-2"
        itemClass={`items-center justify-center rounded-(--radius) border border-border-strong bg-card hover:bg-surface-hover active:bg-surface-active selected:border-primary selected:bg-primary selected:hover:border-primary-hover selected:hover:bg-primary-hover disabled:border-border disabled:bg-surface-subtle disabled:hover:bg-surface-subtle ${ITEM_BOX[size()]} ${controlPressMotion} ${sailFocusRing}`}
        renderItem={renderItem}
      >
        <If when={props.compact}>
          <Text class="px-2 text-xs leading-4 text-text-secondary tabular-nums">
            {props.page} / {Math.max(1, props.totalPages)}
          </Text>
        </If>
      </BasePagination>

      <If when={props.showQuickJumper && !props.disabled}>
        <View class="flex-row items-center gap-2">
          <Text class="text-xs leading-4 text-text-secondary">Go to</Text>
          <Input
            size={size()}
            value={jumpDraft()}
            onChange={({ value }) => jumpDraft.set(value)}
            onSubmit={submitJump}
            keyboardType="number-pad"
            returnKeyType="go"
            placeholder={String(props.page)}
            accessibilityLabel="Jump to page"
            class={`w-14 ${colorMotion}`}
          />
        </View>
      </If>
    </View>
  );
}
