import { keymap, signal, Text, View } from "nsh";
import {
  Button,
  Card,
  Command,
  ContextMenu,
  Icon,
  IconButton,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  ShortcutInput,
  SplitPane,
  SplitPanel,
  toast,
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
  Tooltip,
  Tree,
  type TreeItem,
} from "sail-nsh";
import { setCommandPaletteOpen } from "../store";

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

/** CommandPalette: global ⌘K launcher and inline Command list. */
export function CommandPalettePage() {
  const lastCommand = signal("No inline command selected yet");

  return (
    <View class="gap-6">
      <Card
        title="Global Command Palette (⌘K)"
        subtitle="Modal fuzzy launcher wrapping Dialog + Command; press ⌘K from anywhere in the app"
      >
        <View class="flex-row items-center gap-3">
          <Button
            variant="primary"
            icon="search"
            label={`Open Command Palette (${keymap.label("mod+k")})`}
            onPress={() => setCommandPaletteOpen(true)}
          />
          <Text class="text-xs text-text-secondary">
            Jump directly to any component or toggle appearance.
          </Text>
        </View>
      </Card>

      <Card
        title="Inline Command List"
        subtitle="Embeddable searchable action list with groups, shortcuts, and keyboard arrows"
      >
        <View class="gap-3">
          <Command
            autoFocus={false}
            placeholder="Filter sample actions…"
            items={[
              {
                id: "new-file",
                label: "New Component File",
                group: "Workspace",
                shortcut: "mod+n",
              },
              {
                id: "format",
                label: "Format Current Document",
                group: "Workspace",
                shortcut: "mod+shift+f",
              },
              {
                id: "export",
                label: "Export Token Snapshot",
                group: "Tools",
              },
            ]}
            onSelect={({ id }) => lastCommand.set(`Ran command: ${id}`)}
          />
          <Text class="text-xs text-text-secondary">{lastCommand()}</Text>
        </View>
      </Card>
    </View>
  );
}

/** Toolbar: roving-focus desktop action bar. */
export function ToolbarPage() {
  const lastAction = signal("Click any toolbar control or navigate with arrow keys");

  return (
    <View class="gap-6">
      <Card
        title="Desktop Toolbar"
        subtitle="Groups related commands with ToolbarGroup and ToolbarSeparator"
      >
        <View class="gap-3">
          <Toolbar accessibilityLabel="Workspace actions">
            <ToolbarGroup accessibilityLabel="Primary actions">
              <Button
                size="sm"
                variant="primary"
                icon="plus"
                label="New File"
                onPress={() => lastAction.set("Created new file")}
              />
              <Button
                size="sm"
                variant="ghost"
                icon="search"
                label={`Command (${keymap.label("mod+k")})`}
                onPress={() => setCommandPaletteOpen(true)}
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
                onPress={() => {
                  lastAction.set("Copied active path");
                  toast.success("Copied path");
                }}
              />
              <IconButton
                size="sm"
                icon="setting"
                variant="ghost"
                accessibilityLabel="Workspace settings"
                tooltip={<Tooltip content="Workspace settings" shortcut={keymap.label("mod+,")} />}
                onPress={() => lastAction.set("Opened workspace settings")}
              />
            </ToolbarGroup>
          </Toolbar>
          <Text class="text-xs text-text-secondary">{lastAction()}</Text>
        </View>
      </Card>
    </View>
  );
}

/** SplitPane: draggable resizable split views. */
export function SplitPanePage() {
  return (
    <View class="gap-6">
      <Card
        title="Horizontal SplitPane"
        subtitle="Drag the vertical hairline divider to resize panels within documented min/max bounds"
      >
        <SplitPane axis="horizontal" class="h-60">
          <SplitPanel size={240} minSize={160} maxSize={380} class="p-4">
            <View class="gap-1">
              <Text class="text-sm font-medium text-foreground">Leading Pane</Text>
              <Text class="text-xs leading-5 text-text-secondary">
                Min 160pt · Max 380pt. Suited for file trees, filter lists, or navigation outlines.
              </Text>
            </View>
          </SplitPanel>
          <SplitPanel minSize={240} class="p-4">
            <View class="gap-1">
              <Text class="text-sm font-medium text-foreground">Detail Pane</Text>
              <Text class="text-xs leading-5 text-text-secondary">
                Claims the remaining horizontal space cleanly without forcing window scroll.
              </Text>
            </View>
          </SplitPanel>
        </SplitPane>
      </Card>
    </View>
  );
}

/** Tree: virtualized hierarchical explorer. */
export function TreePage() {
  const expandedNodes = signal<string[]>(["sail-nsh", "src-ui"]);
  const selectedNode = signal<string>("Button.tsx");

  return (
    <View class="gap-6">
      <Card
        title="Hierarchical Tree"
        subtitle="Virtualized native tree with spring expansion and keyboard arrow navigation"
      >
        <View class="gap-3">
          <Tree
            items={WORKSPACE_TREE}
            expanded={expandedNodes()}
            selected={selectedNode()}
            onExpandedChange={({ expanded }) => expandedNodes.set(expanded)}
            onSelectedChange={({ selected }) => selectedNode.set(selected)}
            accessibilityLabel="Project explorer"
            class="h-64 w-full"
          />
          <Text class="text-xs text-text-secondary">Selected node: {selectedNode()}</Text>
        </View>
      </Card>
    </View>
  );
}

/** ContextMenu: right-click contextual command menu. */
export function ContextMenuPage() {
  const selectedFile = signal("DatePicker.tsx");
  const contextLog = signal("Right-click inside the inspector pane to open ContextMenu");

  return (
    <View class="gap-6">
      <Card
        title="ContextMenu"
        subtitle="Right-click anywhere in the target surface to invoke grouped contextual commands"
      >
        <ContextMenu
          trigger={
            <View class="h-48 justify-between rounded-(--radius) border border-dashed border-border-strong bg-surface-subtle/60 p-4">
              <View class="gap-1.5">
                <View class="flex-row items-center gap-2">
                  <Icon name="file" size="md" tone="primary" />
                  <Text class="text-base leading-6 font-semibold text-foreground">
                    {selectedFile()}
                  </Text>
                </View>
                <Text class="text-xs leading-5 text-text-secondary">
                  Right-click anywhere inside this region to run contextual file commands.
                </Text>
              </View>
              <Text class="font-mono text-xs text-text-tertiary">{contextLog()}</Text>
            </View>
          }
        >
          <MenuGroupLabel label={selectedFile()} />
          <MenuItem
            label="Rename File"
            icon="edit"
            onSelect={() => contextLog.set(`Renamed ${selectedFile()}`)}
          />
          <MenuItem
            label="Copy Relative Path"
            icon="copy"
            shortcut={keymap.label("mod+shift+c")}
            onSelect={() => contextLog.set(`Copied path: src/ui/${selectedFile()}`)}
          />
          <MenuSeparator />
          <MenuItem
            label="Delete File…"
            icon="trash"
            destructive
            onSelect={() => contextLog.set(`Requested delete for ${selectedFile()}`)}
          />
        </ContextMenu>
      </Card>
    </View>
  );
}

/** ShortcutInput: desktop hotkey recorder. */
export function ShortcutInputPage() {
  const quickActionKey = signal("mod+shift+p");
  const searchKey = signal("mod+k");

  return (
    <View class="gap-6">
      <Card
        title="ShortcutInput"
        subtitle="Click a recorder and press a key combination to rebind desktop commands"
      >
        <View class="gap-4">
          <View class="flex-row items-center justify-between gap-4">
            <View class="gap-0.5">
              <Text class="text-sm font-medium text-foreground">Quick Action Hotkey</Text>
              <Text class="text-xs text-text-tertiary">
                Bound to: {keymap.label(quickActionKey())}
              </Text>
            </View>
            <ShortcutInput
              value={quickActionKey()}
              onChange={({ value }) => quickActionKey.set(value)}
              accessibilityLabel="Quick action hotkey"
            />
          </View>

          <View class="flex-row items-center justify-between gap-4">
            <View class="gap-0.5">
              <Text class="text-sm font-medium text-foreground">Global Search Hotkey</Text>
              <Text class="text-xs text-text-tertiary">
                Bound to: {keymap.label(searchKey())}
              </Text>
            </View>
            <ShortcutInput
              value={searchKey()}
              onChange={({ value }) => searchKey.set(value)}
              accessibilityLabel="Global search hotkey"
            />
          </View>
        </View>
      </Card>
    </View>
  );
}
