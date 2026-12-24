import { computed, keymap, signal, Text, View } from "nsh";
import {
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CheckTagGroup,
  Collapse,
  CollapseItem,
  confirmAction,
  ContextMenu,
  DataTable,
  DatePicker,
  Descriptions,
  Dialog,
  Divider,
  Drawer,
  Empty,
  Field,
  Icon,
  IconButton,
  Input,
  InputNumber,
  Link,
  Loading,
  Menu,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  Pagination,
  Popconfirm,
  Popover,
  Progress,
  Radio,
  RadioGroup,
  Result,
  Search,
  SegmentedControl,
  Select,
  ShortcutInput,
  Skeleton,
  SkeletonText,
  Slider,
  Spinner,
  SplitPane,
  SplitPanel,
  Statistic,
  Steps,
  Submenu,
  Switch,
  Tab,
  Tabs,
  Tag,
  Textarea,
  TimePicker,
  toast,
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
  Tooltip,
  Tree,
  type DataTableColumn,
  type DataTableDensity,
  type DataTableSort,
  type DatePickerValue,
  type DateRangePreset,
  type IconName,
  type SliderValue,
  type TreeItem,
} from "../ui";
import { setCommandPaletteOpen } from "../store";

const TOKEN_SWATCHES: { name: string; role: string; bgClass: string }[] = [
  { name: "Primary", role: "brand (#b6002a)", bgClass: "bg-primary" },
  { name: "Primary Light", role: "brand-light", bgClass: "bg-primary-light" },
  { name: "Success", role: "success (#03bdc4)", bgClass: "bg-success" },
  { name: "Warning", role: "warning (#ea6101)", bgClass: "bg-warning" },
  { name: "Destructive", role: "danger (#ee3738)", bgClass: "bg-destructive" },
  { name: "Info", role: "info (#9f539b)", bgClass: "bg-info" },
  { name: "Neutral", role: "neutral (#75828b)", bgClass: "bg-neutral" },
  { name: "Surface Subtle", role: "bg-2 / fill-4", bgClass: "bg-surface-subtle" },
];

const SHOWCASE_ICONS: IconName[] = [
  "sail",
  "home",
  "search",
  "settings",
  "bell",
  "sun",
  "moon",
  "plus",
  "edit",
  "copy",
  "trash",
  "check-circle",
  "alert-triangle",
  "alert-circle",
  "info",
  "folder",
  "file",
  "table",
  "panel-right",
  "external-link",
];

/** Foundations: Sail semantic tokens, radii, typography, and SVG icons. */
export function FoundationsSection() {
  return (
    <View class="gap-6">
      <Card
        title="Semantic Color Tokens"
        subtitle="Defined once in theme.json for light & dark; zero raw hex in presentation code"
      >
        <View class="flex-row flex-wrap gap-3">
          <Each of={TOKEN_SWATCHES} key={(s) => s.name}>
            {(swatch) => (
              <View class="w-40 overflow-hidden rounded-(--radius) border border-border-subtle bg-card">
                <View class={`h-12 w-full ${swatch().bgClass}`} />
                <View class="gap-0.5 p-2.5">
                  <Text class="text-xs leading-4 font-medium text-foreground">
                    {swatch().name}
                  </Text>
                  <Text class="text-xs leading-4 text-text-tertiary">{swatch().role}</Text>
                </View>
              </View>
            )}
          </Each>
        </View>
      </Card>

      <Card
        title="Typography & Spacing Scale"
        subtitle="Platform UI font for prose and tabular monospace for shortcuts and numeric figures"
      >
        <View class="gap-3">
          <Text class="text-2xl leading-8 font-semibold text-foreground">
            Heading — Sail Desktop UI
          </Text>
          <Text class="text-base leading-6 font-medium text-foreground">
            Section Title — Clear visual hierarchy without clutter
          </Text>
          <Text class="text-sm leading-5 text-foreground">
            Body (14pt) — Default desktop interface copy for forms, tables, and lists.
          </Text>
          <Text class="text-xs leading-4 text-text-secondary">
            Caption (12pt) — Supporting metadata, timestamps, and field helper copy.
          </Text>
          <Text class="font-mono text-xs leading-4 text-text-tertiary tabular-nums">
            HKD 1,280,450.00 · {keymap.label("mod+k")} · SHA-256
          </Text>
        </View>
      </Card>

      <Card
        title="SVG Icon Family"
        subtitle="Unified 24x24 vector templates tinted reactively via NSH token()"
      >
        <View class="flex-row flex-wrap gap-2">
          <Each of={SHOWCASE_ICONS} key={(name) => name}>
            {(name) => (
              <View class="w-24 items-center gap-1.5 rounded-(--radius) border border-border-subtle bg-surface-subtle/50 p-2.5">
                <Icon name={name()} size="md" tone="foreground" />
                <Text class="text-xs leading-4 text-text-tertiary">{name()}</Text>
              </View>
            )}
          </Each>
        </View>
      </Card>
    </View>
  );
}

/** General: Button, IconButton, ButtonGroup, Link, Divider. */
export function GeneralSection() {
  const pressCount = signal(0);
  const loading = signal(false);

  return (
    <View class="gap-6">
      <Card
        title="Button Variants"
        subtitle="Primary is reserved for the default commit; outline/secondary/ghost handle routine commands"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              label="Primary"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="secondary"
              label="Secondary"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="outline"
              label="Outline"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="outline-primary"
              label="Outline Primary"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="ghost"
              label="Ghost"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="danger"
              label="Danger"
              onPress={() => pressCount.update((c) => c + 1)}
            />
          </View>

          <Text class="text-xs leading-4 text-text-secondary tabular-nums">
            Activations: {pressCount()}
          </Text>

          <Divider label="Sizes & Shapes" align="start" />

          <View class="flex-row flex-wrap items-center gap-2.5">
            <Button variant="primary" size="sm" label="Small 24pt" />
            <Button variant="primary" size="md" label="Medium 32pt" />
            <Button variant="primary" size="lg" label="Large 40pt" />
            <Button variant="outline" shape="round" icon="plus" label="Round" />
            <Button
              variant="primary"
              loading={loading()}
              label={loading() ? "Saving…" : "Toggle Loading"}
              onPress={() => loading.update((v) => !v)}
            />
            <Button variant="primary" disabled label="Disabled" />
          </View>

          <Divider label="IconButton & ButtonGroup" align="start" />

          <ButtonGroup accessibilityLabel="Document toolbar">
            <IconButton
              icon="edit"
              variant="outline"
              accessibilityLabel="Edit item"
              tooltip={<Tooltip content="Edit item" shortcut={keymap.label("mod+e")} />}
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <IconButton
              icon="copy"
              variant="outline"
              accessibilityLabel="Copy item"
              tooltip={<Tooltip content="Copy item" shortcut={keymap.label("mod+c")} />}
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <IconButton
              icon="trash"
              variant="ghost"
              accessibilityLabel="Delete item"
              tooltip={<Tooltip content="Delete item" />}
              onPress={() => pressCount.update((c) => c + 1)}
            />
          </ButtonGroup>
        </View>
      </Card>

      <Card
        title="External Links & Dividers"
        subtitle="Links are reserved for external URLs/docs and use the pointing-hand cursor"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-5">
            <Link href="https://nsh.dev" label="NSH Documentation" external />
            <Link href="https://nsh.dev/docs/design-guides" variant="neutral" label="Design Guides" external />
            <Link href="https://nsh.dev" variant="danger" label="Deprecated Endpoint" />
            <Link href="https://nsh.dev" disabled label="Disabled Link" />
          </View>
          <Divider />
          <View class="h-6 flex-row items-center gap-3">
            <Text class="text-sm text-foreground">Region A</Text>
            <Divider orientation="vertical" />
            <Text class="text-sm text-foreground">Region B</Text>
            <Divider orientation="vertical" />
            <Text class="text-sm text-text-secondary">Region C</Text>
          </View>
        </View>
      </Card>
    </View>
  );
}

const REGION_OPTIONS = [
  { value: "hk", title: "Hong Kong (HKG)", group: "Asia Pacific" },
  { value: "sg", title: "Singapore (SIN)", group: "Asia Pacific" },
  { value: "sz", title: "Shenzhen (SZX)", group: "Asia Pacific" },
  { value: "ldn", title: "London (LDN)", group: "Europe" },
  { value: "fra", title: "Frankfurt (FRA)", group: "Europe" },
];

const DATE_PRESETS: DateRangePreset[] = [
  { label: "Today", value: "2026-12-23" },
  { label: "Year End", value: "2026-12-31" },
  { label: "Q1 Start", value: "2027-01-01" },
];

const RANGE_PRESETS: DateRangePreset[] = [
  { label: "Last 7 days", value: ["2026-12-17", "2026-12-23"], description: "Dec 17 – Dec 23" },
  { label: "December", value: ["2026-12-01", "2026-12-31"], description: "Dec 1 – Dec 31" },
];

/** Form & Input: Field, Input, Textarea, InputNumber, DatePicker, Checkbox, Radio, Switch, Select. */
export function FormSection() {
  const projectName = signal("");
  const secretKey = signal("sail_live_9938");
  const notes = signal("Desktop workspace settings");
  const seats = signal<number | null>(12);
  const region = signal<string | null>("hk");
  const settlementDate = signal<DatePickerValue>("2026-12-23");
  const scheduledAt = signal<DatePickerValue>("2026-12-23T09:30");
  const auditRange = signal<DatePickerValue>(["2026-12-17", "2026-12-23"]);
  const cutoffTime = signal("16:30:00");
  const searchQuery = signal("");
  const lastSearch = signal<string | null>(null);
  const selectedTags = signal<string[]>(["hk", "desktop"]);
  const agreeTerms = signal(true);
  const partialSelected = signal(true);
  const deployMode = signal("standard");
  const autoSync = signal(true);
  const triedSubmit = signal(false);
  const submittedText = signal<string | null>(null);

  const nameError = () =>
    triedSubmit() && projectName().trim().length < 2
      ? "Enter a project name of at least 2 characters."
      : null;

  const handleSubmit = () => {
    triedSubmit.set(true);
    if (nameError()) return;
    submittedText.set(
      `Saved ${projectName().trim()} · ${region() ?? "none"} · ${seats() ?? 0} seats`,
    );
    toast.success("Workspace saved", `${projectName().trim()} is ready.`);
  };

  return (
    <View class="gap-6">
      <Card
        title="Interactive Form Composition"
        subtitle="Validates on submit, links errors via accessibilityDescribedBy, and preserves keyboard order"
        footer={
          <ButtonGroup>
            <Button
              variant="outline"
              label="Reset"
              onPress={() => {
                projectName.set("");
                triedSubmit.set(false);
                submittedText.set(null);
              }}
            />
            <Button variant="primary" label="Create Workspace" onPress={handleSubmit} />
          </ButtonGroup>
        }
      >
        <View class="gap-4">
          <If when={submittedText()}>
            {(msg) => <Alert tone="success" title={msg()} />}
          </If>

          <View class="flex-row gap-4">
            <Field
              label="Project Name"
              required
              help="Used as the window title and package slug."
              error={nameError()}
              class="flex-1"
            >
              {(field) => (
                <Input
                  value={projectName()}
                  onChange={({ value }) => projectName.set(value)}
                  onSubmit={handleSubmit}
                  placeholder="e.g. Treasury Console"
                  clearable
                  invalid={field.invalid}
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>

            <Field label="Primary Region" help="Select hosting cluster." class="flex-1">
              {(field) => (
                <Select
                  items={REGION_OPTIONS}
                  value={region()}
                  onChange={({ value }) => region.set(value)}
                  searchable
                  cleanable
                  placeholder="Choose a region"
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>
          </View>

          <View class="flex-row gap-4">
            <Field label="API Secret" class="flex-1">
              {(field) => (
                <Input
                  value={secretKey()}
                  onChange={({ value }) => secretKey.set(value)}
                  password
                  prefixIcon="settings"
                  accessibilityLabel={field.label}
                />
              )}
            </Field>

            <Field label="Seat Quota" class="w-48">
              {(field) => (
                <InputNumber
                  value={seats()}
                  onChange={({ value }) => seats.set(value)}
                  min={1}
                  max={500}
                  step={1}
                  accessibilityLabel={field.label}
                />
              )}
            </Field>
          </View>

          <Field label="Underlined Search & Notes">
            {(field) => (
              <View class="gap-3">
                <Input
                  variant="underlined"
                  prefixIcon="search"
                  placeholder="Filter endpoints…"
                  accessibilityLabel="Filter endpoints"
                />
                <Textarea
                  value={notes()}
                  onChange={({ value }) => notes.set(value)}
                  maxLength={120}
                  showCount
                  placeholder="Add workspace notes"
                  accessibilityLabel={field.label}
                />
              </View>
            )}
          </Field>
        </View>
      </Card>

      <Card
        title="DatePicker"
        subtitle="Single date, date-time, and two-month range picker with Sail shortcuts panel"
      >
        <View class="gap-4">
          <View class="flex-row gap-4">
            <Field label="Settlement Date" help="Supports keyboard arrows and presets." class="flex-1">
              {(field) => (
                <DatePicker
                  value={settlementDate()}
                  onChange={({ value }) => settlementDate.set(value)}
                  presets={DATE_PRESETS}
                  cleanable
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>

            <Field label="Scheduled Cutover" help="Includes 24-hour time editor." class="flex-1">
              {(field) => (
                <DatePicker
                  value={scheduledAt()}
                  onChange={({ value }) => scheduledAt.set(value)}
                  timePrecision="minute"
                  cleanable
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>
          </View>

          <Field label="Audit Window" help="Two-month range picker with quick presets.">
            {(field) => (
              <DatePicker
                range
                value={auditRange()}
                onChange={({ value }) => auditRange.set(value)}
                presets={RANGE_PRESETS}
                cleanable
                accessibilityLabel={field.label}
                accessibilityDescribedBy={field.describedBy}
              />
            )}
          </Field>

          <Divider />

          <View class="flex-row gap-4">
            <Field label="Quick Search" help="Press Enter or click Search to submit." class="flex-1">
              {(field) => (
                <Search
                  value={searchQuery()}
                  onChange={({ value }) => searchQuery.set(value)}
                  onSearch={({ query }) => lastSearch.set(query || "(empty)")}
                  placeholder="Search account or reference…"
                  actionLabel="Search"
                  accessibilityLabel={field.label}
                />
              )}
            </Field>

            <Field label="Cutoff Time" help="Keyboard segment editing (HH:MM:SS)." class="w-48">
              {(field) => (
                <TimePicker
                  value={cutoffTime()}
                  precision="second"
                  onChange={({ value }) => cutoffTime.set(value)}
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>
          </View>

          <If when={lastSearch()}>
            {(q) => <Text class="text-xs text-text-secondary">Last search: {q()}</Text>}
          </If>
        </View>
      </Card>

      <Card
        title="CheckTag"
        subtitle="Selectable filter tags in Sail filled-light, filled, and outlined variants"
      >
        <View class="gap-3">
          <CheckTagGroup
            accessibilityLabel="Filter channels"
            value={selectedTags()}
            onChange={({ value }) => selectedTags.set(value)}
            options={[
              { value: "hk", label: "Hong Kong" },
              { value: "sg", label: "Singapore" },
              { value: "desktop", label: "Desktop" },
              { value: "web", label: "Web" },
              { value: "legacy", label: "Archived", disabled: true },
            ]}
          />
          <CheckTagGroup
            accessibilityLabel="Filled tags"
            variant="filled"
            shape="round"
            value={selectedTags()}
            onChange={({ value }) => selectedTags.set(value)}
            options={[
              { value: "hk", label: "HKD" },
              { value: "sg", label: "USD" },
              { value: "desktop", label: "CNH" },
            ]}
          />
          <Text class="text-xs text-text-secondary">
            Selected filters: {selectedTags().length > 0 ? selectedTags().join(", ") : "none"}
          </Text>
        </View>
      </Card>

      <Card
        title="Selection Controls"
        subtitle="Checkbox, RadioGroup (default & card), and Switch across Sail sizes"
      >
        <View class="gap-5">
          <View class="flex-row flex-wrap items-center gap-6">
            <Checkbox
              label="Enable audit logs"
              checked={agreeTerms()}
              onChange={({ checked }) => agreeTerms.set(checked)}
            />
            <Checkbox
              label="Partial selection"
              indeterminate={partialSelected()}
              checked={false}
              onChange={() => partialSelected.update((v) => !v)}
            />
            <Checkbox label="Disabled checked" checked disabled />
          </View>

          <Divider />

          <RadioGroup axis="horizontal" accessibilityLabel="Deployment tier">
            <Radio
              variant="card"
              label="Standard"
              description="Balanced compute for daily operations"
              checked={deployMode() === "standard"}
              onChange={() => deployMode.set("standard")}
            />
            <Radio
              variant="card"
              label="High Availability"
              description="Multi-zone active failover"
              checked={deployMode() === "ha"}
              onChange={() => deployMode.set("ha")}
            />
            <Radio
              variant="card"
              label="Dedicated"
              description="Isolated hardware cluster"
              disabled
              checked={deployMode() === "dedicated"}
              onChange={() => deployMode.set("dedicated")}
            />
          </RadioGroup>

          <Divider />

          <View class="flex-row flex-wrap items-center gap-6">
            <Switch
              size="sm"
              label="Small"
              checked={autoSync()}
              onChange={({ checked }) => autoSync.set(checked)}
            />
            <Switch
              size="md"
              label="Auto-sync state"
              checked={autoSync()}
              onChange={({ checked }) => autoSync.set(checked)}
            />
            <Switch
              size="lg"
              label="Large"
              checked={autoSync()}
              onChange={({ checked }) => autoSync.set(checked)}
            />
            <Switch label="Disabled" checked disabled />
          </View>
        </View>
      </Card>
    </View>
  );
}

/** Navigation: Tabs, SegmentedControl, Breadcrumb, Menu with cascading Submenu. */
export function NavigationSection() {
  const activeTab = signal("overview");
  const viewMode = signal("grid");
  const crumbDepth = signal(3);
  const lastAction = signal("No menu action chosen yet");
  const showLineNumbers = signal(true);
  const currentPage = signal(2);
  const currentStep = signal(1);
  const stepError = signal(false);

  const crumbs = computed(() => {
    const all = [
      { id: "home", label: "Workspace", icon: "home" as IconName, onPress: () => crumbDepth.set(1) },
      { id: "design", label: "Sail Design", onPress: () => crumbDepth.set(2) },
      { id: "desktop", label: "Desktop Kit", onPress: () => crumbDepth.set(3) },
      { id: "nav", label: "Navigation" },
    ];
    return all.slice(0, crumbDepth() + 1);
  });

  return (
    <View class="gap-6">
      <Card
        title="Tabs & SegmentedControl"
        subtitle="Tabs animate their Sail brand indicator natively; SegmentedControl wraps ToggleGroup"
      >
        <View class="gap-5">
          <View class="gap-3">
            <Tabs accessibilityLabel="Workspace sections">
              <Tab
                label="Overview"
                icon="layout-grid"
                selected={activeTab() === "overview"}
                onPress={() => activeTab.set("overview")}
              />
              <Tab
                label="Components"
                icon="sliders"
                badge="26"
                selected={activeTab() === "components"}
                onPress={() => activeTab.set("components")}
              />
              <Tab
                label="Audit"
                icon="file"
                selected={activeTab() === "audit"}
                onPress={() => activeTab.set("audit")}
              />
              <Tab label="Archived" disabled />
            </Tabs>
            <View class="rounded-(--radius) bg-surface-subtle p-3">
              <Text class="text-sm text-foreground">Active tab: {activeTab()}</Text>
            </View>
          </View>

          <View class="flex-row items-center justify-between gap-4">
            <SegmentedControl
              accessibilityLabel="Layout mode"
              value={viewMode()}
              onChange={viewMode.set}
              options={[
                { value: "grid", label: "Grid", icon: "layout-grid" },
                { value: "table", label: "Table", icon: "table" },
                { value: "split", label: "Split", icon: "panel-right" },
              ]}
            />
            <Text class="text-xs text-text-secondary">Selected view: {viewMode()}</Text>
          </View>
        </View>
      </Card>

      <Card
        title="Breadcrumb & Dropdown Menu"
        subtitle="Ancestors use Button semantics; nested menu items cascade via Submenu"
      >
        <View class="gap-5">
          <View class="gap-2">
            <Breadcrumb items={crumbs()} separator="chevron" />
            <Breadcrumb items={crumbs()} separator="slash" />
            <If when={crumbDepth() < 3}>
              <Button
                size="sm"
                variant="ghost"
                label="Restore full trail"
                onPress={() => crumbDepth.set(3)}
              />
            </If>
          </View>

          <Divider />

          <View class="flex-row items-center gap-4">
            <Menu
              trigger={
                <Button
                  variant="outline"
                  label="Actions Menu"
                  trailingIcon="chevron-down"
                />
              }
            >
              <MenuGroupLabel label="Document" />
              <MenuItem
                label="Duplicate"
                icon="copy"
                shortcut={keymap.label("mod+d")}
                onSelect={() => lastAction.set("Duplicated document")}
              />
              <MenuItem
                label="Show line numbers"
                checked={showLineNumbers()}
                onSelect={() => {
                  showLineNumbers.update((v) => !v);
                  lastAction.set("Toggled line numbers");
                }}
              />
              <Submenu label="Export As" icon="file">
                <MenuItem
                  label="Export JSON"
                  onSelect={() => lastAction.set("Exported JSON")}
                />
                <MenuItem
                  label="Export CSV"
                  onSelect={() => lastAction.set("Exported CSV")}
                />
              </Submenu>
              <MenuSeparator />
              <MenuItem
                label="Delete…"
                icon="trash"
                destructive
                onSelect={() => lastAction.set("Requested delete")}
              />
            </Menu>

            <Text class="text-sm text-text-secondary">{lastAction()}</Text>
          </View>
        </View>
      </Card>

      <Card
        title="Pagination"
        subtitle="Sail page buttons, total summary, quick jumper, and compact pager"
      >
        <View class="gap-4">
          <Pagination
            page={currentPage()}
            totalPages={12}
            total={118}
            showQuickJumper
            onChange={({ page }) => currentPage.set(page)}
          />
          <Divider />
          <View class="flex-row flex-wrap items-center justify-between gap-4">
            <Pagination
              size="sm"
              compact
              page={currentPage()}
              totalPages={12}
              onChange={({ page }) => currentPage.set(page)}
            />
            <Text class="text-xs text-text-secondary tabular-nums">
              Current page: {currentPage()}
            </Text>
          </View>
        </View>
      </Card>

      <Card
        title="Steps"
        subtitle="Horizontal & vertical step workflows with numbered or dot indicators"
        extra={
          <ButtonGroup>
            <Button
              size="sm"
              variant="outline"
              label={stepError() ? "Clear Error" : "Simulate Error"}
              onPress={() => stepError.update((v) => !v)}
            />
            <Button
              size="sm"
              variant="primary"
              label="Next Step"
              onPress={() => currentStep.update((s) => (s + 1) % 4)}
            />
          </ButtonGroup>
        }
      >
        <View class="gap-6">
          <Steps
            current={currentStep()}
            status={stepError() ? "error" : undefined}
            onChange={(idx) => currentStep.set(idx)}
            items={[
              { id: "draft", title: "Draft Order", description: "Prepare counterparty details" },
              { id: "review", title: "Compliance Review", description: "Automated risk screening" },
              { id: "approve", title: "Approval", description: "Dual-control sign-off" },
              { id: "settle", title: "Settlement", description: "Broadcast to clearing rail" },
            ]}
          />
          <Divider />
          <Steps
            direction="vertical"
            variant="dot"
            current={currentStep()}
            status={stepError() ? "error" : undefined}
            items={[
              { id: "v1", title: "Package built", description: "Verified bundle and bytecode checksums" },
              { id: "v2", title: "Release signing", description: "Waiting for hardware security token" },
              { id: "v3", title: "Distribution", description: "Publish to internal desktop catalog" },
            ]}
          />
        </View>
      </Card>
    </View>
  );
}

interface OrderRow {
  id: string;
  account: string;
  currency: string;
  amount: number;
  amountText: string;
  status: string;
}

const INITIAL_ORDERS: OrderRow[] = [
  { id: "TX-1042", account: "HK Treasury Main", currency: "HKD", amount: 485000, amountText: "485,000.00", status: "Settled" },
  { id: "TX-1043", account: "SG Liquidity Pool", currency: "USD", amount: 120400, amountText: "120,400.00", status: "Pending" },
  { id: "TX-1044", account: "SZ Cross-Border", currency: "CNH", amount: 910250, amountText: "910,250.00", status: "Settled" },
  { id: "TX-1045", account: "LDN Custody Ops", currency: "GBP", amount: 64300, amountText: "64,300.00", status: "Review" },
  { id: "TX-1046", account: "HK Retail Clearing", currency: "HKD", amount: 230800, amountText: "230,800.00", status: "Settled" },
];

const TABLE_COLUMNS: DataTableColumn[] = [
  { key: "id", title: "Reference", width: 120, sortable: true },
  { key: "account", title: "Account", width: 220, grow: 1, sortable: true },
  { key: "currency", title: "CCY", width: 80, align: "center" },
  { key: "amountText", title: "Amount", width: 150, align: "end", sortable: true },
  { key: "status", title: "Status", width: 110, align: "center" },
];

/** Data Display: Tag, Badge, Avatar, Empty, DataTable. */
export function DataDisplaySection() {
  const removableTags = signal(["Treasury", "Desktop", "Sail v1"]);
  const sort = signal<DataTableSort | null>(null);
  const density = signal<DataTableDensity>("default");
  const stripe = signal(false);
  const openPanels = signal<string[]>(["tokens"]);
  const accordionPanel = signal<string[]>(["faq-1"]);

  const sortedRows = computed(() => {
    const s = sort();
    const list = [...INITIAL_ORDERS];
    if (!s) return list;
    const dir = s.direction === "descending" ? -1 : 1;
    return list.sort((a, b) => {
      if (s.key === "amountText") return (a.amount - b.amount) * dir;
      const av = String(a[s.key as keyof OrderRow] ?? "");
      const bv = String(b[s.key as keyof OrderRow] ?? "");
      return av.localeCompare(bv) * dir;
    });
  });

  return (
    <View class="gap-6">
      <Card
        title="Tags, Badges & Avatars"
        subtitle="Keep ordinary metadata neutral; spend semantic tones on genuine status"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-2">
            <Tag label="Neutral" tone="neutral" />
            <Tag label="Brand" tone="brand" />
            <Tag label="Settled" tone="success" icon="check-circle" />
            <Tag label="Pending" tone="warning" icon="alert-triangle" />
            <Tag label="Rejected" tone="danger" icon="alert-circle" />
            <Tag label="Review" tone="info" variant="outline" />
            <Tag label="Solid Primary" tone="brand" variant="solid" shape="round" />
          </View>

          <View class="flex-row flex-wrap items-center gap-2">
            <Each of={removableTags()} key={(t) => t}>
              {(tag) => (
                <Tag
                  label={tag()}
                  closable
                  onClose={() =>
                    removableTags.update((list) => list.filter((item) => item !== tag()))
                  }
                />
              )}
            </Each>
            <If when={removableTags().length < 3}>
              <Button
                size="sm"
                variant="ghost"
                label="Restore tags"
                onPress={() => removableTags.set(["Treasury", "Desktop", "Sail v1"])}
              />
            </If>
          </View>

          <Divider />

          <View class="flex-row flex-wrap items-center gap-6">
            <Badge count={8}>
              <IconButton icon="bell" variant="outline" accessibilityLabel="Notifications" />
            </Badge>
            <Badge count={128} max={99}>
              <IconButton icon="inbox" variant="outline" accessibilityLabel="Inbox messages" />
            </Badge>
            <Badge dot tone="success">
              <Avatar name="Liu Yue" size="md" />
            </Badge>
            <AvatarGroup limit={3} total={4}>
              <Avatar name="Alice Chan" />
              <Avatar name="Bob Wong" />
              <Avatar name="Carol Lin" />
              <Avatar name="David Ho" />
            </AvatarGroup>
          </View>
        </View>
      </Card>

      <Card
        title="DataTable"
        subtitle="Virtualized native table with Sail header tokens, column sorting, and density tiers"
        extra={
          <View class="flex-row items-center gap-3">
            <Switch
              size="sm"
              label="Striped"
              checked={stripe()}
              onChange={({ checked }) => stripe.set(checked)}
            />
            <SegmentedControl
              size="sm"
              accessibilityLabel="Table density"
              value={density()}
              onChange={(v) => density.set(v as DataTableDensity)}
              options={[
                { value: "compact", label: "Compact" },
                { value: "default", label: "Default" },
                { value: "comfortable", label: "Comfortable" },
              ]}
            />
          </View>
        }
      >
        <DataTable
          columns={TABLE_COLUMNS}
          data={sortedRows()}
          sort={sort()}
          density={density()}
          stripe={stripe()}
          accessibilityLabel="Settlement orders"
          onSortChange={({ sort: next }) => sort.set(next)}
          class="h-60 w-full"
        />
      </Card>

      <Card
        title="Collapse & Accordion"
        subtitle="Native spring height reveal with rotating chevron and multi / single modes"
      >
        <View class="gap-4">
          <Collapse value={openPanels()} onChange={({ value }) => openPanels.set(value)}>
            <CollapseItem
              value="tokens"
              title="Design Token Mapping"
              subtitle="Synchronized with Sail Design for Web"
              extra={<Tag label="Active" tone="success" size="sm" />}
            >
              <Text class="text-sm leading-5 text-text-secondary">
                All surface, border, typography, and semantic status colors resolve natively from
                theme.json in both light and dark appearances.
              </Text>
            </CollapseItem>
            <CollapseItem
              value="keyboard"
              title="Keyboard & Focus Contract"
              subtitle="Full Tab, Arrow, Space/Enter, and Escape support"
            >
              <Text class="text-sm leading-5 text-text-secondary">
                Every interactive control wraps its nsh/base primitive to preserve native keyboard
                focus rings, accessible roles, and overlay focus restoration.
              </Text>
            </CollapseItem>
            <CollapseItem
              value="locked"
              title="Enterprise Audit Policy"
              subtitle="Managed by organization administrator"
              disabled
            >
              <Text class="text-sm leading-5 text-text-secondary">Disabled panel content.</Text>
            </CollapseItem>
          </Collapse>

          <Divider label="Single-Expand Accordion" align="start" />

          <Collapse
            multiple={false}
            value={accordionPanel()}
            onChange={({ value }) => accordionPanel.set(value)}
          >
            <CollapseItem value="faq-1" title="How do desktop apps consume this kit?">
              <Text class="text-sm leading-5 text-text-secondary">
                Import semantic components from src/ui and reference theme.json in nsh.json.
              </Text>
            </CollapseItem>
            <CollapseItem value="faq-2" title="Does it support Web and macOS from one codebase?">
              <Text class="text-sm leading-5 text-text-secondary">
                Yes — the same TSX source runs natively on macOS AppKit, Windows, Linux, and WebAssembly.
              </Text>
            </CollapseItem>
          </Collapse>
        </View>
      </Card>

      <Card
        title="Statistic & Descriptions"
        subtitle="Tabular KPI figures and structured key-value inspector panels"
      >
        <View class="gap-5">
          <View class="flex-row flex-wrap gap-6">
            <Statistic
              title="Settled Volume (24h)"
              prefix="HKD"
              value="1,810,750.00"
              trend="up"
              delta="+6.4%"
              caption="vs yesterday"
              class="min-w-48 flex-1"
            />
            <Statistic
              title="Average Latency"
              value="14.2"
              suffix="ms"
              trend="down"
              delta="-1.8ms"
              caption="p95 native commit"
              class="min-w-40 flex-1"
            />
            <Statistic
              title="Active Nodes"
              value="24"
              suffix="/ 24"
              caption="All healthy"
              class="min-w-36 flex-1"
            />
          </View>

          <Descriptions
            bordered
            columns={2}
            items={[
              { key: "env", label: "Environment", content: <Tag label="Production" tone="success" size="sm" /> },
              { key: "cluster", label: "Cluster", value: "HK-Core-01", mono: true },
              { key: "owner", label: "Owner", value: "Treasury Platform Team" },
              { key: "build", label: "Runtime", value: "NSH 0.11.0 · Sail 1.0", mono: true },
            ]}
          />
        </View>
      </Card>

      <Card title="Empty State">
        <Empty
          icon="search"
          title="No matching settlements"
          description="Try clearing the currency filter or expanding the date range."
          actions={<Button variant="outline" size="sm" label="Clear Filters" />}
        />
      </Card>
    </View>
  );
}

/** Feedback & Overlays: Alert, Dialog, AlertDialog, Drawer, Popover, Tooltip, Toast. */
export function FeedbackSection() {
  const showAlert = signal(true);
  const dialogOpen = signal(false);
  const drawerOpen = signal(false);
  const renameDraft = signal("Sail Desktop Shell");
  const savedTitle = signal("Sail Desktop Shell");
  const alertResult = signal("No confirmation run yet");
  const popconfirmResult = signal("No inline confirmation yet");
  const progressValue = signal(68);
  const regionLoading = signal(false);

  const handleRename = () => {
    const trimmed = renameDraft().trim();
    if (!trimmed) return;
    savedTitle.set(trimmed);
    dialogOpen.set(false);
    toast.success("Renamed workspace", `Updated title to “${trimmed}”.`);
  };

  const handleDeleteConfirm = async () => {
    const confirmed = await confirmAction({
      title: `Delete “${savedTitle()}”?`,
      description: "This removes local workspace preferences and cannot be undone.",
      confirmLabel: "Delete",
      destructive: true,
    });
    alertResult.set(confirmed ? "Confirmed deletion" : "Cancelled deletion");
    if (confirmed) {
      toast.danger("Workspace deleted");
    }
  };

  return (
    <View class="gap-6">
      <Card
        title="Inline Alerts"
        subtitle="Semantic icon + copy + soft tinted surface for actionable status"
      >
        <View class="gap-3">
          <If when={showAlert()}>
            <Alert
              tone="info"
              title="New desktop runtime available"
              description="Update when convenient to pick up native Liquid Glass and DataTable fixes."
              closable
              onClose={() => showAlert.set(false)}
            />
          </If>
          <Alert tone="success" title="All settlement batches reconciled" />
          <Alert
            tone="warning"
            title="Certificate expires in 7 days"
            description="Rotate the signing certificate before Friday's release cut."
          />
          <Alert
            tone="danger"
            title="Connection to HK gateway interrupted"
            description="Retrying automatically; verify proxy settings if this persists."
          />
        </View>
      </Card>

      <Card
        title="Overlays & Notifications"
        subtitle="Dialog, native AlertDialog, Drawer, Popover, Tooltip, and ToastStack"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              label="Open Dialog"
              onPress={() => {
                renameDraft.set(savedTitle());
                dialogOpen.set(true);
              }}
            />
            <Button
              variant="danger"
              label="Confirm Delete…"
              onPress={handleDeleteConfirm}
            />
            <Button
              variant="outline"
              icon="panel-right"
              label="Open Drawer"
              onPress={() => drawerOpen.set(true)}
            />
            <Popover
              title="Quick Summary"
              trigger={<Button variant="outline" label="Open Popover" />}
            >
              <Text class="text-xs leading-5 text-text-secondary">
                Anchored to its trigger using the unified Sail popover surface and Escape dismissal.
              </Text>
              <Button
                size="sm"
                variant="secondary"
                label="Ping Toast"
                onPress={() => toast.info("Popover action triggered")}
              />
            </Popover>
            <Popconfirm
              title="Remove cached bundle?"
              description="The next launch will rebuild bytecode locally."
              tone="danger"
              confirmLabel="Remove"
              onConfirm={() => {
                popconfirmResult.set("Removed cached bundle");
                toast.warning("Cache cleared");
              }}
              trigger={<Button variant="outline" label="Popconfirm" />}
            />
            <Button
              variant="ghost"
              label="Hover for Tooltip"
              tooltip={<Tooltip content="Native NSH Tooltip with shortcut" shortcut="⌘I" />}
            />
          </View>

          <View class="flex-row flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              label="Info Toast"
              onPress={() => toast.info("Sync started", "Fetching latest Sail tokens…")}
            />
            <Button
              size="sm"
              variant="outline"
              label="Success Toast"
              onPress={() => toast.success("Changes published")}
            />
            <Button
              size="sm"
              variant="outline"
              label="Warning Toast"
              onPress={() => toast.warning("Rate limit approaching")}
            />
            <Button
              size="sm"
              variant="outline"
              label="Danger Toast"
              onPress={() =>
                toast.show({
                  tone: "danger",
                  title: "Upload failed",
                  description: "Check network permissions.",
                  actionLabel: "Retry",
                  onAction: () => toast.info("Retrying upload…"),
                })
              }
            />
          </View>

          <View class="flex-row items-center gap-4 rounded-(--radius) bg-surface-subtle px-3 py-2">
            <Text class="text-xs text-text-secondary">Workspace: {savedTitle()}</Text>
            <Divider orientation="vertical" class="h-3.5" />
            <Text class="text-xs text-text-secondary">AlertDialog: {alertResult()}</Text>
            <Divider orientation="vertical" class="h-3.5" />
            <Text class="text-xs text-text-secondary">Popconfirm: {popconfirmResult()}</Text>
          </View>
        </View>
      </Card>

      <Card
        title="Progress, Loading & Skeleton"
        subtitle="Determinate/indeterminate progress bars, region loading overlay, and content skeletons"
        extra={
          <ButtonGroup>
            <Button
              size="sm"
              variant="outline"
              label="+15%"
              onPress={() => progressValue.update((v) => (v >= 100 ? 20 : Math.min(100, v + 15)))}
            />
            <Button
              size="sm"
              variant="outline"
              label={regionLoading() ? "Stop Loading" : "Toggle Loading"}
              onPress={() => regionLoading.update((v) => !v)}
            />
          </ButtonGroup>
        }
      >
        <View class="gap-5">
          <View class="gap-3">
            <Progress label="Bundle Verification" value={progressValue()} />
            <Progress label="Settlement Sync" value={100} tone="success" />
            <Progress label="Quota Usage" value={84} tone="warning" size="sm" />
            <Progress label="Reconnecting Gateway…" indeterminate size="sm" />
          </View>

          <Divider />

          <View class="flex-row gap-4">
            <Loading loading={regionLoading()} tip="Syncing ledger…" class="flex-1">
              <View class="gap-2 rounded-(--radius) border border-border-subtle bg-surface-subtle p-4">
                <Text class="text-sm font-medium text-foreground">Live Ledger Snapshot</Text>
                <Text class="text-xs leading-5 text-text-secondary">
                  Toggle loading above to preview the translucent Sail overlay without layout shift.
                </Text>
                <Spinner size="sm" label="Background heartbeat" />
              </View>
            </Loading>

            <View class="flex-1 gap-3 rounded-(--radius) border border-border-subtle bg-card p-4">
              <View class="flex-row items-center gap-3">
                <Skeleton shape="circle" class="size-9" />
                <View class="flex-1 gap-1.5">
                  <Skeleton class="h-3.5 w-32" />
                  <Skeleton class="h-3 w-20" />
                </View>
              </View>
              <SkeletonText lines={2} />
            </View>
          </View>
        </View>
      </Card>

      <Card title="Result" subtitle="Decisive full-section outcome banner">
        <Result
          status="success"
          title="Settlement Batch Submitted"
          subtitle="Reference TX-2026-1223 has been queued for clearing and audit logging."
          actions={
            <>
              <Button variant="outline" label="View Audit Log" />
              <Button variant="primary" label="New Settlement" />
            </>
          }
        />
      </Card>

      <Dialog
        open={dialogOpen()}
        onOpenChange={dialogOpen.set}
        title="Rename Workspace"
        description="Updates the title shown in the window header and application menu."
        footer={
          <>
            <Button variant="outline" label="Cancel" onPress={() => dialogOpen.set(false)} />
            <Button variant="primary" label="Rename" onPress={handleRename} />
          </>
        }
      >
        <Field label="Workspace Name" required>
          {(field) => (
            <Input
              value={renameDraft()}
              onChange={({ value }) => renameDraft.set(value)}
              onSubmit={handleRename}
              accessibilityLabel={field.label}
              returnKeyType="done"
            />
          )}
        </Field>
      </Dialog>

      <Drawer
        open={drawerOpen()}
        onOpenChange={drawerOpen.set}
        title="Inspector Drawer"
        subtitle="Supplementary settings panel anchored to the trailing window edge"
        footer={
          <>
            <Button variant="outline" label="Close" onPress={() => drawerOpen.set(false)} />
            <Button
              variant="primary"
              label="Apply"
              onPress={() => {
                drawerOpen.set(false);
                toast.success("Inspector settings applied");
              }}
            />
          </>
        }
      >
        <Alert
          tone="info"
          title="Keyboard friendly"
          description="Press Escape or click outside to dismiss the drawer and restore focus."
        />
        <Field label="Window Title">
          {(field) => (
            <Input
              value={savedTitle()}
              onChange={({ value }) => savedTitle.set(value)}
              accessibilityLabel={field.label}
            />
          )}
        </Field>
      </Drawer>
    </View>
  );
}

const WORKSPACE_TREE: TreeItem[] = [
  {
    id: "sail-nsh",
    label: "sail-nsh",
    children: [
      { id: "theme.json", label: "theme.json" },
      { id: "nsh.json", label: "nsh.json" },
      {
        id: "src-ui",
        label: "src/ui",
        children: [
          { id: "Button.tsx", label: "Button.tsx" },
          { id: "DatePicker.tsx", label: "DatePicker.tsx" },
          { id: "DataTable.tsx", label: "DataTable.tsx" },
          { id: "CommandPalette.tsx", label: "CommandPalette.tsx" },
        ],
      },
      {
        id: "docs",
        label: "docs",
        children: [{ id: "DESIGN.md", label: "DESIGN.md" }],
      },
    ],
  },
];

/** Desktop Kit: CommandPalette, ContextMenu, Tree, SplitPane, Toolbar, Slider, ShortcutInput. */
export function DesktopKitSection() {
  const expandedNodes = signal<string[]>(["sail-nsh", "src-ui"]);
  const selectedNode = signal<string>("Button.tsx");
  const contextLog = signal("Right-click inside the inspector pane to open ContextMenu");
  const zoomLevel = signal<SliderValue>(100);
  const priceBand = signal<SliderValue>([20, 75]);
  const quickActionKey = signal("mod+shift+p");

  return (
    <View class="gap-6">
      <Card
        title="Toolbar & Command Palette (⌘K)"
        subtitle="Roving-focus desktop action bar and global fuzzy command launcher"
      >
        <View class="gap-4">
          <Toolbar accessibilityLabel="Workspace actions">
            <ToolbarGroup accessibilityLabel="Primary actions">
              <Button
                size="sm"
                variant="primary"
                icon="search"
                label={`Command Palette (${keymap.label("mod+k")})`}
                onPress={() => setCommandPaletteOpen(true)}
              />
              <Button
                size="sm"
                variant="ghost"
                icon="plus"
                label="New File"
                onPress={() => toast.info("Created new file")}
              />
            </ToolbarGroup>
            <ToolbarSeparator />
            <ToolbarGroup accessibilityLabel="Utilities">
              <IconButton
                size="sm"
                icon="copy"
                variant="ghost"
                accessibilityLabel="Copy path"
                tooltip={<Tooltip content="Copy path" shortcut={keymap.label("mod+shift+c")} />}
                onPress={() => toast.success("Copied path", selectedNode())}
              />
              <IconButton
                size="sm"
                icon="settings"
                variant="ghost"
                accessibilityLabel="Workspace settings"
                tooltip={<Tooltip content="Workspace settings" shortcut={keymap.label("mod+,")} />}
                onPress={() => toast.info("Opened workspace settings")}
              />
            </ToolbarGroup>
          </Toolbar>
        </View>
      </Card>

      <Card
        title="SplitPane, Tree & ContextMenu"
        subtitle="Drag the vertical hairline handle to resize; right-click the detail pane for contextual commands"
      >
        <SplitPane axis="horizontal" class="h-64">
          <SplitPanel size={240} minSize={180} maxSize={380} class="p-2">
            <Tree
              items={WORKSPACE_TREE}
              expanded={expandedNodes()}
              selected={selectedNode()}
              onExpandedChange={({ expanded }) => expandedNodes.set(expanded)}
              onSelectedChange={({ selected }) => selectedNode.set(selected)}
              accessibilityLabel="Project explorer"
              class="flex-1 border-0"
            />
          </SplitPanel>

          <SplitPanel minSize={240} class="p-4">
            <ContextMenu
              trigger={
                <View class="flex-1 justify-between rounded-(--radius) border border-dashed border-border-strong bg-surface-subtle/60 p-4">
                  <View class="gap-1.5">
                    <View class="flex-row items-center gap-2">
                      <Icon name="file" size="md" tone="primary" />
                      <Text class="text-base leading-6 font-semibold text-foreground">
                        {selectedNode()}
                      </Text>
                    </View>
                    <Text class="text-xs leading-5 text-text-secondary">
                      Selected node in virtualized Sail Tree. Right-click anywhere in this pane (or
                      use the button below) to run contextual file commands.
                    </Text>
                  </View>

                  <View class="gap-2">
                    <Text class="font-mono text-xs text-text-tertiary">{contextLog()}</Text>
                  </View>
                </View>
              }
            >
              <MenuGroupLabel label={selectedNode()} />
              <MenuItem
                label="Rename File"
                icon="edit"
                onSelect={() => contextLog.set(`Renamed ${selectedNode()}`)}
              />
              <MenuItem
                label="Copy Relative Path"
                icon="copy"
                shortcut={keymap.label("mod+shift+c")}
                onSelect={() => contextLog.set(`Copied path: src/ui/${selectedNode()}`)}
              />
              <MenuSeparator />
              <MenuItem
                label="Delete File…"
                icon="trash"
                destructive
                onSelect={() => contextLog.set(`Requested delete for ${selectedNode()}`)}
              />
            </ContextMenu>
          </SplitPanel>
        </SplitPane>
      </Card>

      <Card
        title="Slider & ShortcutInput"
        subtitle="1:1 UI-thread pointer sliders and desktop hotkey recorder"
      >
        <View class="gap-5">
          <View class="flex-row gap-6">
            <Slider
              label="Interface Zoom"
              unit="%"
              min={50}
              max={200}
              step={5}
              value={zoomLevel()}
              onChange={({ value }) => zoomLevel.set(value)}
              class="flex-1"
            />
            <Slider
              label="Allocation Band"
              unit="%"
              min={0}
              max={100}
              step={5}
              value={priceBand()}
              onChange={({ value }) => priceBand.set(value)}
              class="flex-1"
            />
          </View>

          <Divider />

          <View class="flex-row items-center justify-between gap-4">
            <View class="gap-0.5">
              <Text class="text-sm font-medium text-foreground">Quick Action Hotkey</Text>
              <Text class="text-xs text-text-tertiary">
                Click the box and press a key combination to rebind.
              </Text>
            </View>
            <ShortcutInput
              value={quickActionKey()}
              onChange={({ value }) => quickActionKey.set(value)}
              accessibilityLabel="Quick action hotkey"
            />
          </View>
        </View>
      </Card>
    </View>
  );
}
