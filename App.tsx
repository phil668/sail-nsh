import { colorScheme, effect, keymap, mount, platform, Scroll, Text, View } from "nsh";
import { Application, currentWindow, Menu as DesktopMenu, Window } from "nsh/desktop";
import {
  activeSection,
  isCommandPaletteOpen,
  SECTIONS,
  selectSection,
  setCommandPaletteOpen,
  toggleAppearance,
  type SectionId,
} from "./src/store";
import {
  DataDisplaySection,
  DesktopKitSection,
  FeedbackSection,
  FormSection,
  FoundationsSection,
  GeneralSection,
  NavigationSection,
} from "./src/pages/ShowcaseSections";
import {
  Button,
  colorMotion,
  CommandPalette,
  Icon,
  IconButton,
  sailFocusRing,
  toast,
  ToastViewport,
  Tooltip,
  type CommandItem,
} from "./src/ui";

function DesktopTitleBar() {
  const win = currentWindow();
  const titleBar = () => win?.titleBar() ?? { height: 40, left: 0, right: 0 };
  const activeMeta = () => SECTIONS.find((s) => s.id === activeSection()) ?? SECTIONS[0];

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
      <View class="flex-row items-center gap-2">
        <View class="size-6 items-center justify-center rounded-(--radius) bg-primary">
          <Icon name="sail" size="sm" tone="primary-foreground" />
        </View>
        <Text class="text-sm leading-5 font-semibold text-sidebar-foreground">Sail NSH</Text>
        <Text class="text-xs leading-4 text-text-tertiary">· {activeMeta().label}</Text>
      </View>

      <View class="flex-row items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          icon="search"
          label={`Command  ${keymap.label("mod+k")}`}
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

function SidebarNav() {
  return (
    <View
      role="navigation"
      accessibilityLabel="Component categories"
      class="w-56 border-r border-sidebar-border bg-sidebar p-3 gap-1"
    >
      <Text class="px-2.5 pb-1.5 text-xs leading-4 font-medium text-text-tertiary">
        Sail Design System
      </Text>
      <Each of={SECTIONS} key={(s) => s.id}>
        {(section) => {
          const isSelected = () => activeSection() === section().id;
          return (
            <Button
              variant="ghost"
              block
              selected={isSelected()}
              accessibilityLabel={section().label}
              onPress={() => selectSection(section().id)}
              class={`justify-between px-2.5 ${
                isSelected() ? "bg-sidebar-accent" : "hover:bg-sidebar-accent/60"
              } ${colorMotion} ${sailFocusRing}`}
            >
              <View class="flex-1 flex-row items-center justify-between gap-2">
                <View class="flex-row items-center gap-2">
                  <Icon
                    name={section().icon}
                    size="sm"
                    tone={isSelected() ? "primary" : "secondary"}
                  />
                  <Text
                    class={`text-sm leading-5 ${
                      isSelected()
                        ? "font-medium text-sidebar-foreground"
                        : "text-text-secondary"
                    }`}
                  >
                    {section().label}
                  </Text>
                </View>
                <Text class="font-mono text-xs text-text-tertiary">
                  {keymap.label(section().shortcut)}
                </Text>
              </View>
            </Button>
          );
        }}
      </Each>
    </View>
  );
}

function ActivePageBody() {
  const section = () => activeSection();
  const activeMeta = () => SECTIONS.find((s) => s.id === section()) ?? SECTIONS[0];

  const renderSection = (id: SectionId) => {
    switch (id) {
      case "tokens":
        return <FoundationsSection />;
      case "general":
        return <GeneralSection />;
      case "form":
        return <FormSection />;
      case "navigation":
        return <NavigationSection />;
      case "data":
        return <DataDisplaySection />;
      case "feedback":
        return <FeedbackSection />;
      case "desktop":
        return <DesktopKitSection />;
    }
  };

  return (
    <Scroll class="flex-1 bg-background" contentClass="mx-auto w-full max-w-4xl gap-6 p-6">
      <View class="gap-1">
        <Text role="header" class="text-2xl leading-8 font-semibold text-foreground">
          {activeMeta().label}
        </Text>
        <Text class="text-sm leading-5 text-text-secondary">{activeMeta().subtitle}</Text>
      </View>
      {renderSection(section())}
    </Scroll>
  );
}

function SailShowcaseApp() {
  // Bind desktop keyboard shortcuts matching the application menu.
  for (const section of SECTIONS) {
    keymap.bind(section.shortcut, () => selectSection(section.id));
  }
  keymap.bind("mod+k", () => setCommandPaletteOpen(!isCommandPaletteOpen()));
  keymap.bind("mod+shift+d", toggleAppearance);

  const commandItems = (): CommandItem[] => [
    ...SECTIONS.map((s) => ({
      id: `section:${s.id}`,
      label: `Go to ${s.label}`,
      group: "Navigation",
      shortcut: s.shortcut,
      checked: activeSection() === s.id,
      keywords: [s.id, s.subtitle],
    })),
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

  const runCommand = (id: string) => {
    if (id.startsWith("section:")) {
      selectSection(id.slice("section:".length) as SectionId);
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
    if (!platform.desktop) return;
    const isDark = colorScheme() === "dark";
    const current = activeSection();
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
            label: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
            shortcut: "mod+shift+d",
            onSelect: toggleAppearance,
          },
          { type: "separator" },
          ...SECTIONS.map((s) => ({
            label: s.label,
            shortcut: s.shortcut,
            checked: current === s.id,
            onSelect: () => selectSection(s.id),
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
  Application.on("reopen", () => {
    Window.get("main")?.focus();
  });

  return (
    <View class="flex-1 bg-background">
      <DesktopTitleBar />
      <View class="flex-1 flex-row">
        <SidebarNav />
        <ActivePageBody />
      </View>
      <CommandPalette
        open={isCommandPaletteOpen()}
        onOpenChange={setCommandPaletteOpen}
        items={commandItems()}
        onSelect={runCommand}
      />
      <ToastViewport placement="bottomRight" />
    </View>
  );
}

mount(() => (
  <Window
    id="main"
    title="Sail NSH — Component Library"
    defaultSize={{ width: 1200, height: 800 }}
    minSize={{ width: 860, height: 600 }}
    titleBar={{ style: "hidden", height: 40 }}
  >
    <SailShowcaseApp />
  </Window>
));
