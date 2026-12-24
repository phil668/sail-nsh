import { Text, View, type JSX } from "nsh";
import { Tree as BaseTree, type TreeEntry, type TreeItem } from "nsh/base";
import { Icon } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export type { TreeEntry, TreeItem };

export interface TreeProps {
  /** Hierarchical tree items. */
  items: TreeItem[];
  /** Controlled expanded node IDs. */
  expanded?: string[];
  /** Initial uncontrolled expanded node IDs. */
  defaultExpanded?: string[];
  /** Controlled selected node ID. */
  selected?: string | null;
  /** Initial uncontrolled selected node ID. */
  defaultSelected?: string | null;
  /** Disables interaction. */
  disabled?: boolean;
  /** Accessible tree label (default: `"Tree"`). */
  accessibilityLabel?: string;
  /** Optional header slot above the tree rows. */
  header?: JSX.Element;
  /** Optional empty slot when `items` is empty. */
  empty?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
  /** Called when expanded nodes change. */
  onExpandedChange?: (event: { expanded: string[] }) => void;
  /** Called when selection changes. */
  onSelectedChange?: (event: { selected: string }) => void;
  /** Called on double-press / Enter activation of a leaf item. */
  onAction?: (event: { id: string }) => void;
}

/**
 * Sail NSH virtualized Tree wrapping `nsh/base` `Tree`.
 * Preserves native arrow-key navigation, spring expand/collapse (`reveal`),
 * Sail SVG disclosure chevrons, and selected surface styling.
 */
export function Tree(props: TreeProps) {
  return (
    <BaseTree
      items={props.items}
      expanded={props.expanded}
      defaultExpanded={props.defaultExpanded}
      selected={props.selected}
      defaultSelected={props.defaultSelected}
      disabled={props.disabled}
      reveal
      accessibilityLabel={props.accessibilityLabel ?? "Tree"}
      header={props.header}
      empty={
        props.empty ?? (
          <View class="items-center py-6">
            <Text class="text-xs text-text-tertiary">No items</Text>
          </View>
        )
      }
      onExpandedChange={props.onExpandedChange}
      onSelectedChange={props.onSelectedChange}
      onAction={props.onAction}
      class={`w-full overflow-hidden rounded-(--radius) border border-border-subtle bg-card ${
        props.class ?? ""
      }`}
      listClass="py-1"
      itemClass={`group mx-1 flex-row items-center rounded-(--radius-micro) py-1.5 pr-2.5 hover:bg-surface-subtle focus:bg-surface-subtle selected:bg-primary-light disabled:hover:bg-transparent ${colorMotion} ${sailFocusRing}`}
      renderItem={(entry) => (
        <View
          style={{ paddingLeft: 8 + entry.depth * 16 }}
          class="flex-1 flex-row items-center gap-1.5"
        >
          <View class="size-4 items-center justify-center">
            <If when={entry.folder}>
              <View class="transition-transform duration-150 ease-out group-aria-expanded:rotate-90 motion-reduce:transition-none">
                <Icon
                  name="chevron-right"
                  size="xs"
                  tone={entry.disabled ? "disabled" : "tertiary"}
                />
              </View>
            </If>
          </View>
          <Icon
            name={entry.folder ? "folder" : "file"}
            size="sm"
            tone={
              entry.disabled
                ? "disabled"
                : props.selected === entry.id
                  ? "primary"
                  : "secondary"
            }
          />
          <Text
            class={`flex-1 truncate text-sm leading-5 ${
              entry.disabled
                ? "text-text-disabled"
                : "text-foreground group-selected:font-medium group-selected:text-primary"
            }`}
          >
            {entry.label}
          </Text>
        </View>
      )}
    />
  );
}
