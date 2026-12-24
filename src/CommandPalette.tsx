import { platform, Text, View, type JSX } from "nsh";
import {
  Command as BaseCommand,
  Dialog as BaseDialog,
  type CommandEntry,
  type CommandItem,
} from "nsh/base";
import { Icon } from "./Icon";
import { colorMotion } from "./motion";

export type { CommandEntry, CommandItem };

export interface CommandProps {
  /** Searchable command list (supports `group`, `keywords`, `shortcut`, `checked`, `disabled`). */
  items: CommandItem[];
  /** Search field placeholder (default: `"Type a command or search…"`). */
  placeholder?: string;
  /** Focus the search field automatically when mounted (default: `true`). */
  autoFocus?: boolean;
  /** Optional header above the search bar. */
  header?: JSX.Element;
  /** Optional footer below the results list. */
  footer?: JSX.Element;
  /** Accessible name (default: `"Command palette"`). */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called when a command is chosen by press or Enter. */
  onSelect: (event: { id: string }) => void;
  /** Called on Escape when the query is empty. */
  onCancel?: () => void;
}

/**
 * Sail NSH inline Command list wrapping `nsh/base` `Command`.
 */
export function Command(props: CommandProps) {
  return (
    <BaseCommand
      items={props.items}
      placeholder={props.placeholder ?? "Type a command or search…"}
      autoFocus={props.autoFocus ?? true}
      separator
      accessibilityLabel={props.accessibilityLabel ?? "Command palette"}
      onSelect={props.onSelect}
      onCancel={props.onCancel}
      header={props.header}
      footer={props.footer}
      class={`w-full overflow-hidden rounded-(--radius) border border-border bg-popover ${
        props.class ?? ""
      }`}
      searchPrefix={<Icon name="search" size="md" tone="tertiary" />}
      searchBarClass="flex-row items-center gap-2.5 border-b border-border-subtle px-3.5 py-2.5 bg-popover"
      searchClass="flex-1 bg-transparent text-sm leading-5 text-popover-foreground placeholder:text-text-tertiary"
      listClass="max-h-72 py-1.5"
      groupClass="px-3.5 pt-2 pb-1 text-xs leading-4 font-medium text-text-tertiary"
      separatorClass="mx-2 my-1 h-px bg-border-subtle"
      itemClass={`group mx-1.5 flex-row items-center justify-between gap-3 rounded-(--radius-micro) px-2.5 py-2 hover:bg-surface-subtle focus:bg-surface-hover active:bg-surface-active disabled:hover:bg-transparent ${colorMotion}`}
      empty={
        <View class="items-center gap-1 py-8">
          <Icon name="search" size="lg" tone="tertiary" />
          <Text class="text-sm text-text-secondary">No matching commands</Text>
        </View>
      }
      renderItem={(entry) => (
        <View class="w-full flex-row items-center justify-between gap-3">
          <View class="flex-1 flex-row items-center gap-2">
            <If when={entry.checked}>
              <Icon name="check" size="sm" tone="primary" />
            </If>
            <Text
              class={`flex-1 truncate text-sm leading-5 ${
                entry.disabled
                  ? "text-text-disabled"
                  : entry.checked
                    ? "font-medium text-primary"
                    : "text-popover-foreground"
              }`}
            >
              {entry.label}
            </Text>
          </View>
          <If when={entry.shortcutLabel}>
            {(label) => (
              <View class="rounded-(--radius-micro) border border-border-subtle bg-surface-subtle px-1.5 py-0.5">
                <Text class="font-mono text-xs leading-4 text-text-tertiary">{label()}</Text>
              </View>
            )}
          </If>
        </View>
      )}
    />
  );
}

export interface CommandPaletteProps {
  /** Controlled open state. */
  open: boolean;
  /** Keeps open state in sync on Escape, backdrop press, or command selection. */
  onOpenChange: (open: boolean) => void;
  /** Commands exposed in the palette. */
  items: CommandItem[];
  /** Search placeholder text. */
  placeholder?: string;
  /** Called when a command is selected (palette automatically closes). */
  onSelect: (id: string) => void;
}

/**
 * Sail NSH modal CommandPalette (`⌘K`) wrapping `nsh/base` `Dialog` + `Command`.
 */
export function CommandPalette(props: CommandPaletteProps) {
  return (
    <BaseDialog
      open={props.open}
      onOpenChange={(e) => props.onOpenChange(e.open)}
      closeOnEscape
      closeOnBackdropPress
      accessibilityLabel="Command palette"
      animation="fade"
      backdropClass={platform.desktop ? "bg-transparent" : "bg-scrim"}
      class="mx-auto mt-24 w-[560px] max-w-full rounded-(--radius-lg) shadow-xl"
    >
      <Command
        items={props.items}
        placeholder={props.placeholder}
        onSelect={({ id }) => {
          props.onOpenChange(false);
          props.onSelect(id);
        }}
        onCancel={() => props.onOpenChange(false)}
        footer={
          <View class="flex-row items-center justify-between border-t border-border-subtle bg-surface-subtle/60 px-3.5 py-2">
            <Text class="text-xs text-text-tertiary">↑↓ Navigate · ↵ Run · Esc Close</Text>
            <Text class="text-xs text-text-tertiary">Sail Command</Text>
          </View>
        }
      />
    </BaseDialog>
  );
}
