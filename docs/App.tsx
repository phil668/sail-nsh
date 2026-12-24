import { colorScheme, effect, keymap, mount, safeArea, Scroll, Text, View } from "nsh";
import {
  Application,
  currentWindow,
  isAvailable as isDesktopAvailable,
  Menu as DesktopMenu,
  Window,
} from "nsh/desktop";
import { ApiDocView, getComponentApiCount } from "./src/docs/ApiDocView";
import { COMPONENT_API_GUIDES } from "./src/docs/apiGuides";
import { renderComponentPage } from "./src/pages";
import {
  activeCategoryMeta,
  activeComponent,
  activeComponentMeta,
  activeDocTab,
  activePlatformPreview,
  CATEGORIES,
  COMPONENTS,
  isCommandPaletteOpen,
  isMobileNavOpen,
  matchingComponents,
  selectAdjacentComponent,
  selectComponent,
  selectDocTab,
  setCommandPaletteOpen,
  setMobileNavOpen,
  setPlatformPreview,
  setSidebarFilter,
  sidebarFilter,
  toggleAppearance,
  togglePlatformPreview,
  totalMatchingComponents,
  type ComponentId,
} from "./src/store";
import {
  Button,
  CommandPalette,
  Drawer,
  Icon,
  IconButton,
  Input,
  isCompactViewport,
  NavItem,
  SegmentedControl,
  Tab,
  Tabs,
  Tag,
  toast,
  ToastViewport,
  Tooltip,
  type CommandItem,
  type PlatformMode,
} from "sail-nsh";

function DesktopTitleBar() {
  const win = isDesktopAvailable ? currentWindow() : null;
  const titleBar = () => win?.titleBar() ?? { height: 40, left: 0, right: 0 };

  return (
    <View
      desktop={{ windowDrag: true }}
      style={{
        height: Math.max(40, titleBar().height),
        paddingLeft: titleBar().left > 0 ? titleBar().left + 12 : 16,
        paddingRight: titleBar().right > 0 ? titleBar().right + 12 : 16,
      }}
      class="w-full flex-row items-center justify-between border-b border-border bg-sidebar"
    >
      <View class="min-w-0 flex-1 flex-row items-center gap-2 pr-3">
        <View class="size-6 items-center justify-center rounded-(--radius) bg-primary">
          <Icon name="sail" size="sm" tone="primary-foreground" />
        </View>
        <Text class="text-sm leading-5 font-semibold text-sidebar-foreground">Sail NSH</Text>
        <Text class="truncate text-xs leading-4 text-text-tertiary">
          · {activeCategoryMeta().label} / {activeComponentMeta().label}
        </Text>
      </View>

      <View desktop={{ windowDrag: false }} class="flex-row items-center gap-2">
        <SegmentedControl
          size="sm"
          accessibilityLabel="Preview platform"
          value={activePlatformPreview()}
          onChange={(val) => setPlatformPreview(val as PlatformMode)}
          options={[
            { value: "desktop", label: "Desktop" },
            { value: "mobile", label: "Mobile" },
          ]}
        />
        <Button
          size="sm"
          density="desktop"
          variant="outline"
          icon="search"
          label={`Command  ${keymap.label("mod+k")}`}
          accessibilityLabel="Open command palette"
          onPress={() => setCommandPaletteOpen(true)}
        />
        <IconButton
          icon={colorScheme() === "dark" ? "sun" : "moon"}
          size="sm"
          density="desktop"
          variant="ghost"
          accessibilityLabel={
            colorScheme() === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          tooltip={
            <Tooltip
              content={colorScheme() === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              shortcut={keymap.label("mod+shift+d")}
            />
          }
          onPress={toggleAppearance}
        />
      </View>
    </View>
  );
}

function MobileTopBar() {
  const win = isDesktopAvailable ? currentWindow() : null;
  const titleBar = () => win?.titleBar() ?? { height: 0, left: 0, right: 0 };
  const insets = () => safeArea();

  return (
    <View
      desktop={{ windowDrag: true }}
      style={{
        paddingTop: insets().top,
        paddingLeft: titleBar().left > 0 ? titleBar().left + 4 : 0,
        paddingRight: titleBar().right > 0 ? titleBar().right + 4 : 0,
      }}
      class="w-full border-b border-border bg-sidebar"
    >
      <View
        desktop={{ windowDrag: false }}
        class="min-h-13 w-full flex-row items-center justify-between gap-2 px-2 py-1"
      >
        <View class="min-w-0 flex-1 flex-row items-center gap-2">
          <IconButton
            icon="menu"
            size="sm"
            variant="ghost"
            testID="mobile-nav-trigger"
            accessibilityLabel="Open components menu"
            onPress={() => setMobileNavOpen(true)}
          />
          <View class="size-6 items-center justify-center rounded-(--radius) bg-primary">
            <Icon name="sail" size="sm" tone="primary-foreground" />
          </View>
          <View class="min-w-0 flex-1">
            <Text class="truncate text-sm leading-5 font-semibold text-sidebar-foreground">
              {activeComponentMeta().label}
            </Text>
            <Text class="truncate text-xs leading-4 text-text-tertiary">
              Sail NSH · {activeCategoryMeta().label}
            </Text>
          </View>
        </View>

        <View class="flex-row items-center gap-1">
          <IconButton
            icon="search"
            size="sm"
            variant="ghost"
            accessibilityLabel="Open command palette"
            onPress={() => setCommandPaletteOpen(true)}
          />
          <IconButton
            icon={colorScheme() === "dark" ? "sun" : "moon"}
            size="sm"
            variant="ghost"
            accessibilityLabel={
              colorScheme() === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            onPress={toggleAppearance}
          />
        </View>
      </View>
    </View>
  );
}

function SidebarNavContent(props: { compact?: boolean }) {
  return (
    <View class="flex-1 min-h-0">
      <View class="gap-2 border-b border-sidebar-border px-3 py-2.5">
        <View class="flex-row items-center justify-between">
          <Text class="text-xs leading-4 font-medium text-text-tertiary">Components</Text>
          <Text class="font-mono text-xs leading-4 text-text-tertiary tabular-nums">
            {totalMatchingComponents()}/{COMPONENTS.length}
          </Text>
        </View>
        <Input
          size="sm"
          density={props.compact ? "mobile" : "desktop"}
          prefixIcon="search"
          clearable
          value={sidebarFilter()}
          onChange={({ value }) => setSidebarFilter(value)}
          placeholder="Filter components…"
          accessibilityLabel="Filter components"
        />
      </View>

      <Scroll class="flex-1 min-h-0" contentClass="gap-4 px-3 py-2.5">
        <If
          when={totalMatchingComponents() > 0}
          else={
            <View class="items-center gap-2 px-2 py-8">
              <Text class="text-xs leading-4 text-text-tertiary">No matching components</Text>
              <Button
                size="sm"
                variant="ghost"
                label="Clear filter"
                onPress={() => setSidebarFilter("")}
              />
            </View>
          }
        >
          <Each of={CATEGORIES} key={(c) => c.id}>
            {(category) => {
              const items = () => matchingComponents(category().id);
              return (
                <If when={items().length > 0}>
                  <View class="gap-0.5">
                    <View class="flex-row items-center justify-between pb-1">
                      <Text class="text-xs leading-4 font-medium text-text-tertiary">
                        {category().label}
                      </Text>
                      <Text class="font-mono text-xs leading-4 text-text-tertiary tabular-nums">
                        {items().length}
                      </Text>
                    </View>
                    <Each of={items()} key={(item) => item.id}>
                      {(item) => {
                        const isSelected = () => activeComponent() === item().id;
                        return (
                          <NavItem
                            label={item().label}
                            selected={isSelected()}
                            testID={`nav-${item().id}`}
                            onPress={() => selectComponent(item().id)}
                          />
                        );
                      }}
                    </Each>
                  </View>
                </If>
              );
            }}
          </Each>
        </If>
      </Scroll>
    </View>
  );
}

function SidebarNav() {
  return (
    <View
      role="navigation"
      accessibilityLabel="Component navigation"
      class="w-60 min-h-0 border-r border-sidebar-border bg-sidebar"
    >
      <SidebarNavContent />
    </View>
  );
}

function ActivePageBody() {
  const currentId = () => activeComponent();
  const meta = () => activeComponentMeta();
  const category = () => activeCategoryMeta();
  const apiCount = () => getComponentApiCount(currentId());
  const support = () => COMPONENT_API_GUIDES[currentId()].platformSupport;
  const compact = () => isCompactViewport();
  const insets = () => safeArea();

  const platformTag = () => {
    switch (support()) {
      case "both":
        return { label: "Desktop + Mobile", tone: "success" as const };
      case "desktop":
        return { label: "Desktop & Web", tone: "info" as const };
      case "mobile":
        return { label: "Mobile Kit", tone: "brand" as const };
    }
  };

  return (
    <Scroll
      testID="page-body"
      class="flex-1 min-w-0 min-h-0 bg-background"
      contentClass={
        compact()
          ? "w-full gap-4 px-4 pt-4 pb-8"
          : "mx-auto w-full max-w-4xl gap-6 p-6"
      }
      style={compact() && insets().bottom > 0 ? { paddingBottom: insets().bottom + 24 } : undefined}
    >
      <View class="gap-3">
        <View class="gap-1">
          <View class="flex-row flex-wrap items-center gap-2">
            <Text class="text-xs leading-4 font-medium text-text-tertiary">{category().label}</Text>
            <Tag label={platformTag().label} tone={platformTag().tone} size="sm" />
          </View>
          <Text
            role="header"
            class={
              compact()
                ? "text-xl leading-7 font-semibold text-foreground"
                : "text-2xl leading-8 font-semibold text-foreground"
            }
          >
            {meta().label}
          </Text>
          <Text class="text-sm leading-5 text-text-secondary">{meta().subtitle}</Text>
        </View>

        <Tabs variant="line" accessibilityLabel="Documentation sections">
          <Tab
            label="Examples"
            selected={activeDocTab() === "examples"}
            testID="doc-tab-examples"
            onPress={() => selectDocTab("examples")}
          />
          <Tab
            label="API"
            badge={String(apiCount())}
            selected={activeDocTab() === "api"}
            testID="doc-tab-api"
            onPress={() => selectDocTab("api")}
          />
        </Tabs>
      </View>

      <If
        when={activeDocTab() === "examples"}
        else={<ApiDocView componentId={currentId()} />}
      >
        <If
          when={!compact() && activePlatformPreview() === "mobile"}
          else={renderComponentPage(currentId())}
        >
          <View class="items-center">
            <View
              testID="mobile-preview-frame"
              class="w-[412px] max-w-full overflow-hidden rounded-(--radius-lg) border border-border-strong bg-background shadow-md"
            >
              <View class="flex-row items-center justify-between border-b border-border-subtle bg-surface-subtle px-4 py-2">
                <Text class="font-mono text-xs leading-4 font-medium text-text-secondary">
                  Mobile Preview · 390pt
                </Text>
                <Tag label="Touch Density ≥44pt" tone="brand" size="sm" />
              </View>
              <View class="p-4">{renderComponentPage(currentId())}</View>
            </View>
          </View>
        </If>
      </If>
    </Scroll>
  );
}

function SailShowcaseApp() {
  keymap.bind("mod+k", () => setCommandPaletteOpen(!isCommandPaletteOpen()));
  keymap.bind("mod+shift+d", toggleAppearance);
  keymap.bind("mod+shift+m", togglePlatformPreview);
  keymap.bind("mod+1", () => selectDocTab("examples"));
  keymap.bind("mod+2", () => selectDocTab("api"));
  keymap.bind("mod+[", () => selectAdjacentComponent(-1));
  keymap.bind("mod+]", () => selectAdjacentComponent(1));

  const commandItems = (): CommandItem[] => {
    const categoryLabelById = new Map(CATEGORIES.map((c) => [c.id, c.label]));
    return [
      ...COMPONENTS.map((item) => ({
        id: `component:${item.id}`,
        label: item.label,
        group: categoryLabelById.get(item.category) ?? "Components",
        checked: activeComponent() === item.id,
        keywords: [item.id, item.category, item.subtitle, ...(item.keywords ?? [])],
      })),
      {
        id: "action:toggle-doc-tab",
        label: activeDocTab() === "api" ? "Show Component Examples" : "Show Component API Docs",
        group: "Documentation",
        shortcut: activeDocTab() === "api" ? "mod+1" : "mod+2",
        keywords: ["api", "props", "events", "docs", "examples"],
      },
      {
        id: "action:toggle-platform",
        label:
          activePlatformPreview() === "mobile"
            ? "Switch to Desktop Preview"
            : "Switch to Mobile Preview",
        group: "Preview",
        shortcut: "mod+shift+m",
        keywords: ["mobile", "desktop", "ios", "android", "responsive", "platform"],
      },
      {
        id: "action:toggle-theme",
        label: colorScheme() === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        group: "Appearance",
        shortcut: "mod+shift+d",
        keywords: ["theme", "dark", "light", "appearance"],
      },
      {
        id: "action:toast",
        label: "Send Test Notification",
        group: "Actions",
        keywords: ["toast", "message", "ping"],
      },
    ];
  };

  const runCommand = (id: string) => {
    if (id.startsWith("component:")) {
      selectComponent(id.slice("component:".length) as ComponentId);
      return;
    }
    if (id === "action:toggle-doc-tab") {
      selectDocTab(activeDocTab() === "api" ? "examples" : "api");
      return;
    }
    if (id === "action:toggle-platform") {
      togglePlatformPreview();
      return;
    }
    if (id === "action:toggle-theme") {
      toggleAppearance();
      return;
    }
    if (id === "action:toast") {
      toast.success("Command executed", "Triggered from Sail CommandPalette.");
    }
  };

  // Maintain a complete native desktop application menu.
  effect(() => {
    if (!isDesktopAvailable) return;
    const isDark = colorScheme() === "dark";
    const current = activeComponent();
    const docTab = activeDocTab();
    const preview = activePlatformPreview();
    DesktopMenu.setApplicationMenu([
      {
        label: "Sail NSH",
        submenu: [
          { role: "about" },
          { type: "separator" },
          { role: "hide" },
          { role: "hideOthers" },
          { role: "showAll" },
          { type: "separator" },
          { role: "quit" },
        ],
      },
      {
        label: "Edit",
        submenu: [
          { role: "undo" },
          { role: "redo" },
          { type: "separator" },
          { role: "cut" },
          { role: "copy" },
          { role: "paste" },
          { role: "selectAll" },
        ],
      },
      {
        label: "View",
        submenu: [
          {
            label: "Command Palette…",
            shortcut: "mod+k",
            onSelect: () => setCommandPaletteOpen(true),
          },
          {
            label: "Examples Tab",
            shortcut: "mod+1",
            checked: docTab === "examples",
            onSelect: () => selectDocTab("examples"),
          },
          {
            label: "API Documentation Tab",
            shortcut: "mod+2",
            checked: docTab === "api",
            onSelect: () => selectDocTab("api"),
          },
          { type: "separator" },
          {
            label:
              preview === "mobile" ? "Switch to Desktop Preview" : "Switch to Mobile Preview",
            shortcut: "mod+shift+m",
            onSelect: togglePlatformPreview,
          },
          {
            label: "Previous Component",
            shortcut: "mod+[",
            onSelect: () => selectAdjacentComponent(-1),
          },
          {
            label: "Next Component",
            shortcut: "mod+]",
            onSelect: () => selectAdjacentComponent(1),
          },
          {
            label: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
            shortcut: "mod+shift+d",
            onSelect: toggleAppearance,
          },
          { type: "separator" },
          ...CATEGORIES.map((cat) => ({
            label: cat.label,
            submenu: COMPONENTS.filter((item) => item.category === cat.id).map((item) => ({
              label: item.label,
              checked: current === item.id,
              onSelect: () => selectComponent(item.id),
            })),
          })),
          { type: "separator" },
          { role: "toggleFullScreen" },
        ],
      },
      {
        label: "Window",
        submenu: [{ role: "minimize" }, { role: "zoom" }, { role: "close" }],
      },
    ]);
  });

  // Restore or focus the main window when reopened from the Dock on macOS.
  if (isDesktopAvailable) {
    Application.on("reopen", () => {
      Window.get("main")?.focus();
    });
  }

  return (
    <View class="flex-1 bg-background">
      <If when={isCompactViewport()} else={<DesktopTitleBar />}>
        <MobileTopBar />
      </If>

      <View class="flex-1 min-h-0 flex-row">
        <If when={!isCompactViewport()}>
          <SidebarNav />
        </If>
        <ActivePageBody />
      </View>

      <If when={isCompactViewport()}>
        <Drawer
          open={isMobileNavOpen()}
          onOpenChange={setMobileNavOpen}
          side="left"
          size="sm"
          scroll={false}
          title="Sail NSH"
          subtitle={`${COMPONENTS.length} Components`}
          testID="mobile-nav-drawer"
        >
          <SidebarNavContent compact />
        </Drawer>
      </If>

      <CommandPalette
        open={isCommandPaletteOpen()}
        onOpenChange={setCommandPaletteOpen}
        items={commandItems()}
        onSelect={runCommand}
      />
      <ToastViewport />
    </View>
  );
}

mount(() => (
  <Window
    id="main"
    title="Sail NSH — Desktop & Mobile Component Library"
    defaultSize={{ width: 1240, height: 820 }}
    minSize={{ width: 360, height: 600 }}
    titleBar={{ style: "hidden", height: 40 }}
  >
    <SailShowcaseApp />
  </Window>
));
