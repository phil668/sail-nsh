import { computed, keymap, signal, Text, View } from "nsh";
import {
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  Divider,
  Menu,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  Pagination,
  SegmentedControl,
  Steps,
  Submenu,
  Tab,
  Tabs,
  type IconName,
} from "sail-nsh";

/** Tabs: line and pill tabs with native sliding indicator. */
export function TabsPage() {
  const activeTab = signal("overview");
  const pillTab = signal("day");

  return (
    <View class="gap-6">
      <Card
        title="Line Tabs"
        subtitle="Uses NSH's native sliding brand indicator with icons, count badges, and disabled items"
      >
        <View class="gap-3">
          <Tabs accessibilityLabel="Workspace sections">
            <Tab
              label="Overview"
              icon="squares-four"
              selected={activeTab() === "overview"}
              onPress={() => activeTab.set("overview")}
            />
            <Tab
              label="Components"
              icon="sliders"
              badge="48"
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
      </Card>

      <Card title="Pill Tabs" subtitle="Contained surface pill variant for secondary panels">
        <Tabs variant="pill" accessibilityLabel="Time horizon">
          <Tab
            label="Day"
            selected={pillTab() === "day"}
            onPress={() => pillTab.set("day")}
          />
          <Tab
            label="Week"
            selected={pillTab() === "week"}
            onPress={() => pillTab.set("week")}
          />
          <Tab
            label="Month"
            selected={pillTab() === "month"}
            onPress={() => pillTab.set("month")}
          />
        </Tabs>
      </Card>
    </View>
  );
}

/** SegmentedControl: compact mutually exclusive ToggleGroup switcher. */
export function SegmentedControlPage() {
  const viewMode = signal("grid");
  const density = signal("default");

  return (
    <View class="gap-6">
      <Card
        title="SegmentedControl"
        subtitle="Built on nsh/base ToggleGroup with concentric inner radii and keyboard arrows"
      >
        <View class="gap-4">
          <View class="flex-row items-center justify-between gap-4">
            <SegmentedControl
              accessibilityLabel="Layout mode"
              value={viewMode()}
              onChange={viewMode.set}
              options={[
                { value: "grid", label: "Grid", icon: "squares-four" },
                { value: "table", label: "Table", icon: "table" },
                { value: "split", label: "Split", icon: "panel-right" },
              ]}
            />
            <Text class="text-xs text-text-secondary">Selected view: {viewMode()}</Text>
          </View>

          <Divider />

          <View class="flex-row items-center justify-between gap-4">
            <SegmentedControl
              size="sm"
              accessibilityLabel="Density mode"
              value={density()}
              onChange={density.set}
              options={[
                { value: "compact", label: "Compact" },
                { value: "default", label: "Default" },
                { value: "comfortable", label: "Comfortable" },
              ]}
            />
            <Text class="text-xs text-text-secondary">Density: {density()}</Text>
          </View>
        </View>
      </Card>
    </View>
  );
}

/** Breadcrumb: interactive path trail with chevron and slash separators. */
export function BreadcrumbPage() {
  const crumbDepth = signal(3);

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
        title="Breadcrumb Trail"
        subtitle="Ancestors use Button semantics for keyboard activation; final item marks current page"
      >
        <View class="gap-3">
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
      </Card>
    </View>
  );
}

/** Menu: anchored dropdown menu with groups, shortcuts, checkmarks, and Submenu. */
export function MenuPage() {
  const lastAction = signal("No menu action chosen yet");
  const showLineNumbers = signal(true);

  return (
    <View class="gap-6">
      <Card
        title="Dropdown Menu & Cascading Submenu"
        subtitle="Nested items cascade beside their row via Submenu with full keyboard navigation"
      >
        <View class="flex-row items-center gap-4">
          <Menu
            trigger={
              <Button
                variant="outline"
                label="Actions Menu"
                trailingIcon="arrow-down"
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
      </Card>
    </View>
  );
}

/** Pagination: full pager, quick jumper, and compact mode. */
export function PaginationPage() {
  const currentPage = signal(2);

  return (
    <View class="gap-6">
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
    </View>
  );
}

/** Steps: horizontal numbered and vertical dot workflow indicators. */
export function StepsPage() {
  const currentStep = signal(1);
  const stepError = signal(false);

  return (
    <View class="gap-6">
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
