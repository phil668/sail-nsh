import { colorScheme, setColorScheme, signal } from "nsh";
import type { IconName } from "./ui";

export type SectionId =
  | "tokens"
  | "general"
  | "form"
  | "navigation"
  | "data"
  | "feedback"
  | "desktop";

export interface SectionMeta {
  id: SectionId;
  label: string;
  subtitle: string;
  icon: IconName;
  shortcut: string;
}

export const SECTIONS: SectionMeta[] = [
  {
    id: "tokens",
    label: "Foundations",
    subtitle: "Sail semantic color roles, radii, typography, and SVG icon family",
    icon: "layout-grid",
    shortcut: "mod+1",
  },
  {
    id: "general",
    label: "General",
    subtitle: "Button hierarchy, IconButton, external Link, and Divider hairlines",
    icon: "sliders",
    shortcut: "mod+2",
  },
  {
    id: "form",
    label: "Form & Input",
    subtitle: "Field, Input, Textarea, InputNumber, Checkbox, Radio, Switch, and Select",
    icon: "edit",
    shortcut: "mod+3",
  },
  {
    id: "navigation",
    label: "Navigation",
    subtitle: "Tabs with sliding indicator, SegmentedControl, Breadcrumb, and cascading Menu",
    icon: "folder",
    shortcut: "mod+4",
  },
  {
    id: "data",
    label: "Data Display",
    subtitle: "Card, Tag, Badge, Avatar, Empty state, and virtualized DataTable",
    icon: "table",
    shortcut: "mod+5",
  },
  {
    id: "feedback",
    label: "Feedback & Overlays",
    subtitle: "Alert, Dialog, native AlertDialog, Drawer, Popover, Tooltip, and Toast",
    icon: "bell",
    shortcut: "mod+6",
  },
  {
    id: "desktop",
    label: "Desktop Kit",
    subtitle: "CommandPalette (⌘K), ContextMenu, Tree, SplitPane, Toolbar, Slider, and ShortcutInput",
    icon: "panel-right",
    shortcut: "mod+7",
  },
];

const currentSection = signal<SectionId>("general");
const commandPaletteOpen = signal(false);

/** Currently active showcase section (reactive). */
export const activeSection = () => currentSection();

/** Navigates to another showcase section. */
export function selectSection(id: SectionId) {
  currentSection.set(id);
}

/** Whether the global CommandPalette is open (reactive). */
export const isCommandPaletteOpen = () => commandPaletteOpen();

/** Sets global CommandPalette visibility. */
export function setCommandPaletteOpen(open: boolean) {
  commandPaletteOpen.set(open);
}

/** Toggles between light and dark Sail themes. */
export function toggleAppearance() {
  setColorScheme(colorScheme() === "dark" ? "light" : "dark");
}
