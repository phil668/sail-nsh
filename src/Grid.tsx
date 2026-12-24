import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName, type IconTone } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import { triggerSelectionHaptic } from "./platform";

export interface GridItem {
  /** Stable item identifier. */
  id: string;
  /** Short tile label. */
  label: string;
  /** Sail SVG icon name. */
  icon: IconName;
  /** Optional semantic icon tone (default: `"foreground"`). */
  iconTone?: IconTone;
  /** Optional short badge string (`"New"`, `"3"`) or `""` for a dot. */
  badge?: string;
  /** Disables pressing this tile. */
  disabled?: boolean;
}

export interface GridProps {
  /** Grid tiles arranged into balanced rows. */
  items: GridItem[];
  /** Number of columns per row (`2 | 3 | 4 | 5`; default: `4`). */
  columns?: 2 | 3 | 4 | 5;
  /** Draws hairline borders between cells (default: `true`). */
  bordered?: boolean;
  /** Accessible name for the grid. */
  accessibilityLabel?: string;
  /** Invoked when a tile is pressed. */
  onSelect?: (item: GridItem) => void;
  /** Layout classes from caller. */
  class?: string;
}

function chunkGrid(items: GridItem[], cols: number): (GridItem | null)[][] {
  const rows: (GridItem | null)[][] = [];
  for (let i = 0; i < items.length; i += cols) {
    const slice: (GridItem | null)[] = items.slice(i, i + cols);
    while (slice.length < cols) slice.push(null);
    rows.push(slice);
  }
  return rows;
}

/**
 * Sail NSH Mobile Grid aligned with Sail Design for Mobile (`Grid 宫格`).
 * Organizes quick-access actions into evenly distributed touch targets with optional badges.
 */
export function Grid(props: GridProps) {
  const cols = () => props.columns ?? 4;
  const bordered = () => props.bordered ?? true;
  const rows = () => chunkGrid(props.items, cols());

  return (
    <View
      role="group"
      accessibilityLabel={props.accessibilityLabel ?? "Action grid"}
      class={`w-full overflow-hidden rounded-(--radius-lg) bg-card ${
        bordered() ? "border border-border-subtle" : ""
      } ${props.class ?? ""}`}
    >
      <Each of={rows()} key={(r, idx) => `row-${idx}-${r.map((x) => x?.id ?? "_").join("|")}`}>
        {(row, rowIndex) => (
          <View
            class={`w-full flex-row ${
              bordered() && rowIndex() < rows().length - 1 ? "border-b border-border-subtle" : ""
            }`}
          >
            <Each of={row()} key={(cell, idx) => cell?.id ?? `empty-${rowIndex()}-${idx}`}>
              {(cell, colIndex) => (
                <View
                  class={`flex-1 ${
                    bordered() && colIndex() < row().length - 1
                      ? "border-r border-border-subtle"
                      : ""
                  }`}
                >
                  <If when={cell()}>
                    {(item) => (
                      <BaseButton
                        disabled={item().disabled}
                        accessibilityLabel={item().label}
                        onPress={() => {
                          triggerSelectionHaptic();
                          props.onSelect?.(item());
                        }}
                        class={`min-h-20 w-full items-center justify-center gap-2 px-2 py-3.5 hover:bg-surface-hover active:bg-surface-active disabled:opacity-40 ${colorMotion} ${sailFocusRing}`}
                      >
                        <View class="relative items-center justify-center">
                          <Icon
                            name={item().icon}
                            size="xl"
                            tone={
                              item().disabled
                                ? "disabled"
                                : (item().iconTone ?? "foreground")
                            }
                          />
                          <If when={item().badge !== undefined}>
                            <If
                              when={item().badge === ""}
                              else={
                                <View class="absolute -top-1.5 -right-3 rounded-(--radius-full) bg-destructive px-1.5">
                                  <Text class="text-xs leading-4 font-medium text-destructive-foreground">
                                    {item().badge}
                                  </Text>
                                </View>
                              }
                            >
                              <View class="absolute -top-0.5 -right-1 size-2 rounded-(--radius-full) bg-destructive" />
                            </If>
                          </If>
                        </View>
                        <Text
                          class={`truncate text-xs leading-4 font-medium ${
                            item().disabled ? "text-text-disabled" : "text-foreground"
                          }`}
                        >
                          {item().label}
                        </Text>
                      </BaseButton>
                    )}
                  </If>
                </View>
              )}
            </Each>
          </View>
        )}
      </Each>
    </View>
  );
}
