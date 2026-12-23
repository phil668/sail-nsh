import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon, type IconName } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export interface BreadcrumbItem {
  /** Stable identifier for the crumb. */
  id: string;
  /** Visible segment label. */
  label: string;
  /** Optional leading icon. */
  icon?: IconName;
  /** Disables activation on this crumb. */
  disabled?: boolean;
  /** Invoked when navigating back to an ancestor crumb. */
  onPress?: () => void;
}

export interface BreadcrumbProps {
  /** Ordered path segments from root to current page. */
  items: BreadcrumbItem[];
  /** Separator style aligned with Sail Figma (`slash` or `chevron`; default: `"chevron"`). */
  separator?: "chevron" | "slash";
  /** Accessible navigation landmark label. */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH Breadcrumb navigation.
 * Uses `nsh/base` `Button` for ancestor navigation (never `role="link"`) and marks the
 * current item with `accessibilityState={{ current: "page" }}`.
 */
export function Breadcrumb(props: BreadcrumbProps) {
  const separator = () => props.separator ?? "chevron";

  return (
    <View
      role="navigation"
      accessibilityLabel={props.accessibilityLabel ?? "Breadcrumb"}
      class={`flex-row flex-wrap items-center gap-1.5 ${props.class ?? ""}`}
    >
      <Each of={props.items} key={(item) => item.id}>
        {(item, index) => {
          const isLast = () => index() === props.items.length - 1;
          return (
            <View class="flex-row items-center gap-1.5">
              <If when={index() > 0}>
                <If
                  when={separator() === "slash"}
                  else={<Icon name="chevron-right" size="xs" tone="tertiary" />}
                >
                  <Text accessibilityElementsHidden class="text-xs leading-4 text-text-tertiary">
                    /
                  </Text>
                </If>
              </If>
              <If
                when={!isLast() && item().onPress && !item().disabled}
                else={
                  <View
                    accessibilityState={isLast() ? { current: "page" } : { disabled: item().disabled }}
                    class="flex-row items-center gap-1 px-1 py-0.5"
                  >
                    <If when={item().icon}>
                      {(name) => (
                        <Icon
                          name={name()}
                          size="xs"
                          tone={isLast() ? "foreground" : item().disabled ? "disabled" : "tertiary"}
                        />
                      )}
                    </If>
                    <Text
                      class={`text-sm leading-5 ${
                        isLast()
                          ? "font-medium text-foreground"
                          : item().disabled
                            ? "text-text-disabled"
                            : "text-text-secondary"
                      }`}
                    >
                      {item().label}
                    </Text>
                  </View>
                }
              >
                <BaseButton
                  onPress={() => item().onPress?.()}
                  accessibilityLabel={item().label}
                  class={`group flex-row items-center gap-1 rounded-(--radius-micro) px-1 py-0.5 hover:bg-surface-hover active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
                >
                  <If when={item().icon}>
                    {(name) => <Icon name={name()} size="xs" tone="secondary" />}
                  </If>
                  <Text class="text-sm leading-5 text-text-secondary group-hover:text-primary">
                    {item().label}
                  </Text>
                </BaseButton>
              </If>
            </View>
          );
        }}
      </Each>
    </View>
  );
}
