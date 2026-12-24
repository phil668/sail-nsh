import { Text, View, type JSX } from "nsh";
import {
  Menu as BaseMenu,
  MenuItem as BaseMenuItem,
  MenuSeparator as BaseMenuSeparator,
  Submenu as BaseSubmenu,
  type Align,
  type MenuPresentation,
  type Placement,
} from "nsh/base";
import { Icon, type IconName } from "./Icon";
import {
  colorMotion,
  sailFocusRing,
  sailPopupEnding,
  sailPopupStarting,
  sailPopupSurface,
} from "./motion";
import { adaptivePresentation, isMobileUI } from "./platform";

export interface MenuProps {
  /** Controlled open state. */
  open?: boolean;
  /** Default open state when uncontrolled. */
  defaultOpen?: boolean;
  /** Popup placement relative to trigger (default: `"bottom"`). */
  placement?: Placement;
  /** Alignment along the trigger edge (default: `"start"`). */
  align?: Align;
  /** Overlay presentation (`"auto"` uses anchored popover on desktop, bottom sheet on mobile). */
  presentation?: MenuPresentation;
  /** Trigger element that opens the menu. */
  trigger: JSX.Element;
  /** Menu items, separators, labels, and submenus. */
  children?: JSX.Element;
  /** Layout classes on the menu host. */
  class?: string;
  /** Called when open state changes. */
  onOpenChange?: (event: { open: boolean }) => void;
}

/**
 * Sail NSH Dropdown Menu wrapping `nsh/base` `Menu`.
 * Shares the unified Sail popup surface and native keyboard/Escape/cascading-submenu behavior.
 */
export function Menu(props: MenuProps) {
  const presentation = () => adaptivePresentation(props.presentation);

  return (
    <BaseMenu
      open={props.open}
      defaultOpen={props.defaultOpen}
      presentation={presentation()}
      placement={props.placement ?? "bottom"}
      align={props.align ?? "start"}
      offset={4}
      onOpenChange={(e) => props.onOpenChange?.({ open: e.open })}
      trigger={props.trigger}
      class={props.class}
      popupClass={
        presentation() === "sheet"
          ? "w-full rounded-t-(--radius-lg) border-t border-border bg-popover py-2 shadow-xl"
          : `min-w-44 max-w-80 py-1.5 ${sailPopupSurface}`
      }
      popupStartingClass={sailPopupStarting}
      popupEndingClass={sailPopupEnding}
      backdropClass={presentation() === "sheet" ? "bg-scrim" : "bg-transparent"}
    >
      {props.children}
    </BaseMenu>
  );
}

export interface MenuItemProps {
  /** Action label text. */
  label: string;
  /** Optional leading icon. */
  icon?: IconName;
  /** Optional keyboard shortcut hint (e.g. `keymap.label("mod+s")`). */
  shortcut?: string;
  /** Checkable item state (`true` shows a Sail checkmark). */
  checked?: boolean;
  /** Destructive command styled in `text-destructive`. */
  destructive?: boolean;
  /** Disables selection. */
  disabled?: boolean;
  /** Keep menu open after selection when set to `false` (default: `true`). */
  closeOnSelect?: boolean;
  /** Stable test identifier. */
  testID?: string;
  /** Invoked when selected via pointer or keyboard. */
  onSelect?: () => void;
}

/**
 * Sail NSH MenuItem wrapping `nsh/base` `MenuItem`.
 */
export function MenuItem(props: MenuItemProps) {
  return (
    <BaseMenuItem
      disabled={props.disabled}
      destructive={props.destructive}
      checked={props.checked}
      closeOnSelect={props.closeOnSelect}
      testID={props.testID}
      onSelect={props.onSelect}
      class={`mx-1 flex-row items-center justify-between gap-3 rounded-(--radius-micro) ${
        isMobileUI() ? "min-h-11 px-4 py-2.5" : "px-2.5 py-1.5"
      } hover:bg-surface-subtle focus:bg-surface-subtle active:bg-surface-hover disabled:hover:bg-transparent ${colorMotion} ${sailFocusRing}`}
    >
      <View class="flex-row items-center gap-2">
        <If when={props.checked !== undefined}>
          <View class="w-4 items-center justify-center">
            <If when={props.checked}>
              <Icon
                name="check"
                size="sm"
                tone={props.disabled ? "disabled" : "primary"}
              />
            </If>
          </View>
        </If>
        <If when={props.icon}>
          {(name) => (
            <Icon
              name={name()}
              size="sm"
              tone={
                props.disabled
                  ? "disabled"
                  : props.destructive
                    ? "destructive"
                    : "secondary"
              }
            />
          )}
        </If>
        <Text
          class={`text-sm leading-5 ${
            props.disabled
              ? "text-text-disabled"
              : props.destructive
                ? "text-destructive"
                : "text-foreground"
          }`}
        >
          {props.label}
        </Text>
      </View>
      <If when={props.shortcut}>
        <Text class="font-mono text-xs leading-4 text-text-tertiary">{props.shortcut}</Text>
      </If>
    </BaseMenuItem>
  );
}

/** Horizontal hairline divider between menu groups. */
export function MenuSeparator() {
  return <BaseMenuSeparator class="mx-2 my-1.5 h-px bg-border" />;
}

/** Non-interactive section label inside a menu. */
export function MenuGroupLabel(props: { label: string }) {
  return (
    <View class="px-3.5 pt-1.5 pb-1">
      <Text class="text-xs leading-4 font-medium text-text-tertiary">{props.label}</Text>
    </View>
  );
}

export interface SubmenuProps {
  /** Label shown on the parent menu row. */
  label: string;
  /** Optional leading icon on the trigger row. */
  icon?: IconName;
  /** Disables opening the submenu. */
  disabled?: boolean;
  /** Child menu items. */
  children?: JSX.Element;
}

/**
 * Sail NSH cascading Submenu wrapping `nsh/base` `Submenu`.
 * Cascades beside its row on desktop and slides in place on mobile sheets.
 */
export function Submenu(props: SubmenuProps) {
  return (
    <BaseSubmenu
      disabled={props.disabled}
      offset={4}
      trigger={
        <View
          class={`mx-1 flex-row items-center justify-between gap-3 rounded-(--radius-micro) px-2.5 py-1.5 hover:bg-surface-subtle focus:bg-surface-subtle ${colorMotion}`}
        >
          <View class="flex-row items-center gap-2">
            <If when={props.icon}>
              {(name) => (
                <Icon
                  name={name()}
                  size="sm"
                  tone={props.disabled ? "disabled" : "secondary"}
                />
              )}
            </If>
            <Text
              class={`text-sm leading-5 ${
                props.disabled ? "text-text-disabled" : "text-foreground"
              }`}
            >
              {props.label}
            </Text>
          </View>
          <Icon
            name="arrow-right"
            size="sm"
            tone={props.disabled ? "disabled" : "tertiary"}
          />
        </View>
      }
      back={
        <View class="mx-1 flex-row items-center gap-2 rounded-(--radius-micro) px-2.5 py-1.5 hover:bg-surface-subtle">
          <Icon name="arrow-left" size="sm" tone="secondary" />
          <Text class="text-sm leading-5 font-medium text-foreground">{props.label}</Text>
        </View>
      }
    >
      {props.children}
    </BaseSubmenu>
  );
}
