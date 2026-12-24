import { Text, View, type JSX } from "nsh";

export interface DescriptionItem {
  /** Stable identifier for the entry. */
  key: string;
  /** Field label. */
  label: string;
  /** Formatted text value (or pass `content` for custom elements like `<Tag>`). */
  value?: string;
  /** Custom value element (takes precedence over `value`). */
  content?: JSX.Element;
  /** Mark numeric/code value as selectable and tabular-aligned. */
  mono?: boolean;
}

export interface DescriptionsProps {
  /** Optional heading above the description list. */
  title?: string;
  /** Key-value items rendered in balanced rows. */
  items: DescriptionItem[];
  /** Number of columns per row (`1`, `2` default, `3`). */
  columns?: 1 | 2 | 3;
  /** Bordered Sail table-like presentation (default: `false`). */
  bordered?: boolean;
  /** Layout classes from caller. */
  class?: string;
}

function chunkItems(items: DescriptionItem[], cols: number): DescriptionItem[][] {
  const rows: DescriptionItem[][] = [];
  for (let i = 0; i < items.length; i += cols) {
    rows.push(items.slice(i, i + cols));
  }
  return rows;
}

/**
 * Sail NSH Descriptions key-value detail grid for inspector panels and summary views.
 */
export function Descriptions(props: DescriptionsProps) {
  const cols = () => props.columns ?? 2;
  const bordered = () => Boolean(props.bordered);
  const rows = () => chunkItems(props.items, cols());

  return (
    <View class={`w-full gap-2.5 ${props.class ?? ""}`}>
      <If when={props.title !== undefined}>
        <Text role="header" class="text-sm leading-5 font-semibold text-foreground">
          {props.title}
        </Text>
      </If>
      <View
        class={
          bordered()
            ? "w-full overflow-hidden rounded-(--radius) border border-border-subtle bg-card"
            : "w-full gap-3"
        }
      >
        <Each of={rows()} key={(r) => r.map((x) => x.key).join("|")}>
          {(row, rowIndex) => (
            <View
              class={`w-full flex-row ${
                bordered()
                  ? rowIndex() < rows().length - 1
                    ? "border-b border-border-subtle"
                    : ""
                  : "gap-6"
              }`}
            >
              <Each of={row()} key={(item) => item.key}>
                {(item, colIndex) => (
                  <View
                    class={`flex-1 ${
                      bordered()
                        ? `flex-row items-stretch ${
                            colIndex() < row().length - 1 ? "border-r border-border-subtle" : ""
                          }`
                        : "gap-1"
                    }`}
                  >
                    <View
                      class={
                        bordered()
                          ? "w-32 justify-center border-r border-border-subtle bg-surface-subtle px-3 py-2.5"
                          : ""
                      }
                    >
                      <Text class="text-xs leading-4 text-text-tertiary">{item().label}</Text>
                    </View>
                    <View class={bordered() ? "flex-1 justify-center px-3 py-2.5" : ""}>
                      <If
                        when={item().content !== undefined}
                        else={
                          <Text
                            class={`text-sm leading-5 text-foreground ${
                              item().mono ? "select-text font-mono tabular-nums" : ""
                            }`}
                          >
                            {item().value ?? "—"}
                          </Text>
                        }
                      >
                        {item().content}
                      </If>
                    </View>
                  </View>
                )}
              </Each>
            </View>
          )}
        </Each>
      </View>
    </View>
  );
}
