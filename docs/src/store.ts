import { colorScheme, setColorScheme, signal } from "nsh";
import { setUIPlatformOverride, uiPlatform, type PlatformMode } from "sail-nsh/platform";

export type DocTabId = "examples" | "api";

export type CategoryId =
  | "foundations"
  | "general"
  | "form"
  | "navigation"
  | "data"
  | "feedback"
  | "desktop"
  | "mobile";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
}

export type ComponentId =
  // Foundations
  | "color-tokens"
  | "typography"
  | "icon"
  // General
  | "button"
  | "link"
  | "divider"
  // Form & Input
  | "field"
  | "input"
  | "textarea"
  | "input-number"
  | "search"
  | "select"
  | "checkbox"
  | "radio"
  | "switch"
  | "check-tag"
  | "date-picker"
  | "time-picker"
  | "slider"
  // Navigation
  | "tabs"
  | "segmented-control"
  | "breadcrumb"
  | "menu"
  | "pagination"
  | "steps"
  // Data Display
  | "card"
  | "tag"
  | "badge"
  | "avatar"
  | "data-table"
  | "collapse"
  | "statistic"
  | "descriptions"
  | "empty"
  // Feedback & Overlays
  | "alert"
  | "dialog"
  | "drawer"
  | "popover"
  | "popconfirm"
  | "tooltip"
  | "toast"
  | "progress"
  | "loading"
  | "skeleton"
  | "result"
  // Desktop Kit
  | "command-palette"
  | "toolbar"
  | "split-pane"
  | "tree"
  | "context-menu"
  | "shortcut-input"
  // Mobile Kit
  | "nav-bar"
  | "tab-bar"
  | "cell"
  | "popup"
  | "action-sheet"
  | "notice-bar"
  | "picker"
  | "stepper"
  | "virtual-list"
  | "grid";

export type PlatformSupport = "both" | "desktop" | "mobile";

export interface ComponentMeta {
  id: ComponentId;
  label: string;
  category: CategoryId;
  subtitle: string;
  /** Which platform idioms this component primarily targets (`"both"` by default). */
  platforms?: PlatformSupport;
  keywords?: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  { id: "foundations", label: "Foundations" },
  { id: "general", label: "General" },
  { id: "form", label: "Form & Input" },
  { id: "navigation", label: "Navigation" },
  { id: "data", label: "Data Display" },
  { id: "feedback", label: "Feedback & Overlays" },
  { id: "desktop", label: "Desktop Kit" },
  { id: "mobile", label: "Mobile Kit" },
];

export const COMPONENTS: ComponentMeta[] = [
  // Foundations
  {
    id: "color-tokens",
    label: "Color & Tokens",
    category: "foundations",
    subtitle: "Semantic color roles, status pairs, and corner radii defined in theme.json",
    keywords: ["tokens", "colors", "theme", "palette", "brand"],
  },
  {
    id: "typography",
    label: "Typography",
    category: "foundations",
    subtitle: "Platform UI font hierarchy, weights, and tabular monospace figures",
    keywords: ["font", "text", "heading", "scale"],
  },
  {
    id: "icon",
    label: "Icon",
    category: "foundations",
    subtitle: "56 official Sail Design for Web SVG icons tinted reactively from semantic theme tokens",
    keywords: ["svg", "glyph", "vector", "sail"],
  },

  // General
  {
    id: "button",
    label: "Button",
    category: "general",
    subtitle: "Button hierarchy, sizes, shapes, loading state, IconButton, and ButtonGroup",
    keywords: ["iconbutton", "buttongroup", "action", "cta"],
  },
  {
    id: "link",
    label: "Link",
    category: "general",
    subtitle: "External URL and documentation links with pointing-hand cursor and semantic variants",
    keywords: ["anchor", "url", "href"],
  },
  {
    id: "divider",
    label: "Divider",
    category: "general",
    subtitle: "Horizontal labeled hairlines and vertical inline separators",
    keywords: ["separator", "hairline", "hr"],
  },

  // Form & Input
  {
    id: "field",
    label: "Field & Form",
    category: "form",
    subtitle: "Interactive form composition with accessible validation, help copy, and keyboard order",
    keywords: ["form", "validation", "label", "error"],
  },
  {
    id: "input",
    label: "Input",
    category: "form",
    subtitle: "Single-line text inputs with outlined/underlined styles, clearable, icons, and password reveal",
    keywords: ["textfield", "password", "text"],
  },
  {
    id: "textarea",
    label: "Textarea",
    category: "form",
    subtitle: "Multi-line text editor with character limit and live counter",
    keywords: ["multiline", "notes"],
  },
  {
    id: "input-number",
    label: "InputNumber",
    category: "form",
    subtitle: "Numeric input with increment/decrement steppers and min/max clamping",
    keywords: ["number", "stepper", "counter"],
  },
  {
    id: "search",
    label: "Search",
    category: "form",
    subtitle: "Search bar with leading icon, clearable query, and submit action",
    keywords: ["filter", "query", "find"],
  },
  {
    id: "select",
    label: "Select",
    category: "form",
    subtitle: "Trigger-width dropdown selector with option groups, search filtering, and clearable value",
    keywords: ["dropdown", "picker", "combobox"],
  },
  {
    id: "checkbox",
    label: "Checkbox",
    category: "form",
    subtitle: "Independent boolean checkboxes with indeterminate and disabled states",
    keywords: ["check", "boolean", "indeterminate"],
  },
  {
    id: "radio",
    label: "Radio",
    category: "form",
    subtitle: "Mutually exclusive RadioGroup options in default and card presentations",
    keywords: ["radiogroup", "choice", "option"],
  },
  {
    id: "switch",
    label: "Switch",
    category: "form",
    subtitle: "Immediate boolean toggles across sm, md, and lg control sizes",
    keywords: ["toggle", "boolean"],
  },
  {
    id: "check-tag",
    label: "CheckTag",
    category: "form",
    subtitle: "Selectable filter tags in Sail filled-light, filled, and outlined variants",
    keywords: ["filter", "chip", "tag", "checktaggroup"],
  },
  {
    id: "date-picker",
    label: "DatePicker",
    category: "form",
    subtitle: "Single date, date-time, and two-month range picker with quick presets",
    keywords: ["calendar", "range", "datetime"],
  },
  {
    id: "time-picker",
    label: "TimePicker",
    category: "form",
    subtitle: "Keyboard segment time editor supporting minute and second precision",
    keywords: ["clock", "time", "timefield"],
  },
  {
    id: "slider",
    label: "Slider",
    category: "form",
    subtitle: "1:1 UI-thread pointer sliders for single values and dual-thumb ranges",
    keywords: ["range", "volume", "zoom"],
  },

  // Navigation
  {
    id: "tabs",
    label: "Tabs",
    category: "navigation",
    subtitle: "Line and pill tabs with native sliding indicator, icons, and badges",
    keywords: ["tab", "panel"],
  },
  {
    id: "segmented-control",
    label: "SegmentedControl",
    category: "navigation",
    subtitle: "Compact mutually exclusive view switcher built on ToggleGroup",
    keywords: ["segmented", "togglegroup", "switcher"],
  },
  {
    id: "breadcrumb",
    label: "Breadcrumb",
    category: "navigation",
    subtitle: "Hierarchical path trail with chevron and slash separators",
    keywords: ["path", "trail", "crumbs"],
  },
  {
    id: "menu",
    label: "Menu",
    category: "navigation",
    subtitle: "Anchored dropdown menu with group labels, shortcuts, checkboxes, and cascading Submenu",
    keywords: ["dropdown", "submenu", "actions"],
  },
  {
    id: "pagination",
    label: "Pagination",
    category: "navigation",
    subtitle: "Sail page buttons, total summary, quick jumper, and compact pager",
    keywords: ["pager", "page"],
  },
  {
    id: "steps",
    label: "Steps",
    category: "navigation",
    subtitle: "Horizontal and vertical step workflows with numbered, dot, and error states",
    keywords: ["wizard", "stepper", "workflow"],
  },

  // Data Display
  {
    id: "card",
    label: "Card",
    category: "data",
    subtitle: "Flat Sail surface container with header, extra actions, padding tiers, and footer",
    keywords: ["surface", "panel", "container"],
  },
  {
    id: "tag",
    label: "Tag",
    category: "data",
    subtitle: "Neutral metadata and semantic status tags with solid, outline, round, and closable options",
    keywords: ["label", "chip", "pill"],
  },
  {
    id: "badge",
    label: "Badge",
    category: "data",
    subtitle: "Unread numeric counters with max overflow cap and compact status dots",
    keywords: ["counter", "dot", "unread"],
  },
  {
    id: "avatar",
    label: "Avatar",
    category: "data",
    subtitle: "User initials and image avatars across size tiers with stacked AvatarGroup",
    keywords: ["user", "profile", "avatargroup"],
  },
  {
    id: "data-table",
    label: "DataTable",
    category: "data",
    subtitle: "Virtualized native table with Sail header tokens, column sorting, striping, and density",
    keywords: ["table", "grid", "rows", "sort"],
  },
  {
    id: "collapse",
    label: "Collapse",
    category: "data",
    subtitle: "Multi-panel collapse and single-expand accordion with native spring height reveal",
    keywords: ["accordion", "disclosure", "expand"],
  },
  {
    id: "statistic",
    label: "Statistic",
    category: "data",
    subtitle: "Tabular KPI figures with prefix, suffix, and directional trend deltas",
    keywords: ["kpi", "metric", "number"],
  },
  {
    id: "descriptions",
    label: "Descriptions",
    category: "data",
    subtitle: "Structured key-value metadata grid for inspector panels and summary views",
    keywords: ["kv", "metadata", "inspector", "details"],
  },
  {
    id: "empty",
    label: "Empty",
    category: "data",
    subtitle: "Restrained empty-state placeholder with icon, explanation, and recovery action",
    keywords: ["placeholder", "nodata", "zero"],
  },

  // Feedback & Overlays
  {
    id: "alert",
    label: "Alert",
    category: "feedback",
    subtitle: "Inline semantic banners across info, success, warning, and danger tones",
    keywords: ["banner", "notice", "status"],
  },
  {
    id: "dialog",
    label: "Dialog",
    category: "feedback",
    subtitle: "Modal form Dialog and native system AlertDialog confirmation",
    keywords: ["modal", "alertdialog", "confirm"],
  },
  {
    id: "drawer",
    label: "Drawer",
    category: "feedback",
    subtitle: "Trailing-edge Sheet panel for supplementary forms and inspectors",
    keywords: ["sheet", "panel", "slideover"],
  },
  {
    id: "popover",
    label: "Popover",
    category: "feedback",
    subtitle: "Trigger-anchored floating panel sharing the unified Sail popover surface",
    keywords: ["floating", "overlay"],
  },
  {
    id: "popconfirm",
    label: "Popconfirm",
    category: "feedback",
    subtitle: "Lightweight inline confirmation popover anchored to its trigger",
    keywords: ["confirm", "delete", "popover"],
  },
  {
    id: "tooltip",
    label: "Tooltip",
    category: "feedback",
    subtitle: "Concise hover and focus descriptions with optional keyboard shortcut badges",
    keywords: ["hint", "hover", "shortcut"],
  },
  {
    id: "toast",
    label: "Toast",
    category: "feedback",
    subtitle: "Stacked notifications across semantic tones with optional inline action",
    keywords: ["message", "notification", "snackbar"],
  },
  {
    id: "progress",
    label: "Progress",
    category: "feedback",
    subtitle: "Determinate and indeterminate progress indicators across semantic tones",
    keywords: ["bar", "percentage", "upload"],
  },
  {
    id: "loading",
    label: "Loading",
    category: "feedback",
    subtitle: "Translucent region loading overlay and standalone Spinner indicator",
    keywords: ["spinner", "busy", "wait"],
  },
  {
    id: "skeleton",
    label: "Skeleton",
    category: "feedback",
    subtitle: "Shape placeholders and multi-line SkeletonText for known content geometry",
    keywords: ["placeholder", "shimmer", "loading"],
  },
  {
    id: "result",
    label: "Result",
    category: "feedback",
    subtitle: "Decisive full-section outcome banner for success, warning, error, and empty states",
    keywords: ["outcome", "success", "error", "status"],
  },

  // Desktop Kit
  {
    id: "command-palette",
    label: "CommandPalette",
    category: "desktop",
    subtitle: "Global ⌘K fuzzy command launcher and inline Command list",
    keywords: ["command", "cmdk", "launcher", "palette"],
  },
  {
    id: "toolbar",
    label: "Toolbar",
    category: "desktop",
    subtitle: "Roving-focus desktop action bar with ToolbarGroup and ToolbarSeparator",
    keywords: ["actions", "bar", "toolbargroup"],
  },
  {
    id: "split-pane",
    label: "SplitPane",
    category: "desktop",
    subtitle: "Draggable resizable split views with minimum and maximum panel constraints",
    keywords: ["resize", "panes", "splitpanel"],
  },
  {
    id: "tree",
    label: "Tree",
    category: "desktop",
    subtitle: "Virtualized hierarchical explorer with spring expansion and single selection",
    keywords: ["explorer", "files", "hierarchy"],
  },
  {
    id: "context-menu",
    label: "ContextMenu",
    category: "desktop",
    subtitle: "Right-click contextual menu with grouped items, shortcuts, and destructive actions",
    keywords: ["rightclick", "menu", "contextual"],
  },
  {
    id: "shortcut-input",
    label: "ShortcutInput",
    category: "desktop",
    subtitle: "Desktop hotkey recorder capturing modifier and key combinations",
    platforms: "desktop",
    keywords: ["hotkey", "keybinding", "keyboard"],
  },

  // Mobile Kit (Sail Design for Mobile)
  {
    id: "nav-bar",
    label: "NavBar",
    category: "mobile",
    subtitle: "Mobile top navigation bar with 44pt back target, centered title, and trailing slots",
    platforms: "mobile",
    keywords: ["header", "navigation", "back", "mobile"],
  },
  {
    id: "tab-bar",
    label: "TabBar",
    category: "mobile",
    subtitle: "Mobile bottom destination bar delegating to native UITabBar / Material 3 NavigationBar",
    platforms: "mobile",
    keywords: ["bottombar", "tabs", "navigation", "mobile"],
  },
  {
    id: "cell",
    label: "Cell",
    category: "mobile",
    subtitle: "Touch-sized 48pt mobile list rows and inset CellGroup containers",
    platforms: "mobile",
    keywords: ["cellgroup", "row", "settings", "mobile"],
  },
  {
    id: "popup",
    label: "Popup & Overlay",
    category: "mobile",
    subtitle: "Mobile bottom/edge Sheet popups with grabber & swipe-to-dismiss, plus full-screen Overlay",
    platforms: "mobile",
    keywords: ["sheet", "overlay", "bottomsheet", "scrim", "mobile"],
  },
  {
    id: "action-sheet",
    label: "ActionSheet",
    category: "mobile",
    subtitle: "Contextual bottom command sheet with 48pt action rows and separated Cancel button",
    platforms: "mobile",
    keywords: ["actions", "sheet", "bottom", "mobile"],
  },
  {
    id: "notice-bar",
    label: "NoticeBar",
    category: "mobile",
    subtitle: "Compact mobile announcement banner with link, action, and closable modes",
    platforms: "mobile",
    keywords: ["banner", "announcement", "alert", "mobile"],
  },
  {
    id: "picker",
    label: "Picker",
    category: "mobile",
    subtitle: "Single- and multi-column bottom sheet selector with Cancel / Confirm header",
    platforms: "mobile",
    keywords: ["wheel", "selector", "columns", "mobile"],
  },
  {
    id: "stepper",
    label: "Stepper",
    category: "mobile",
    subtitle: "Touch-friendly − [value] + numeric counter with min/max clamping and haptics",
    platforms: "mobile",
    keywords: ["counter", "quantity", "number", "mobile"],
  },
  {
    id: "virtual-list",
    label: "List",
    category: "mobile",
    subtitle: "Virtualized mobile list wrapping NSH's native cell-recycling List primitive",
    platforms: "mobile",
    keywords: ["virtuallist", "feed", "infinite", "scroll", "mobile"],
  },
  {
    id: "grid",
    label: "Grid",
    category: "mobile",
    subtitle: "Multi-column mobile quick-action tile grid with semantic icons and badges",
    platforms: "mobile",
    keywords: ["tiles", "palace", "shortcuts", "mobile"],
  },
];

const currentComponent = signal<ComponentId>("button");
const currentDocTab = signal<DocTabId>("examples");
const sidebarQuery = signal("");
const commandPaletteOpen = signal(false);
const mobileNavOpen = signal(false);

/** Whether the compact mobile component navigation drawer is open (reactive). */
export const isMobileNavOpen = () => mobileNavOpen();

/** Sets mobile navigation drawer visibility. */
export function setMobileNavOpen(open: boolean) {
  mobileNavOpen.set(open);
}

/** Active documentation view tab (`"examples"` or `"api"`, reactive). */
export const activeDocTab = () => currentDocTab();

/** Switches the active documentation view tab. */
export function selectDocTab(tab: DocTabId) {
  currentDocTab.set(tab);
}

/** Active showcase preview platform (`"desktop"` or `"mobile"`, reactive). */
export const activePlatformPreview = (): PlatformMode => uiPlatform();

/** Switches showcase preview between Desktop and Mobile idioms. */
export function setPlatformPreview(mode: PlatformMode) {
  setUIPlatformOverride(mode);
}

/** Toggles between Desktop and Mobile preview modes. */
export function togglePlatformPreview() {
  setUIPlatformOverride(uiPlatform() === "desktop" ? "mobile" : "desktop");
}

/** Currently active component in the gallery (reactive). */
export const activeComponent = () => currentComponent();

/** Metadata for the currently active component (reactive). */
export const activeComponentMeta = (): ComponentMeta =>
  COMPONENTS.find((c) => c.id === currentComponent()) ?? COMPONENTS[0];

/** Metadata for the category of the currently active component (reactive). */
export const activeCategoryMeta = (): CategoryMeta => {
  const cat = activeComponentMeta().category;
  return CATEGORIES.find((c) => c.id === cat) ?? CATEGORIES[0];
};

/** Navigates to an individual component showcase. */
export function selectComponent(id: ComponentId) {
  currentComponent.set(id);
  mobileNavOpen.set(false);
}

/** Moves selection to the previous or next component in catalog order. */
export function selectAdjacentComponent(delta: -1 | 1) {
  const idx = COMPONENTS.findIndex((c) => c.id === currentComponent());
  const next = (idx + delta + COMPONENTS.length) % COMPONENTS.length;
  currentComponent.set(COMPONENTS[next].id);
}

/** Current sidebar filter query (reactive). */
export const sidebarFilter = () => sidebarQuery();

/** Updates the sidebar filter query. */
export function setSidebarFilter(query: string) {
  sidebarQuery.set(query);
}

/** Filters components matching the current sidebar query. */
export function matchingComponents(category: CategoryId): ComponentMeta[] {
  const q = sidebarQuery().trim().toLowerCase();
  return COMPONENTS.filter((item) => {
    if (item.category !== category) return false;
    if (!q) return true;
    return (
      item.label.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      (item.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false)
    );
  });
}

/** Total count of components matching the current sidebar filter (reactive). */
export function totalMatchingComponents(): number {
  const q = sidebarQuery().trim().toLowerCase();
  if (!q) return COMPONENTS.length;
  return COMPONENTS.filter(
    (item) =>
      item.label.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      (item.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false),
  ).length;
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
