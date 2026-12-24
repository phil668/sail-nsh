import { type JSX } from "nsh";
import {
  DataTable as BaseDataTable,
  type DataTableCell,
  type DataTableColumn,
  type DataTableSelection,
  type DataTableSort,
} from "nsh/base";
import { Empty } from "./Empty";

export type { DataTableCell, DataTableColumn, DataTableSelection, DataTableSort };

export type DataTableDensity = "compact" | "default" | "comfortable";

export interface DataTableProps<T = Record<string, unknown>> {
  /** Column definitions (supports `sortable`, `align`, `fixed`, `grow`, `renderCell`). */
  columns: DataTableColumn[];
  /** Row data objects keyed by column `key`. */
  data: T[];
  /** Controlled sort state. */
  sort?: DataTableSort | null;
  /** Controlled row/cell selection. */
  selection?: DataTableSelection | null;
  /** Enables single-row selection (default: `true`). */
  rowSelectable?: boolean;
  /** Alternating Sail zebra stripe fill (`fill-4`; default: `false`). */
  stripe?: boolean;
  /** Enables drag-resizing columns (default: `true`). */
  resizableColumns?: boolean;
  /** Row density tier (`compact` 28pt, `default` 36pt, `comfortable` 44pt). */
  density?: DataTableDensity;
  /** Custom cell renderer. */
  renderCell?: (cell: DataTableCell) => JSX.Element;
  /** Custom empty slot; defaults to Sail `<Empty />`. */
  empty?: JSX.Element;
  /** Empty-state title used when `empty` is omitted. */
  emptyTitle?: string;
  /** Accessible table name. */
  accessibilityLabel?: string;
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller (width, height, flex). */
  class?: string;
  /** Called when a sortable header is toggled. */
  onSortChange?: (event: { sort: DataTableSort | null }) => void;
  /** Called when selection changes. */
  onSelectionChange?: (event: { selection: DataTableSelection | null }) => void;
  /** Called on row press. */
  onRowActivate?: (event: { row: number }) => void;
}

const ROW_HEIGHT: Record<DataTableDensity, number> = {
  compact: 28,
  default: 36,
  comfortable: 44,
};

/**
 * Sail NSH DataTable wrapping `nsh/base` `DataTable`.
 * Virtualizes rows natively, styles Sail header (`bg-surface-subtle` / `text-text-secondary`),
 * active brand sort indicators, striped/hover/selected rows, and Sail empty state.
 */
export function DataTable<T = Record<string, unknown>>(props: DataTableProps<T>) {
  const density = () => props.density ?? "default";

  return (
    <BaseDataTable<T>
      columns={props.columns}
      data={props.data}
      sort={props.sort}
      selection={props.selection}
      rowSelectable={props.rowSelectable ?? true}
      stripe={props.stripe ?? false}
      resizableColumns={props.resizableColumns ?? true}
      rowHeight={ROW_HEIGHT[density()]}
      headerHeight={36}
      renderCell={props.renderCell}
      accessibilityLabel={props.accessibilityLabel}
      testID={props.testID}
      onSortChange={props.onSortChange}
      onSelectionChange={props.onSelectionChange}
      onRowActivate={props.onRowActivate}
      class={props.class}
      empty={
        props.empty ?? (
          <Empty
            size="sm"
            icon="table"
            title={props.emptyTitle ?? "No records found"}
            description="Adjust filters or add a new record to populate this table."
          />
        )
      }
      classes={{
        root: "overflow-hidden rounded-(--radius) border border-border-subtle bg-card",
        header: "bg-surface-subtle border-b border-border-subtle",
        headerCell: "px-3 text-sm font-medium text-text-secondary",
        headerCellSorted: "text-foreground",
        sortIndicator: "text-text-tertiary",
        sortAscending: "selected:text-primary",
        sortDescending: "selected:text-primary",
        resizeHandle: "bg-border",
        row: "border-b border-border-subtle bg-card",
        rowOdd: "bg-surface-subtle/60",
        rowHover: "bg-surface-hover/70",
        rowSelected: "bg-primary-light",
        cell: "px-3 text-sm text-foreground tabular-nums",
        empty: "bg-card",
      }}
    />
  );
}
