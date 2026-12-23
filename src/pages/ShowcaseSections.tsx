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
  confirmAction,
  DataTable,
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
  Menu,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  Popover,
  Radio,
  RadioGroup,
  SegmentedControl,
  Select,
  Submenu,
  Switch,
  Tab,
  Tabs,
  Tag,
  Textarea,
  toast,
  Tooltip,
  type DataTableColumn,
  type DataTableDensity,
  type DataTableSort,
  type IconName,
} from "../ui";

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

/** Form & Input: Field, Input, Textarea, InputNumber, Checkbox, Radio, Switch, Select. */
export function FormSection() {
  const projectName = signal("");
  const secretKey = signal("sail_live_9938");
  const notes = signal("Desktop workspace settings");
  const seats = signal<number | null>(12);
  const region = signal<string | null>("hk");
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
          </View>
        </View>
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
