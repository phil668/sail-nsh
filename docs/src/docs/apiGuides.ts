import type { ComponentId, PlatformSupport } from "../store";
import type { ApiInterfaceDoc, ApiTypeDoc } from "./generatedApi";

export interface ApiMethodDoc {
  name: string;
  signature: string;
  description: string;
}

export interface ComponentApiGuide {
  /** Override import statement when non-standard (e.g. Foundation APIs from `"nsh"`). */
  importStatement?: string;
  /** Concise copyable JSX/TS usage snippet. */
  usage: string;
  /** Which platforms this component targets. */
  platformSupport: PlatformSupport;
  /** How the component renders and behaves on macOS/Windows/Linux/Desktop Web. */
  desktopBehavior: string;
  /** How the component renders and behaves on iOS/Android/Mobile Web. */
  mobileBehavior: string;
  /** Optional imperative functions / helpers documented alongside Props. */
  methods?: ApiMethodDoc[];
  /** Custom API tables for non-component Foundation pages (color-tokens, typography). */
  extraInterfaces?: ApiInterfaceDoc[];
  /** Custom exported types for Foundation pages. */
  extraTypes?: ApiTypeDoc[];
}

const DEFAULT_ADAPTIVE_DESKTOP =
  "Compact desktop pointer density (24/32/40pt), hover wash, visible focus ring, and keyboard shortcuts.";
const DEFAULT_ADAPTIVE_MOBILE =
  "Touch-first sizing (≥44pt iOS / 48dp Android), readable 16pt body copy, native Haptics, no hover dependency.";
const DESKTOP_ONLY_MOBILE_NOTE =
  "Desktop-first control. On narrow mobile viewports, prefer Mobile Kit alternatives such as VirtualList, Cell, Popup, or ActionSheet.";
const MOBILE_ONLY_DESKTOP_NOTE =
  "Mobile-idiom control. Also renders cleanly in Desktop / Web previews with full keyboard focus and pointer feedback.";

export const COMPONENT_API_GUIDES: Record<ComponentId, ComponentApiGuide> = {
  // ── Foundations ─────────────────────────────────────────────────────────────
  "color-tokens": {
    importStatement: 'import { colorScheme, setColorScheme, token } from "nsh";',
    usage: `<View class="rounded-(--radius) border border-border bg-card p-4">
  <Text class="text-sm font-medium text-foreground">Semantic surface</Text>
  <Text class="text-xs text-text-secondary">Adapts automatically to light & dark</Text>
</View>

// Reactive runtime token lookup (e.g. SVG tintColor)
const brandColor = () => token("primary");`,
    platformSupport: "both",
    desktopBehavior:
      "Reads light/dark semantic tokens from theme.json. Supports macOS/Windows system appearance sync and runtime toggle.",
    mobileBehavior:
      "Shares the exact same semantic token table in theme.json across iOS, Android, and Mobile Web.",
    methods: [
      {
        name: "token(name)",
        signature: "(name: keyof Tokens) => string",
        description: "Reads a semantic theme token reactively for inline styles such as SVG tintColor.",
      },
      {
        name: "colorScheme()",
        signature: '() => "light" | "dark"',
        description: "Returns the active appearance mode reactively.",
      },
      {
        name: "setColorScheme(mode)",
        signature: '(mode: "light" | "dark" | "system") => void',
        description: "Updates the app appearance in a single native token commit.",
      },
      {
        name: "uiPlatform() / setUIPlatformOverride()",
        signature: '() => "desktop" | "mobile"',
        description: "Reads or overrides the active Sail NSH density idiom (auto-detects platform.desktop by default).",
      },
    ],
    extraInterfaces: [
      {
        name: "Semantic Color Roles (theme.json)",
        description: "Use via Tailwind classes (bg-*, text-*, border-*) or token(). Raw hex/RGB literals are prohibited in UI code.",
        props: [
          {
            name: "primary / primary-hover / primary-active / primary-light",
            type: "ColorToken",
            required: false,
            defaultValue: "#b6002a / #e02447",
            description: "Sail brand accent, interactive states, soft tint, and primary-foreground pair.",
            isEvent: false,
          },
          {
            name: "background / card / popover / sidebar / surface-subtle",
            type: "ColorToken",
            required: false,
            defaultValue: "theme.json",
            description: "Layered surface tokens separating window canvas, cards, floating popups, and sidebars.",
            isEvent: false,
          },
          {
            name: "foreground / text-secondary / text-tertiary / text-disabled",
            type: "ColorToken",
            required: false,
            defaultValue: "theme.json",
            description: "Four-level readable text hierarchy calibrated for WCAG contrast in light and dark.",
            isEvent: false,
          },
          {
            name: "success / warning / destructive / info / neutral",
            type: "ColorToken",
            required: false,
            defaultValue: "theme.json",
            description: "Semantic status roles each paired with -hover, -active, -light, and -foreground tokens.",
            isEvent: false,
          },
          {
            name: "--radius-micro / --radius / --radius-lg / --radius-full",
            type: "RadiusToken",
            required: false,
            defaultValue: "2pt / 4pt / 8pt / 999px",
            description: "Concentric corner radius scale for chips, controls, cards, sheets, and pills.",
            isEvent: false,
          },
        ],
      },
    ],
  },
  typography: {
    importStatement: 'import { keymap, Text } from "nsh";',
    usage: `<View class="gap-2">
  <Text role="header" class="text-2xl leading-8 font-semibold text-foreground">
    Page Heading
  </Text>
  <Text class="text-sm leading-5 text-foreground">Default desktop body copy.</Text>
  <Text class="font-mono text-xs leading-4 text-text-tertiary tabular-nums">
    HKD 1,280,450.00 · {keymap.label("mod+k")}
  </Text>
</View>`,
    platformSupport: "both",
    desktopBehavior:
      "14pt (`text-sm`) default UI body, 12pt (`text-xs`) captions, monospace (`font-mono tabular-nums`) for shortcuts & numeric columns.",
    mobileBehavior:
      "16pt (`text-base`) primary touch control and body readability, scaling cleanly with iOS Dynamic Type and Android font scale.",
    extraInterfaces: [
      {
        name: "Typography Scale Classes",
        description: "Standard NSH Tailwind type ramp used across Sail Desktop and Mobile.",
        props: [
          {
            name: "text-2xl leading-8 font-semibold",
            type: "24pt / 32pt",
            required: false,
            defaultValue: null,
            description: "Page title and top-level heading (`role=\"header\"`).",
            isEvent: false,
          },
          {
            name: "text-base leading-6 font-medium",
            type: "16pt / 24pt",
            required: false,
            defaultValue: null,
            description: "Section heading on desktop; default body and control label size on mobile.",
            isEvent: false,
          },
          {
            name: "text-sm leading-5",
            type: "14pt / 20pt",
            required: false,
            defaultValue: null,
            description: "Default desktop interface copy, form labels, and table cell values.",
            isEvent: false,
          },
          {
            name: "text-xs leading-4",
            type: "12pt / 16pt",
            required: false,
            defaultValue: null,
            description: "Helper text, metadata, badges, and compact captions.",
            isEvent: false,
          },
          {
            name: "font-mono tabular-nums",
            type: "Utility",
            required: false,
            defaultValue: null,
            description: "Monospace font with fixed-width numerals for prices, code, IDs, and shortcuts.",
            isEvent: false,
          },
        ],
      },
    ],
  },
  icon: {
    usage: `<Icon name="check-circle" size="md" tone="success" />
<Icon name="loader" size="md" tone="primary" spin />
<Icon name="setting" size="lg" accessibilityLabel="Settings" />`,
    platformSupport: "both",
    desktopBehavior: "Renders official 56 Sail SVG templates tinted reactively via NSH token().",
    mobileBehavior: "Same SVG templates and reactive tinting; icon size scales cleanly with touch targets.",
    methods: [
      {
        name: "iconDataUri(name)",
        signature: "(name: IconName) => string",
        description: "Returns a cached SVG data URI for any official Sail or shell icon.",
      },
    ],
  },

  // ── General ─────────────────────────────────────────────────────────────────
  button: {
    usage: `<ButtonGroup>
  <Button variant="outline" label="Cancel" onPress={onCancel} />
  <Button variant="primary" icon="check" label="Save" loading={saving()} onPress={onSave} />
</ButtonGroup>

<IconButton
  icon="edit"
  variant="outline"
  accessibilityLabel="Edit item"
  tooltip={<Tooltip content="Edit" shortcut={keymap.label("mod+e")} />}
  onPress={onEdit}
/>`,
    platformSupport: "both",
    desktopBehavior:
      "Heights sm 24pt / md 32pt / lg 40pt; subtle hover wash, 0.97 press scale, focus-visible ring, Tooltip support.",
    mobileBehavior:
      "Auto-adapts to touch heights sm 36pt / md 44pt / lg 48pt with 16pt labels and native Haptics.selection() on press.",
  },
  link: {
    usage: `<Link href="https://nsh.dev" label="NSH Documentation" external />
<Link href="https://nsh.dev" variant="neutral" label="Guides" />`,
    platformSupport: "desktop",
    desktopBehavior:
      "Pointing-hand cursor (`cursor-pointer`), underline on hover, opens external URLs via native openUrl.",
    mobileBehavior: "Opens external URLs via system browser; prefer Button for in-app navigation.",
  },
  divider: {
    usage: `<Divider />
<Divider label="Section" align="start" />
<Divider orientation="vertical" />`,
    platformSupport: "both",
    desktopBehavior: "1pt semantic hairline (`border-border-subtle`) for horizontal or inline vertical grouping.",
    mobileBehavior: "Same semantic hairline for separating mobile content sections.",
  },

  // ── Form & Input ────────────────────────────────────────────────────────────
  field: {
    usage: `<Field label="Project Name" required error={nameError()} help="Visible to team members">
  {(ctx) => (
    <Input
      value={name()}
      onChange={({ value }) => name.set(value)}
      invalid={ctx.invalid}
      accessibilityLabel={ctx.accessibilityLabel}
      accessibilityDescribedBy={ctx.accessibilityDescribedBy}
    />
  )}
</Field>`,
    platformSupport: "both",
    desktopBehavior: "Binds label, help, and error line to control accessibility props automatically.",
    mobileBehavior: "Preserves accessible label/error wiring; pair with adaptive Input/Select for 44pt touch fields.",
  },
  input: {
    usage: `<Input
  value={query()}
  onChange={({ value }) => query.set(value)}
  prefixIcon="search"
  placeholder="Enter workspace name"
  clearable
/>`,
    platformSupport: "both",
    desktopBehavior: "Heights sm 24pt / md 32pt / lg 40pt with outlined/underlined styles, clearable, and password toggle.",
    mobileBehavior: "Auto-adapts to touch heights sm 36pt / md 44pt / lg 48pt with 16pt input text and native keyboardType.",
  },
  textarea: {
    usage: `<Textarea
  value={notes()}
  onChange={({ value }) => notes.set(value)}
  placeholder="Add release notes…"
  maxLength={240}
  showCount
/>`,
    platformSupport: "both",
    desktopBehavior: DEFAULT_ADAPTIVE_DESKTOP,
    mobileBehavior: DEFAULT_ADAPTIVE_MOBILE,
  },
  "input-number": {
    usage: `<InputNumber
  value={seats()}
  min={1}
  max={100}
  step={1}
  onChange={({ value }) => seats.set(value)}
/>`,
    platformSupport: "both",
    desktopBehavior: "Compact desktop numeric input with right-aligned +/- stepper buttons and keyboard Up/Down.",
    mobileBehavior: "Supports touch editing; for pure +/- mobile counters without keyboard input, prefer Mobile Kit Stepper.",
  },
  search: {
    usage: `<Search
  value={keyword()}
  onChange={({ value }) => keyword.set(value)}
  onSearch={(q) => runQuery(q)}
  placeholder="Search orders or symbols…"
/>`,
    platformSupport: "both",
    desktopBehavior: "Combines adaptive Input + leading search icon + optional action button.",
    mobileBehavior: "Adapts automatically to 44pt mobile touch height with native search return key.",
  },
  select: {
    usage: `<Select
  items={[
    { value: "hk", title: "Hong Kong (HKG)" },
    { value: "sg", title: "Singapore (SIN)" },
  ]}
  value={region()}
  onChange={({ value }) => region.set(value)}
  searchable
  cleanable
/>`,
    platformSupport: "both",
    desktopBehavior: "Trigger-width anchored popover with keyboard arrows, typeahead, Escape dismissal, and inline search.",
    mobileBehavior: "Automatically switches presentation to a bottom Sheet with scrim backdrop and 44pt touch option rows.",
  },
  checkbox: {
    usage: `<Checkbox
  checked={enabled()}
  onChange={({ checked }) => enabled.set(checked)}
  label="Enable audit logs"
/>`,
    platformSupport: "both",
    desktopBehavior: DEFAULT_ADAPTIVE_DESKTOP,
    mobileBehavior: DEFAULT_ADAPTIVE_MOBILE,
  },
  radio: {
    usage: `<RadioGroup value={tier()} onChange={({ value }) => tier.set(value)}>
  <Radio value="standard" label="Standard" />
  <Radio value="ha" label="High Availability" variant="card" description="Multi-zone failover" />
</RadioGroup>`,
    platformSupport: "both",
    desktopBehavior: "Mutually exclusive group with arrow-key navigation in default or card variants.",
    mobileBehavior: "Card variant offers generous touch hit area ideal for mobile checkout and plan selectors.",
  },
  switch: {
    usage: `<Switch
  checked={autoSync()}
  onChange={({ checked }) => autoSync.set(checked)}
  label="Auto-sync state"
/>`,
    platformSupport: "both",
    desktopBehavior: "Immediate boolean toggle with smooth 150ms thumb slide and focus ring.",
    mobileBehavior: "Pairs cleanly inside Mobile Kit Cell `extra` slot for settings screens.",
  },
  "check-tag": {
    usage: `<CheckTagGroup
  options={[
    { value: "hk", label: "Hong Kong" },
    { value: "sg", label: "Singapore" },
  ]}
  value={selected()}
  onChange={selected.set}
  multiple
/>`,
    platformSupport: "both",
    desktopBehavior: DEFAULT_ADAPTIVE_DESKTOP,
    mobileBehavior: "Works well as touchable horizontal filter chips in mobile search headers.",
  },
  "date-picker": {
    usage: `<DatePicker
  value={date()}
  onChange={({ value }) => date.set(value)}
  presets={[{ label: "Today", value: "2026-12-24" }]}
  cleanable
/>`,
    platformSupport: "both",
    desktopBehavior: "Anchored calendar popover (2 months side-by-side in range mode) with left shortcuts panel and time editor.",
    mobileBehavior: "Switches automatically to a bottom Sheet with single-month view and 44pt trigger height.",
  },
  "time-picker": {
    usage: `<TimePicker
  value={cutoff()}
  onChange={({ value }) => cutoff.set(value)}
  precision="minute"
/>`,
    platformSupport: "both",
    desktopBehavior: "Keyboard-driven hour/minute/second segments with arrow stepping.",
    mobileBehavior: "Supports direct segment input; pair with Mobile Kit Picker for multi-column wheel-style selection.",
  },
  slider: {
    usage: `<Slider
  value={volume()}
  min={0}
  max={100}
  step={5}
  onChange={({ value }) => volume.set(value)}
/>`,
    platformSupport: "both",
    desktopBehavior: "1:1 UI-thread pointer drag with keyboard arrow support for single value or dual-thumb range.",
    mobileBehavior: "Smooth 1:1 native touch drag on iOS and Android.",
  },

  // ── Navigation ──────────────────────────────────────────────────────────────
  tabs: {
    usage: `<Tabs variant="line" accessibilityLabel="Section tabs">
  <Tab label="Overview" selected={tab() === "overview"} onPress={() => tab.set("overview")} />
  <Tab label="API" badge="12" selected={tab() === "api"} onPress={() => tab.set("api")} />
</Tabs>`,
    platformSupport: "both",
    desktopBehavior: "Line and pill tabs with native sliding indicator (`indicatorClass`) and Left/Right arrow navigation.",
    mobileBehavior: "Works as mobile top segmented/underline tabs; use Mobile Kit TabBar for bottom app destinations.",
  },
  "segmented-control": {
    usage: `<SegmentedControl
  options={[
    { value: "desktop", label: "Desktop" },
    { value: "mobile", label: "Mobile" },
  ]}
  value={mode()}
  onChange={mode.set}
/>`,
    platformSupport: "both",
    desktopBehavior: "Compact ToggleGroup switcher with concentric inner radius and arrow-key traversal.",
    mobileBehavior: "Ideal for compact 2–3 way filter switches in mobile headers or cards.",
  },
  breadcrumb: {
    usage: `<Breadcrumb
  items={[
    { id: "home", label: "Workspace", onPress: goHome },
    { id: "settings", label: "Security" },
  ]}
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Hierarchical path trail with chevron or slash separators.",
    mobileBehavior: "Prefer Mobile Kit NavBar with back button and NavStack gestures on phones.",
  },
  menu: {
    usage: `<Menu trigger={<Button label="Actions" trailingIcon="arrow-down" />}>
  <MenuItem label="Duplicate" icon="copy" shortcut={keymap.label("mod+d")} onSelect={onDup} />
  <MenuSeparator />
  <MenuItem label="Delete" icon="trash" destructive onSelect={onDelete} />
</Menu>`,
    platformSupport: "both",
    desktopBehavior: "Anchored dropdown popover with keyboard navigation, shortcut hints, and cascading Submenu.",
    mobileBehavior: "Automatically switches to a bottom Sheet with scrim backdrop and 44pt touch rows.",
  },
  pagination: {
    usage: `<Pagination
  page={page()}
  total={240}
  pageSize={20}
  showTotal
  showQuickJumper
  onChange={page.set}
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Desktop numbered pager with total counter, compact mode, and quick page jumper.",
    mobileBehavior: "Prefer Mobile Kit VirtualList with `onLoadMore` infinite scrolling on phones.",
  },
  steps: {
    usage: `<Steps
  current={step()}
  items={[
    { id: "draft", title: "Draft" },
    { id: "review", title: "Review" },
    { id: "settled", title: "Settled" },
  ]}
/>`,
    platformSupport: "both",
    desktopBehavior: "Horizontal or vertical multi-step progress tracker with numbered, dot, and error states.",
    mobileBehavior: "Use `direction=\"vertical\"` or concise 3-step horizontal bars on phone widths.",
  },

  // ── Data Display ────────────────────────────────────────────────────────────
  card: {
    usage: `<Card
  title="Account Summary"
  subtitle="Updated just now"
  extra={<Tag label="Active" tone="success" size="sm" />}
>
  <Text class="text-sm text-text-secondary">Card content goes here.</Text>
</Card>`,
    platformSupport: "both",
    desktopBehavior: "Flat Sail card surface (`bg-card`) with hairline border and header/extra/footer slots.",
    mobileBehavior: "Same flat card surface; combine with CellGroup for inset mobile settings blocks.",
  },
  tag: {
    usage: `<Tag label="Settled" tone="success" icon="check-circle" />
<Tag label="Removable" closable onClose={onRemove} />`,
    platformSupport: "both",
    desktopBehavior: "Compact neutral metadata and semantic status tags in light, solid, and outline variants.",
    mobileBehavior: "Same semantic tag tokens; keeps labels legible alongside mobile Cells and Cards.",
  },
  badge: {
    usage: `<Badge count={12} max={99}>
  <IconButton icon="notification" accessibilityLabel="Notifications" />
</Badge>
<Badge dot tone="success" />`,
    platformSupport: "both",
    desktopBehavior: "Unread numeric pill counters with overflow cap and compact 6pt status dots.",
    mobileBehavior: "Anchors cleanly on mobile icons, Cells, TabBar items, and Grid tiles.",
  },
  avatar: {
    usage: `<AvatarGroup limit={3}>
  <Avatar name="Ada Lovelace" />
  <Avatar name="Grace Hopper" />
</AvatarGroup>`,
    platformSupport: "both",
    desktopBehavior: "Image or initials avatars (`sm` 24pt to `xl` 64pt) with stacked AvatarGroup overflow.",
    mobileBehavior: "Consistent circle/square avatars across profile headers and mobile list cells.",
  },
  "data-table": {
    usage: `<DataTable
  columns={[
    { key: "account", title: "Account", sortable: true },
    { key: "balance", title: "Balance", align: "right", sortable: true },
  ]}
  data={rows()}
  sort={sort()}
  onSortChange={({ sort }) => setSort(sort)}
  class="h-72"
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Native virtualized table with column sorting, resizing, striping, selection, and density tiers.",
    mobileBehavior: DESKTOP_ONLY_MOBILE_NOTE,
  },
  collapse: {
    usage: `<Collapse accordion defaultOpen={["a"]}>
  <CollapseItem id="a" title="Keyboard Contract">
    <Text class="text-sm text-text-secondary">Full keyboard and focus support.</Text>
  </CollapseItem>
</Collapse>`,
    platformSupport: "both",
    desktopBehavior: "Native spring height reveal with animated chevron rotation.",
    mobileBehavior: "Touch-friendly disclosure rows ideal for FAQs and mobile detail drawers.",
  },
  statistic: {
    usage: `<Statistic
  title="Net Settlement"
  value="1,280,450"
  prefix="HKD "
  trend="up"
  delta="+4.2%"
/>`,
    platformSupport: "both",
    desktopBehavior: "Tabular monospace KPI figures with prefix, suffix, and directional trend deltas.",
    mobileBehavior: "Stacks cleanly inside mobile summary cards and 2-column metric rows.",
  },
  descriptions: {
    usage: `<Descriptions
  bordered
  columns={2}
  items={[
    { key: "id", label: "Order ID", value: "ORD-2026-8841", mono: true },
    { key: "status", label: "Status", content: <Tag label="Settled" tone="success" size="sm" /> },
  ]}
/>`,
    platformSupport: "both",
    desktopBehavior: "Multi-column inspector key-value grid in plain or bordered presentation.",
    mobileBehavior: "Use `columns={1}` or Mobile Kit `CellGroup` on phone viewports.",
  },
  empty: {
    usage: `<Empty
  icon="inbox"
  title="No pending orders"
  description="New settlement instructions will appear here."
  actions={<Button variant="primary" label="Create Order" onPress={onCreate} />}
/>`,
    platformSupport: "both",
    desktopBehavior: "Restrained placeholder with semantic icon, explanation, and recovery CTA.",
    mobileBehavior: "Centers cleanly inside mobile list containers and empty screens.",
  },

  // ── Feedback & Overlays ─────────────────────────────────────────────────────
  alert: {
    usage: `<Alert
  tone="warning"
  title="Certificate expires in 7 days"
  description="Rotate the signing certificate before Friday."
  closable
  onClose={onDismiss}
/>`,
    platformSupport: "both",
    desktopBehavior: "Multi-line inline semantic status banner with icon, description, action, and close button.",
    mobileBehavior: "Works for rich inline notices; for compact single-line mobile strips, use Mobile Kit NoticeBar.",
  },
  dialog: {
    usage: `<Dialog
  open={open()}
  onOpenChange={open.set}
  title="Rename Workspace"
  footer={
    <ButtonGroup>
      <Button variant="outline" label="Cancel" onPress={() => open.set(false)} />
      <Button variant="primary" label="Save" onPress={onSave} />
    </ButtonGroup>
  }
>
  <Input value={name()} onChange={({ value }) => name.set(value)} />
</Dialog>

// Native system confirmation
const ok = await confirmAction({
  title: "Delete workspace?",
  confirmLabel: "Delete",
  destructive: true,
});`,
    platformSupport: "both",
    desktopBehavior: "Centered modal over transparent backdrop with border/shadow separation, focus trap & restoration.",
    mobileBehavior: "Switches to scrim backdrop, mobile-proportioned width (`max-w-[92%]`), and `rounded-(--radius-lg)`.",
    methods: [
      {
        name: "confirmAction(options)",
        signature: "(options: ConfirmOptions) => Promise<boolean>",
        description: "Shows the native platform AlertDialog (or mobile ActionSheet via `presentation: \"actionSheet\"`).",
      },
    ],
  },
  drawer: {
    usage: `<Drawer
  open={open()}
  onOpenChange={open.set}
  title="Inspector"
  footer={<Button variant="primary" label="Apply" onPress={() => open.set(false)} />}
>
  <Text class="text-sm text-text-secondary">Drawer content</Text>
</Drawer>`,
    platformSupport: "both",
    desktopBehavior: "Defaults to trailing `" + "right" + "` edge panel (`sm`/`md`/`lg` width tiers) with pinned footer.",
    mobileBehavior: "Defaults to `" + "bottom" + "` sheet with drag grabber and swipe-to-dismiss when `side` is omitted.",
  },
  popover: {
    usage: `<Popover trigger={<Button label="Details" />}>
  <View class="w-64 gap-2 p-3">
    <Text class="text-sm font-medium text-foreground">Quick Summary</Text>
  </View>
</Popover>`,
    platformSupport: "desktop",
    desktopBehavior: "Trigger-anchored floating panel sharing Sail popup surface and smooth scale/fade motion.",
    mobileBehavior: "Prefer Mobile Kit Popup (bottom sheet) for secondary panels on phone screens.",
  },
  popconfirm: {
    usage: `<Popconfirm
  title="Remove cached bundle?"
  description="Next startup will rebuild local artifacts."
  confirmLabel="Remove"
  destructive
  onConfirm={onRemove}
  trigger={<Button variant="outline" label="Remove" />}
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Lightweight inline confirmation popover anchored directly to the triggering control.",
    mobileBehavior: "Prefer Mobile Kit ActionSheet or `confirmAction()` for touch confirmations.",
  },
  tooltip: {
    usage: `<IconButton
  icon="copy"
  accessibilityLabel="Copy link"
  tooltip={<Tooltip content="Copy link" shortcut={keymap.label("mod+c")} />}
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Hover and keyboard-focus hint with optional monospace shortcut badge.",
    mobileBehavior: "Tooltips are pointer-oriented and omitted on touch screens; rely on clear labels instead.",
  },
  toast: {
    usage: `// Mount once near your root
<ToastViewport />

// Trigger imperatively anywhere
toast.success("Saved changes", "All settings synced.");
toast.danger("Connection lost");`,
    platformSupport: "both",
    desktopBehavior: "Stacks at `bottomRight` by default with spring slide/fade and optional inline action.",
    mobileBehavior: "Automatically anchors at `topCenter` on mobile viewports when `placement` is omitted.",
    methods: [
      { name: "toast.show(options)", signature: "(options: ToastOptions) => number", description: "Queues a toast notification and returns its id." },
      { name: "toast.info / success / warning / danger", signature: "(title: string, description?: string) => number", description: "Convenience helpers for semantic notification tones." },
      { name: "toast.dismiss(id) / toast.clear()", signature: "(id?: number) => void", description: "Dismisses one active toast or clears the entire stack." },
    ],
  },
  progress: {
    usage: `<Progress value={68} tone="brand" showValue />
<Progress indeterminate tone="info" />`,
    platformSupport: "both",
    desktopBehavior: "Smooth determinate bar and indeterminate loading strip across semantic tones.",
    mobileBehavior: "Full-width progress bar suitable for mobile upload, onboarding, and sync headers.",
  },
  loading: {
    usage: `<Loading loading={isFetching()} label="Loading records…">
  <Card title="Content">…</Card>
</Loading>
<Spinner size="md" />`,
    platformSupport: "both",
    desktopBehavior: "Translucent region overlay with brand spinner (`motion-reduce:animate-none` aware).",
    mobileBehavior: "Same translucent overlay and standalone Spinner; pair with Overlay for full-screen blocking states.",
  },
  skeleton: {
    usage: `<View class="gap-3">
  <Skeleton variant="circle" width={40} height={40} />
  <SkeletonText lines={3} />
</View>`,
    platformSupport: "both",
    desktopBehavior: "Shape placeholders and multi-line SkeletonText matching final content geometry.",
    mobileBehavior: "Ideal for mobile feed and Cell loading states without layout shift.",
  },
  result: {
    usage: `<Result
  status="success"
  title="Settlement Confirmed"
  description="Batch #1042 cleared across all accounts."
  extra={<Button variant="primary" label="Done" onPress={onDone} />}
/>`,
    platformSupport: "both",
    desktopBehavior: "Centered full-section outcome banner for decisive workflow completion or error states.",
    mobileBehavior: "Maps directly to Sail Design for Mobile `Result 结果` full-screen outcome pages.",
  },

  // ── Desktop Kit ─────────────────────────────────────────────────────────────
  "command-palette": {
    usage: `<CommandPalette
  open={open()}
  onOpenChange={open.set}
  items={[{ id: "new", label: "New Order", group: "Actions", shortcut: "mod+n" }]}
  onSelect={runCommand}
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Global ⌘K fuzzy command launcher with keyboard traversal, group headers, and shortcut hints.",
    mobileBehavior: DESKTOP_ONLY_MOBILE_NOTE,
  },
  toolbar: {
    usage: `<Toolbar accessibilityLabel="Formatting">
  <ToolbarGroup accessibilityLabel="History">
    <IconButton icon="rotate-left" accessibilityLabel="Undo" />
    <IconButton icon="rotate-right" accessibilityLabel="Redo" />
  </ToolbarGroup>
  <ToolbarSeparator />
  <Button size="sm" label="Export" />
</Toolbar>`,
    platformSupport: "desktop",
    desktopBehavior: "Roving-focus horizontal or vertical command strip with grouped actions.",
    mobileBehavior: "Use Mobile Kit NavBar trailing actions or ActionSheet on phone screens.",
  },
  "split-pane": {
    usage: `<SplitPane
  axis="horizontal"
  initialSize={260}
  minSize={180}
  maxSize={420}
  first={<View class="p-3"><Text>Sidebar</Text></View>}
  second={<View class="p-3"><Text>Detail</Text></View>}
/>`,
    platformSupport: "desktop",
    desktopBehavior: "1:1 UI-thread draggable split handle with min/max constraints and keyboard resizing.",
    mobileBehavior: "On phones, replace side-by-side split views with single-column NavStack push navigation.",
  },
  tree: {
    usage: `<Tree
  items={[
    { id: "ui", label: "src/ui", children: [{ id: "btn", label: "Button.tsx" }] },
  ]}
  selected={selected()}
  onSelectedChange={({ selected }) => setSelected(selected)}
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Virtualized hierarchical explorer with spring reveal and arrow-key expand/collapse.",
    mobileBehavior: "Prefer drill-down Mobile Kit CellGroup + NavBar stacks on phone screens.",
  },
  "context-menu": {
    usage: `<ContextMenu
  menu={
    <>
      <MenuItem label="Rename" icon="edit" onSelect={onRename} />
      <MenuItem label="Delete" icon="trash" destructive onSelect={onDelete} />
    </>
  }
>
  <View class="p-4"><Text>Right-click here</Text></View>
</ContextMenu>`,
    platformSupport: "desktop",
    desktopBehavior: "Right-click contextual menu anchored to the pointer with full MenuItem & Submenu support.",
    mobileBehavior: "Opens as a bottom sheet on mobile or pair with an explicit `more` icon trigger + ActionSheet.",
  },
  "shortcut-input": {
    usage: `<ShortcutInput
  value={hotkey()}
  onChange={({ value }) => hotkey.set(value)}
  placeholder="Press shortcut…"
/>`,
    platformSupport: "desktop",
    desktopBehavior: "Captures desktop modifier + key combinations formatted in native platform glyph notation.",
    mobileBehavior: DESKTOP_ONLY_MOBILE_NOTE,
  },

  // ── Mobile Kit ──────────────────────────────────────────────────────────────
  "nav-bar": {
    usage: `<NavBar
  title="Order Detail"
  subtitle="HKEX · Settled"
  showBack
  onBack={goBack}
  right={<IconButton icon="more" accessibilityLabel="More options" />}
/>`,
    platformSupport: "mobile",
    desktopBehavior: MOBILE_ONLY_DESKTOP_NOTE,
    mobileBehavior: "44pt touch targets, centered header title, pairs directly with NSH NavStack and native back gestures.",
  },
  "tab-bar": {
    usage: `<TabBar
  activeKey={tab()}
  onChange={tab.set}
  items={[
    { key: "home", title: "Home", icon: "home", selectedIcon: "home-solid" },
    { key: "alerts", title: "Alerts", icon: "notification", badge: "5" },
    { key: "account", title: "Account", icon: "user" },
  ]}
/>`,
    platformSupport: "mobile",
    desktopBehavior: "Renders an accessible Sail bottom `Tabs` bar for previews; on desktop apps prefer sidebar NavItem.",
    mobileBehavior: "Delegates to native iOS `UITabBar` (Liquid Glass on iOS 26) and Android Material 3 NavigationBar via `nsh/mobile`.",
  },
  cell: {
    usage: `<CellGroup title="Account" footer="Synced across devices">
  <Cell icon="user" title="Trading Profile" value="Institutional" arrow onPress={openProfile} />
  <Cell
    icon="lock"
    title="Biometric Sign-In"
    bordered={false}
    extra={<Switch checked={bio()} onChange={({ checked }) => bio.set(checked)} />}
  />
</CellGroup>`,
    platformSupport: "mobile",
    desktopBehavior: MOBILE_ONLY_DESKTOP_NOTE,
    mobileBehavior: "48pt minimum touch row height, fixed leading icon lane, disclosure chevron, and native press wash.",
  },
  popup: {
    usage: `<Popup
  open={open()}
  onOpenChange={open.set}
  side="bottom"
  title="Quick Deposit"
  footer={<Button variant="primary" label="Confirm" onPress={() => open.set(false)} />}
>
  <Text class="text-sm text-text-secondary">Sheet body content</Text>
</Popup>

<Overlay open={busy()} onOpenChange={busy.set}>
  <Spinner size="md" />
</Overlay>`,
    platformSupport: "mobile",
    desktopBehavior: MOBILE_ONLY_DESKTOP_NOTE,
    mobileBehavior: "Native edge Sheet with grabber, optional detents, swipe-to-dismiss, scrim backdrop, and focus return.",
  },
  "action-sheet": {
    usage: `<ActionSheet
  open={open()}
  onOpenChange={open.set}
  title="Watchlist Actions"
  actions={[
    { id: "share", label: "Share Report", icon: "download" },
    { id: "delete", label: "Delete", icon: "trash", destructive: true },
  ]}
  onSelect={handleAction}
/>`,
    platformSupport: "mobile",
    desktopBehavior: MOBILE_ONLY_DESKTOP_NOTE,
    mobileBehavior: "48pt touch action rows anchored to bottom edge with separated Cancel row, swipe dismiss, and Haptics.",
  },
  "notice-bar": {
    usage: `<NoticeBar
  tone="warning"
  mode="closable"
  text="Maintenance window begins Saturday 02:00 HKT."
  onClose={onDismiss}
/>`,
    platformSupport: "mobile",
    desktopBehavior: MOBILE_ONLY_DESKTOP_NOTE,
    mobileBehavior: "Compact single-line or wrappable status banner with link chevron, inline action, or close button.",
  },
  picker: {
    usage: `<Picker
  open={open()}
  onOpenChange={open.set}
  title="Settlement Preference"
  columns={[
    { key: "ccy", title: "Currency", options: [{ value: "hkd", label: "HKD" }, { value: "usd", label: "USD" }] },
  ]}
  value={value()}
  onConfirm={value.set}
/>`,
    platformSupport: "mobile",
    desktopBehavior: MOBILE_ONLY_DESKTOP_NOTE,
    mobileBehavior: "Bottom Sheet selector with Cancel / Title / Confirm header, single or multi-column touch options, and Haptics.",
  },
  stepper: {
    usage: `<Stepper
  value={qty()}
  min={1}
  max={99}
  step={1}
  onChange={qty.set}
/>`,
    platformSupport: "mobile",
    desktopBehavior: "Renders compact 24/32/40pt +/- buttons on desktop.",
    mobileBehavior: "Renders touch-sized 36/44/48pt +/- controls with automatic clamping and Haptics.selection().",
  },
  "virtual-list": {
    usage: `<VirtualList
  items={records()}
  keyExtractor={(item) => item.id}
  onLoadMore={fetchNextPage}
  class="h-80"
  renderItem={(item) => <Cell title={item().title} value={item().amount} bordered={false} />}
/>`,
    platformSupport: "mobile",
    desktopBehavior: "Uses the same native cell-recycling NSH List for large feeds on desktop as well.",
    mobileBehavior: "Native virtualized scrolling with cell recycling, hairline separators, loading footer, and Sail Empty state.",
  },
  grid: {
    usage: `<Grid
  columns={4}
  items={[
    { id: "transfer", label: "Transfer", icon: "arrow-rise", iconTone: "primary" },
    { id: "alerts", label: "Alerts", icon: "notification", badge: "3" },
  ]}
  onSelect={handleSelect}
/>`,
    platformSupport: "mobile",
    desktopBehavior: MOBILE_ONLY_DESKTOP_NOTE,
    mobileBehavior: "Evenly distributed 2–5 column quick-action touch tiles with semantic icon tones and badge overlays.",
  },
};
