import { Text, View, type JSX } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";
import { triggerSelectionHaptic } from "./platform";

export interface NavBarProps {
  /** Page title centered in the mobile navigation bar. */
  title: string;
  /** Optional subtitle displayed below the title. */
  subtitle?: string;
  /** Shows a leading back button (`44pt` touch target). */
  showBack?: boolean;
  /** Optional text beside the back chevron (e.g. `"Back"`). */
  backLabel?: string;
  /** Custom leading slot (overrides `showBack` when provided). */
  left?: JSX.Element;
  /** Custom trailing action slot (icon buttons or text action). */
  right?: JSX.Element;
  /** Draws bottom hairline border (default: `true`). */
  bordered?: boolean;
  /** Invoked when the back button is activated. */
  onBack?: () => void;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH Mobile NavBar aligned with Sail Design for Mobile (`NavBar 顶部导航栏`).
 * Provides 44pt minimum touch targets, semantic header role, and optional back/trailing slots.
 */
export function NavBar(props: NavBarProps) {
  const bordered = () => props.bordered ?? true;

  return (
    <View
      role="navigation"
      accessibilityLabel={props.title}
      class={`min-h-12 w-full flex-row items-center justify-between bg-card px-2 ${
        bordered() ? "border-b border-border-subtle" : ""
      } ${props.class ?? ""}`}
    >
      <View class="min-w-16 flex-row items-center justify-start">
        <If
          when={props.left !== undefined}
          else={
            <If when={props.showBack}>
              <BaseButton
                accessibilityLabel={props.backLabel ?? "Back"}
                onPress={() => {
                  triggerSelectionHaptic();
                  props.onBack?.();
                }}
                class={`min-h-11 min-w-11 flex-row items-center gap-1 rounded-(--radius) px-2 hover:bg-surface-hover active:bg-surface-active ${colorMotion} ${sailFocusRing}`}
              >
                <Icon name="arrow-left" size="md" tone="foreground" />
                <If when={props.backLabel !== undefined}>
                  <Text class="text-sm leading-5 font-medium text-foreground">
                    {props.backLabel}
                  </Text>
                </If>
              </BaseButton>
            </If>
          }
        >
          {props.left}
        </If>
      </View>

      <View class="flex-1 items-center justify-center px-2">
        <Text
          role="header"
          class="truncate text-base leading-6 font-semibold text-foreground"
        >
          {props.title}
        </Text>
        <If when={props.subtitle !== undefined}>
          <Text class="truncate text-xs leading-4 text-text-tertiary">
            {props.subtitle}
          </Text>
        </If>
      </View>

      <View class="min-w-16 flex-row items-center justify-end gap-1">{props.right}</View>
    </View>
  );
}
