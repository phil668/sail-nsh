import { signal, Text, View } from "nsh";
import {
  ActionSheet,
  Badge,
  Button,
  ButtonGroup,
  Card,
  Cell,
  CellGroup,
  Grid,
  IconButton,
  NavBar,
  NoticeBar,
  Overlay,
  Picker,
  Popup,
  Spinner,
  Stepper,
  Switch,
  TabBar,
  Tag,
  toast,
  VirtualList,
  type ActionSheetAction,
  type GridItem,
  type MobileTabItem,
  type PickerColumn,
} from "sail-nsh";

/** NavBar: Sail Mobile top navigation bar with back action, subtitle, and trailing slots. */
export function NavBarPage() {
  const depth = signal(1);

  return (
    <View class="gap-6">
      <Card
        title="Standard & Back Navigation"
        subtitle="44pt minimum touch targets for leading/trailing actions; pairs with NavStack on iOS & Android"
      >
        <View class="gap-4">
          <View class="overflow-hidden rounded-(--radius-lg) border border-border-subtle bg-surface-subtle/50">
            <NavBar
              title="Portfolio"
              right={
                <IconButton
                  icon="search"
                  size="sm"
                  variant="ghost"
                  accessibilityLabel="Search portfolio"
                  onPress={() => toast.info("Search tapped")}
                />
              }
            />
          </View>

          <View class="overflow-hidden rounded-(--radius-lg) border border-border-subtle bg-surface-subtle/50">
            <NavBar
              title={`Order Detail #${depth()}`}
              subtitle="HKEX · Settled"
              showBack
              backLabel="Back"
              onBack={() => depth.update((d) => Math.max(1, d - 1))}
              right={
                <Button
                  size="sm"
                  variant="ghost"
                  label="Next"
                  onPress={() => depth.update((d) => d + 1)}
                />
              }
            />
          </View>

          <Text class="text-xs leading-4 text-text-secondary tabular-nums">
            Current stack level: {depth()}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** TabBar: Sail Mobile bottom destination bar with native iOS/Android delegation. */
export function TabBarPage() {
  const activeKey = signal("home");

  const tabs: MobileTabItem[] = [
    { key: "home", title: "Home", icon: "home", selectedIcon: "home-solid" },
    { key: "markets", title: "Markets", icon: "squares-four" },
    { key: "alerts", title: "Alerts", icon: "notification", badge: "5" },
    { key: "account", title: "Account", icon: "user", badge: "" },
  ];

  return (
    <View class="gap-6">
      <Card
        title="Bottom TabBar"
        subtitle="Renders native UITabBar / Material 3 NavigationBar on iOS & Android, and accessible Tabs on web/desktop previews"
      >
        <View class="gap-4">
          <View class="overflow-hidden rounded-(--radius-lg) border border-border-subtle bg-surface-subtle/40">
            <View class="items-center justify-center py-8">
              <Text class="text-sm leading-5 font-medium text-foreground">
                Active mobile tab: {activeKey()}
              </Text>
              <Text class="text-xs leading-4 text-text-tertiary">
                Tap any destination below to switch routes
              </Text>
            </View>
            <TabBar
              items={tabs}
              activeKey={activeKey()}
              native={false}
              onChange={(key) => activeKey.set(key)}
            />
          </View>
        </View>
      </Card>
    </View>
  );
}

/** Cell & CellGroup: Sail Mobile grouped list rows for settings, navigation, and inline controls. */
export function CellPage() {
  const biometric = signal(true);
  const lastTapped = signal("None");

  return (
    <View class="gap-6">
      <Card
        title="Grouped Cells & Controls"
        subtitle="48pt minimum touch height, consistent icon lanes, disclosure arrows, and trailing widgets"
      >
        <View class="gap-4">
          <CellGroup title="Account & Security" footer="Synced across your Sail devices">
            <Cell
              icon="user"
              title="Trading Profile"
              value="HK Institutional"
              arrow
              onPress={() => lastTapped.set("Trading Profile")}
            />
            <Cell
              icon="lock"
              title="Biometric Sign-In"
              description="Face ID or Touch ID on approval"
              extra={
                <Switch
                  checked={biometric()}
                  accessibilityLabel="Biometric Sign-In"
                  onChange={({ checked }) => biometric.set(checked)}
                />
              }
            />
            <Cell
              icon="notification"
              title="Price Alerts"
              extra={<Badge count={3} tone="danger" />}
              arrow
              bordered={false}
              onPress={() => lastTapped.set("Price Alerts")}
            />
          </CellGroup>

          <Text class="text-xs leading-4 text-text-secondary">
            Last tapped cell: {lastTapped()} · Biometric: {biometric() ? "On" : "Off"}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** Popup & Overlay: Sail Mobile edge sheets and full-screen modal scrims. */
export function PopupPage() {
  const bottomOpen = signal(false);
  const topOpen = signal(false);
  const overlayOpen = signal(false);

  return (
    <View class="gap-6">
      <Card
        title="Edge Popup & Modal Overlay"
        subtitle="Popup wraps nsh/base Sheet with grabber & swipe-to-dismiss; Overlay provides a centered scrim"
      >
        <View class="gap-3">
          <View class="flex-row flex-wrap gap-2.5">
            <Button
              variant="primary"
              label="Open Bottom Popup"
              onPress={() => bottomOpen.set(true)}
            />
            <Button variant="outline" label="Open Top Popup" onPress={() => topOpen.set(true)} />
            <Button
              variant="outline"
              label="Show Scrim Overlay"
              onPress={() => overlayOpen.set(true)}
            />
          </View>
        </View>
      </Card>

      <Popup
        open={bottomOpen()}
        onOpenChange={bottomOpen.set}
        side="bottom"
        title="Quick Deposit"
        description="Select a linked settlement account"
        footer={
          <ButtonGroup>
            <Button variant="outline" label="Cancel" onPress={() => bottomOpen.set(false)} />
            <Button
              variant="primary"
              label="Confirm Deposit"
              onPress={() => {
                bottomOpen.set(false);
                toast.success("Deposit queued");
              }}
            />
          </ButtonGroup>
        }
      >
        <CellGroup>
          <Cell icon="home" title="HSBC HKD" value="Available" />
          <Cell icon="home" title="DBS SGD" value="Available" bordered={false} />
        </CellGroup>
      </Popup>

      <Popup
        open={topOpen()}
        onOpenChange={topOpen.set}
        side="top"
        title="Market Status"
        description="Real-time venue connectivity"
      >
        <View class="flex-row items-center justify-between">
          <Text class="text-sm text-foreground">HKEX Cash Equities</Text>
          <Tag label="Connected" tone="success" size="sm" />
        </View>
      </Popup>

      <Overlay
        open={overlayOpen()}
        onOpenChange={overlayOpen.set}
        accessibilityLabel="Syncing overlay"
      >
        <View class="w-64 items-center gap-3 rounded-(--radius-lg) border border-border bg-card p-5 shadow-xl">
          <Spinner size="md" />
          <Text class="text-sm font-medium text-foreground">Verifying settlement…</Text>
          <Button size="sm" variant="outline" label="Dismiss" onPress={() => overlayOpen.set(false)} />
        </View>
      </Overlay>
    </View>
  );
}

/** ActionSheet: Sail Mobile bottom sheet of contextual commands. */
export function ActionSheetPage() {
  const open = signal(false);
  const lastAction = signal("No action selected yet");

  const actions: ActionSheetAction[] = [
    { id: "share", label: "Share Report", description: "Export as PDF summary", icon: "download" },
    { id: "duplicate", label: "Duplicate Watchlist", icon: "copy" },
    { id: "delete", label: "Delete Watchlist", icon: "trash", destructive: true },
  ];

  return (
    <View class="gap-6">
      <Card
        title="Contextual ActionSheet"
        subtitle="Touch-sized 48pt rows with destructive emphasis and separated Cancel action"
      >
        <View class="gap-3">
          <Button variant="primary" label="Open ActionSheet" onPress={() => open.set(true)} />
          <Text class="text-xs leading-4 text-text-secondary">Result: {lastAction()}</Text>
        </View>
      </Card>

      <ActionSheet
        open={open()}
        onOpenChange={open.set}
        title="Watchlist Actions"
        description="Choose an operation for HK Core Tech"
        actions={actions}
        onSelect={(act) => {
          lastAction.set(act.label);
          toast.info(`Selected: ${act.label}`);
        }}
      />
    </View>
  );
}

/** NoticeBar: Sail Mobile compact announcement and status strip. */
export function NoticeBarPage() {
  const visible = signal(true);
  const clicked = signal(0);

  return (
    <View class="gap-6">
      <Card
        title="Announcement Tones & Modes"
        subtitle="Compact mobile banners supporting link navigation, action buttons, and dismissal"
        extra={
          <If when={!visible()}>
            <Button size="sm" variant="ghost" label="Restore" onPress={() => visible.set(true)} />
          </If>
        }
      >
        <View class="gap-3">
          <If when={visible()}>
            <NoticeBar
              tone="warning"
              mode="closable"
              text="HKEX maintenance window starts Saturday at 02:00 HKT."
              onClose={() => visible.set(false)}
            />
          </If>
          <NoticeBar
            tone="info"
            mode="link"
            text="New Sail Mobile v3 touch tokens are live for iOS and Android."
            onAction={() => {
              clicked.update((n) => n + 1);
              toast.info("Opened release notes");
            }}
          />
          <NoticeBar
            tone="success"
            text="All settlement accounts passed daily reconciliation."
            actionLabel="Details"
            onAction={() => clicked.update((n) => n + 1)}
          />
          <NoticeBar
            tone="danger"
            wrap
            text="Market data stream reconnecting — quote updates may be delayed by a few seconds."
          />
          <Text class="text-xs leading-4 text-text-secondary tabular-nums">
            Notice actions triggered: {clicked()}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** Picker: Sail Mobile bottom sheet single- and multi-column selector. */
export function PickerPage() {
  const open = signal(false);
  const selected = signal<string[]>(["hkd", "t1"]);

  const columns: PickerColumn[] = [
    {
      key: "currency",
      title: "Currency",
      options: [
        { value: "hkd", label: "HKD", description: "Hong Kong Dollar" },
        { value: "usd", label: "USD", description: "US Dollar" },
        { value: "sgd", label: "SGD", description: "Singapore Dollar" },
        { value: "cnh", label: "CNH", description: "Offshore RMB" },
      ],
    },
    {
      key: "cycle",
      title: "Settlement",
      options: [
        { value: "t0", label: "T+0", description: "Same day" },
        { value: "t1", label: "T+1", description: "Next business day" },
        { value: "t2", label: "T+2", description: "Standard equity" },
      ],
    },
  ];

  const summary = () =>
    columns
      .map((col, idx) => {
        const val = selected()[idx];
        return col.options.find((o) => o.value === val)?.label ?? val;
      })
      .join(" / ");

  return (
    <View class="gap-6">
      <Card
        title="Multi-Column Bottom Picker"
        subtitle="Cancel / Title / Confirm sheet with touch-friendly option rows and Haptics on mobile"
      >
        <View class="gap-3">
          <CellGroup>
            <Cell
              icon="sliders"
              title="Settlement Preference"
              value={summary()}
              arrow
              bordered={false}
              onPress={() => open.set(true)}
            />
          </CellGroup>
          <Text class="text-xs leading-4 text-text-secondary">
            Confirmed selection: {summary()}
          </Text>
        </View>
      </Card>

      <Picker
        open={open()}
        onOpenChange={open.set}
        title="Settlement Preference"
        columns={columns}
        value={selected()}
        onConfirm={(vals) => {
          selected.set(vals);
          toast.success("Preference updated", vals.join(" / ").toUpperCase());
        }}
      />
    </View>
  );
}

/** Stepper: Sail Mobile touch numeric counter with min/max clamping. */
export function StepperPage() {
  const lots = signal(2);
  const weight = signal(50);

  return (
    <View class="gap-6">
      <Card
        title="Touch Stepper Controls"
        subtitle="Sizes adapt automatically between desktop (24/32/40pt) and mobile (36/44/48pt)"
      >
        <View class="gap-4">
          <CellGroup>
            <Cell
              title="Order Lots"
              description="Min 1, max 10"
              extra={
                <Stepper
                  value={lots()}
                  min={1}
                  max={10}
                  accessibilityLabel="Order Lots"
                  onChange={lots.set}
                />
              }
            />
            <Cell
              title="Allocation (%)"
              description="Step by 10"
              bordered={false}
              extra={
                <Stepper
                  value={weight()}
                  min={0}
                  max={100}
                  step={10}
                  size="sm"
                  accessibilityLabel="Allocation"
                  onChange={weight.set}
                />
              }
            />
          </CellGroup>
          <Text class="text-xs leading-4 text-text-secondary tabular-nums">
            Lots: {lots()} · Allocation: {weight()}%
          </Text>
        </View>
      </Card>
    </View>
  );
}

interface FeedRecord {
  id: string;
  symbol: string;
  title: string;
  amount: string;
  status: "Settled" | "Pending";
}

const FEED_RECORDS: FeedRecord[] = Array.from({ length: 18 }, (_, i) => ({
  id: `rec-${i + 1}`,
  symbol: i % 3 === 0 ? "0700.HK" : i % 3 === 1 ? "9988.HK" : "AAPL.US",
  title: `Settlement batch #${1040 + i}`,
  amount: `${(12500 + i * 1850).toLocaleString()} HKD`,
  status: i % 4 === 0 ? "Pending" : "Settled",
}));

/** VirtualList: Sail Mobile virtualized scrollable list wrapping NSH native List. */
export function VirtualListPage() {
  const selectedId = signal<string | null>(null);

  return (
    <View class="gap-6">
      <Card
        title="Virtualized Mobile List"
        subtitle="Backed by NSH's native cell-recycling List for smooth scrolling on long mobile feeds"
      >
        <View class="gap-3">
          <VirtualList
            items={FEED_RECORDS}
            keyExtractor={(item) => item.id}
            accessibilityLabel="Settlement feed"
            class="h-72"
            renderItem={(item) => (
              <Cell
                title={item().title}
                description={item().symbol}
                value={item().amount}
                bordered={false}
                extra={
                  <Tag
                    label={item().status}
                    tone={item().status === "Settled" ? "success" : "warning"}
                    size="sm"
                  />
                }
                onPress={() => selectedId.set(item().title)}
              />
            )}
          />
          <Text class="text-xs leading-4 text-text-secondary">
            Selected item: {selectedId() ?? "None"}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** Grid: Sail Mobile multi-column quick-action tile grid. */
export function GridPage() {
  const lastTile = signal("None");

  const items: GridItem[] = [
    { id: "transfer", label: "Transfer", icon: "arrow-rise", iconTone: "primary" },
    { id: "fx", label: "FX Convert", icon: "refresh", badge: "New" },
    { id: "calendar", label: "IPO Dates", icon: "calendar" },
    { id: "alerts", label: "Alerts", icon: "notification", badge: "3" },
    { id: "statement", label: "Statements", icon: "file" },
    { id: "support", label: "Support", icon: "service" },
    { id: "security", label: "Security", icon: "lock" },
    { id: "settings", label: "Settings", icon: "setting" },
  ];

  return (
    <View class="gap-6">
      <Card
        title="4-Column Action Grid"
        subtitle="Evenly distributed touch targets with semantic icon tones and optional status badges"
      >
        <View class="gap-3">
          <Grid
            items={items}
            columns={4}
            onSelect={(item) => {
              lastTile.set(item.label);
              toast.info(`Opened ${item.label}`);
            }}
          />
          <Text class="text-xs leading-4 text-text-secondary">Last selected tile: {lastTile()}</Text>
        </View>
      </Card>
    </View>
  );
}
