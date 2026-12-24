import { Text, View } from "nsh";
import { Tab as BaseTab, Tabs as BaseTabs } from "nsh/base";
import {
  Icon as MobileTabIcon,
  isAvailable as isMobileTabBarAvailable,
  TabBar as NativeTabBar,
} from "nsh/mobile";
import { Icon, type IconName } from "./Icon";
import { SAIL_ICON_SVGS, type SailIconName } from "./sailIcons";
import { colorMotion, sailFocusRing } from "./motion";
import { triggerSelectionHaptic } from "./platform";

export interface MobileTabItem {
  /** Stable tab key. */
  key: string;
  /** Short tab label under the icon. */
  title: string;
  /** Icon name from Sail SVG icon set. */
  icon: IconName;
  /** Optional filled/active icon variant when selected. */
  selectedIcon?: IconName;
  /** Optional badge string (`"3"`, `"New"`) or `""` for a dot badge. */
  badge?: string;
}

export interface TabBarProps {
  /** Bottom navigation destinations (typically 3–5 tabs). */
  items: MobileTabItem[];
  /** Controlled active tab key. */
  activeKey: string;
  /** Use native `nsh/mobile` `TabBar` on iOS/Android when `true` (default: `true`). */
  native?: boolean;
  /** Shows top hairline divider (default: `true`). */
  bordered?: boolean;
  /** Accessible navigation bar label. */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Invoked when the user switches tab. */
  onChange: (key: string) => void;
}

function rawSvgIfSail(name: IconName): string | undefined {
  return (SAIL_ICON_SVGS as Record<string, string>)[name as SailIconName];
}

/**
 * Sail NSH Mobile TabBar aligned with Sail Design for Mobile (`TabBar 底部标签栏`).
 * Delegates to native `UITabBar` / Material 3 NavigationBar on iOS & Android (`nsh/mobile`),
 * and renders an accessible Sail-styled bottom `Tabs` bar on desktop/web previews.
 */
export function TabBar(props: TabBarProps) {
  const useNative = () => (props.native ?? true) && isMobileTabBarAvailable;
  const bordered = () => props.bordered ?? true;
  const selectedIndex = () =>
    Math.max(
      0,
      props.items.findIndex((item) => item.key === props.activeKey),
    );

  return (
    <If
      when={useNative()}
      else={
        <BaseTabs
          accessibilityLabel={props.accessibilityLabel ?? "Bottom tab bar"}
          class={`w-full flex-row items-stretch bg-card px-1 py-1 ${
            bordered() ? "border-t border-border-subtle" : ""
          } ${props.class ?? ""}`}
        >
          <Each of={props.items} key={(item) => item.key}>
            {(item) => {
              const isSelected = () => props.activeKey === item().key;
              const activeIcon = () =>
                isSelected() && item().selectedIcon ? item().selectedIcon! : item().icon;
              return (
                <BaseTab
                  selected={isSelected()}
                  accessibilityLabel={item().title}
                  accessibilityDescription={item().badge}
                  onPress={() => {
                    triggerSelectionHaptic();
                    props.onChange(item().key);
                  }}
                  class={`min-h-12 flex-1 items-center justify-center gap-0.5 rounded-(--radius) px-1 py-1 hover:bg-surface-hover/60 active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
                >
                  <View class="relative items-center justify-center">
                    <Icon
                      name={activeIcon()}
                      size="lg"
                      tone={isSelected() ? "primary" : "tertiary"}
                    />
                    <If when={item().badge !== undefined}>
                      <If
                        when={item().badge === ""}
                        else={
                          <View class="absolute -top-1 -right-3 min-w-4 items-center justify-center rounded-(--radius-full) bg-destructive px-1">
                            <Text class="text-xs leading-4 font-medium text-destructive-foreground tabular-nums">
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
                    class={`truncate text-xs leading-4 ${
                      isSelected() ? "font-medium text-primary" : "text-text-secondary"
                    }`}
                  >
                    {item().title}
                  </Text>
                </BaseTab>
              );
            }}
          </Each>
        </BaseTabs>
      }
    >
      <NativeTabBar
        selectedIndex={selectedIndex()}
        items={props.items.map((item) => {
          const svg = rawSvgIfSail(item.icon);
          const selectedSvg = item.selectedIcon ? rawSvgIfSail(item.selectedIcon) : undefined;
          return {
            title: item.title,
            icon: svg ? MobileTabIcon({ svg }) : undefined,
            selectedIcon: selectedSvg ? MobileTabIcon({ svg: selectedSvg }) : undefined,
            badge: item.badge ?? null,
          };
        })}
        onChange={({ index }) => {
          const next = props.items[index];
          if (next) props.onChange(next.key);
        }}
        class={props.class}
      />
    </If>
  );
}
