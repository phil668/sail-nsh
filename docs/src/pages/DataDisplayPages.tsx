import { computed, signal, Text, View } from "nsh";
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Collapse,
  CollapseItem,
  DataTable,
  Descriptions,
  Divider,
  Empty,
  IconButton,
  isMobileUI,
  SegmentedControl,
  Statistic,
  Switch,
  Tag,
  toast,
  type DataTableColumn,
  type DataTableDensity,
  type DataTableSort,
} from "sail-nsh";

/** Card: flat Sail surface container across padding tiers and slots. */
export function CardPage() {
  return (
    <View class="gap-6">
      <Card
        title="Header, Extra & Footer Slots"
        subtitle="Uses bg-card and border-border-subtle without drop shadows"
        extra={<Tag label="Active" tone="success" size="sm" />}
        footer={
          <ButtonGroup>
            <Button size="sm" variant="outline" label="Cancel" />
            <Button
              size="sm"
              variant="primary"
              label="Save"
              onPress={() => toast.success("Card action saved")}
            />
          </ButtonGroup>
        }
      >
        <Text class="text-sm leading-5 text-text-secondary">
          Cards group related controls and metadata on a quiet surface. Elevation shadows stay
          reserved for floating overlays such as popovers, menus, and dialogs.
        </Text>
      </Card>

      <View class={isMobileUI() ? "gap-4" : "flex-row gap-4"}>
        <Card title="Compact Padding (sm)" padding="sm" class={isMobileUI() ? "w-full" : "flex-1"}>
          <Text class="text-xs leading-4 text-text-secondary">
            Dense 12pt body inset suited for inspector sidebars and metric tiles.
          </Text>
        </Card>
        <Card title="Spacious Padding (lg)" padding="lg" class={isMobileUI() ? "w-full" : "flex-1"}>
          <Text class="text-sm leading-5 text-text-secondary">
            Generous 24pt body inset for editorial or focused summary panels.
          </Text>
        </Card>
      </View>
    </View>
  );
}

/** Tag: neutral metadata and semantic status tags. */
export function TagPage() {
  const removableTags = signal(["Treasury", "Desktop", "Sail v1"]);

  return (
    <View class="gap-6">
      <Card
        title="Semantic Tones & Variants"
        subtitle="Keep ordinary metadata neutral; spend semantic tones on genuine status"
      >
        <View class="flex-row flex-wrap items-center gap-2">
          <Tag label="Neutral" tone="neutral" />
          <Tag label="Brand" tone="brand" />
          <Tag label="Settled" tone="success" icon="check-circle" />
          <Tag label="Pending" tone="warning" icon="warning" />
          <Tag label="Rejected" tone="danger" icon="error" />
          <Tag label="Review" tone="info" variant="outline" />
          <Tag label="Solid Primary" tone="brand" variant="solid" shape="round" />
        </View>
      </Card>

      <Card title="Closable Tags" subtitle="Dismissible tags with accessible close buttons">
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
      </Card>
    </View>
  );
}

/** Badge: unread counters and status dots. */
export function BadgePage() {
  const unread = signal(8);

  return (
    <View class="gap-6">
      <Card
        title="Anchored Counters & Status Dots"
        subtitle="Supports max overflow cap and semantic status tones"
        extra={
          <Button
            size="sm"
            variant="outline"
            label="+1 Unread"
            onPress={() => unread.update((n) => n + 1)}
          />
        }
      >
        <View class="gap-5">
          <View class="flex-row flex-wrap items-center gap-6">
            <Badge count={unread()}>
              <IconButton icon="notification" variant="outline" accessibilityLabel="Notifications" />
            </Badge>
            <Badge count={128} max={99}>
              <IconButton icon="inbox" variant="outline" accessibilityLabel="Inbox messages" />
            </Badge>
            <Badge dot tone="success">
              <Avatar name="Liu Yue" size="md" />
            </Badge>
          </View>

          <Divider />

          <View class="flex-row flex-wrap items-center gap-3">
            <Badge count={4} tone="danger" />
            <Badge count={12} tone="brand" />
            <Badge count={3} tone="success" />
            <Badge count={7} tone="warning" />
            <Badge text="NEW" tone="neutral" size="lg" />
          </View>
        </View>
      </Card>
    </View>
  );
}

/** Avatar: initials avatars and stacked AvatarGroup. */
export function AvatarPage() {
  return (
    <View class="gap-6">
      <Card title="Sizes & Shapes" subtitle="Initials fallback with circle and square geometry">
        <View class="flex-row flex-wrap items-center gap-4">
          <Avatar name="Liu Yue" size="sm" />
          <Avatar name="Alice Chan" size="md" />
          <Avatar name="Bob Wong" size="lg" />
          <Avatar name="Carol Lin" size="xl" />
          <Avatar name="Sail UI" size="lg" shape="square" />
        </View>
      </Card>

      <Card title="AvatarGroup" subtitle="Overlapping member stack with automatic overflow count">
        <AvatarGroup limit={3} total={5} accessibilityLabel="Workspace members">
          <Avatar name="Alice Chan" />
          <Avatar name="Bob Wong" />
          <Avatar name="Carol Lin" />
          <Avatar name="David Ho" />
          <Avatar name="Eva Lam" />
        </AvatarGroup>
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

/** DataTable: virtualized sortable table with density tiers and striping. */
export function DataTablePage() {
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
          class="h-64 w-full"
        />
      </Card>
    </View>
  );
}

/** Collapse: multi-panel disclosure and single-expand accordion. */
export function CollapsePage() {
  const openPanels = signal<string[]>(["tokens"]);
  const accordionPanel = signal<string[]>(["faq-1"]);

  return (
    <View class="gap-6">
      <Card
        title="Multi-Panel Collapse"
        subtitle="Native spring height reveal with rotating chevron and optional extra badges"
      >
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
      </Card>

      <Card title="Single-Expand Accordion" subtitle="At most one panel open at a time">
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
              Yes — the same TSX source runs natively on macOS AppKit, Windows, Linux, and
              WebAssembly.
            </Text>
          </CollapseItem>
        </Collapse>
      </Card>
    </View>
  );
}

/** Statistic: tabular KPI figures and trend deltas. */
export function StatisticPage() {
  return (
    <View class="gap-6">
      <Card
        title="KPI Statistics"
        subtitle="Tabular numerals with prefix, suffix, and directional trend deltas"
      >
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
      </Card>
    </View>
  );
}

/** Descriptions: structured key-value detail grid. */
export function DescriptionsPage() {
  const items = [
    { key: "env", label: "Environment", content: <Tag label="Production" tone="success" size="sm" /> },
    { key: "cluster", label: "Cluster", value: "HK-Core-01", mono: true },
    { key: "owner", label: "Owner", value: "Treasury Platform Team" },
    { key: "build", label: "Runtime", value: "NSH 0.11.0 · Sail 1.0", mono: true },
  ];

  return (
    <View class="gap-6">
      <Card title="Bordered Descriptions" subtitle="Table-like key-value inspector panel">
        <Descriptions bordered columns={2} items={items} />
      </Card>

      <Card title="Plain Descriptions" subtitle="Lightweight unbordered summary layout">
        <Descriptions columns={2} items={items} />
      </Card>
    </View>
  );
}

/** Empty: actionable empty state placeholder. */
export function EmptyPage() {
  return (
    <View class="gap-6">
      <Card title="Empty State" subtitle="Clear explanation and immediate recovery action">
        <Empty
          icon="search"
          title="No matching settlements"
          description="Try clearing the currency filter or expanding the date range."
          actions={
            <Button
              variant="outline"
              size="sm"
              label="Clear Filters"
              onPress={() => toast.info("Filters cleared")}
            />
          }
        />
      </Card>
    </View>
  );
}
