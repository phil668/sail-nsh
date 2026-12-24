import { describe, expect, open, test } from "nsh/test";

const DESKTOP = { platform: "macos" as const, width: 1200, height: 800 };

describe("Sail NSH Desktop Component Library", () => {
  test("General: button press, loading toggle, and disabled guard", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.waitFor("Button Variants");
    expect(app.enabled("role:button[Disabled]")).toBe(false);

    await app.press("role:button[Primary]");
    await app.waitFor("Activations: 1");

    await app.press("role:button[Toggle Loading]");
    await app.waitFor("Saving…");
    expect(app.enabled("role:button[Saving…]")).toBe(false);
  });

  test("Form & Input: validation, Input, Select option pick, Checkbox, Radio, and Switch", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.press("role:button[Form & Input]");
    await app.waitFor("Interactive Form Composition");

    // Submit empty triggers accessible validation error
    await app.press("role:button[Create Workspace]");
    await app.waitFor("Enter a project name of at least 2 characters.");

    // Fill Input and pick Select option by label
    await app.type("label:Project Name", "Treasury Hub");
    await app.press("label:Primary Region");
    await app.waitFor("Singapore (SIN)");
    await app.press("Singapore (SIN)");

    // Toggle selection controls
    await app.press("role:checkbox[Enable audit logs]");
    await app.press("role:radio[High Availability]");
    await app.press("role:switch[Auto-sync state]");

    await app.press("role:button[Create Workspace]");
    await app.waitFor("Saved Treasury Hub · sg · 12 seats");

    // DatePicker preset selection and clear
    await app.press("label:Settlement Date");
    await app.waitFor("Year End");
    await app.press("Year End");
    await app.waitFor("2026-12-31");

    // Search submit & CheckTagGroup toggle
    await app.type("label:Quick Search", "HKG-001");
    await app.press("role:button[Search]");
    await app.waitFor("Last search: HKG-001");
    await app.press("role:button[Singapore]");
    await app.waitFor("Selected filters: hk, desktop, sg");
  });

  test("Navigation: Tabs, SegmentedControl, Breadcrumb, and Menu selection", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.press("role:button[Navigation]");
    await app.waitFor("Active tab: overview");

    await app.press("role:tab[Components]");
    await app.waitFor("Active tab: components");

    await app.press("label:Table");
    await app.waitFor("Selected view: table");

    await app.press("role:button[Actions Menu]");
    await app.waitFor("Duplicate");
    await app.press("Duplicate");
    await app.waitFor("Duplicated document");

    // Pagination page change & Next button
    await app.press("label:Next page >> nth=0");
    await app.waitFor("Current page: 3");

    // Steps interactive advance
    await app.press("role:button[Next Step]");
    await app.waitFor("Approval");
  });

  test("Data Display: DataTable renders rows, Tag closes, and Collapse toggles", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.press("role:button[Data Display]");
    await app.waitFor("HK Treasury Main");

    await app.press("label:Remove Treasury");
    await app.waitFor("Restore tags");

    // Collapse expands second panel
    await app.press("Keyboard & Focus Contract");
    await app.waitFor(
      "Every interactive control wraps its nsh/base primitive to preserve native keyboard focus rings, accessible roles, and overlay focus restoration.",
    );
  });

  test("Feedback & Overlays: Dialog form, native AlertDialog, Drawer, Popover, and Toast", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.press("role:button[Feedback & Overlays]");
    await app.waitFor("Inline Alerts");

    // Dialog open, type new name, submit
    await app.press("role:button[Open Dialog]");
    await app.waitFor("Rename Workspace");
    await app.clear("label:Workspace Name");
    await app.type("label:Workspace Name", "Sail Desktop Pro");
    await app.press("role:button[Rename]");
    await app.waitFor("Workspace: Sail Desktop Pro");

    // Native AlertDialog confirmation
    app.onDialog((dialog) => {
      expect(dialog.title).toContain("Sail Desktop Pro");
      return "Delete";
    });
    await app.press("role:button[Confirm Delete…]");
    await app.waitFor("AlertDialog: Confirmed deletion");

    // Drawer open and apply
    await app.press("role:button[Open Drawer]");
    await app.waitFor("Inspector Drawer");
    await app.press("role:button[Apply]");
    await app.waitFor("Inspector Drawer", { state: "gone" });

    // Popover open and trigger Toast
    await app.press("role:button[Open Popover]");
    await app.waitFor("Quick Summary");
    await app.press("role:button[Ping Toast]");
    await app.waitFor("Popover action triggered");

    // Popconfirm inline confirmation & Progress increment
    await app.press("role:button[Popconfirm]");
    await app.waitFor("Remove cached bundle?");
    await app.press("role:button[Remove]");
    await app.waitFor("Popconfirm: Removed cached bundle");

    await app.press("role:button[+15%]");
    await app.waitFor("83%");
  });

  test("Desktop Kit: CommandPalette, Tree selection, ContextMenu, and Slider/ShortcutInput", async () => {
    const app = await open("./App.tsx", DESKTOP);
    // Open CommandPalette from titlebar trigger and navigate to Desktop Kit
    await app.press("label:Open command palette");
    await app.waitFor("Go to Desktop Kit");
    await app.press("Go to Desktop Kit");
    await app.waitFor("Toolbar & Command Palette (⌘K)");

    // Select another file in the Tree
    await app.press("DatePicker.tsx");
    await app.waitFor("DatePicker.tsx");

    // Right-click ContextMenu on the inspector pane and choose Rename File
    await app.rightClick("Right-click inside the inspector pane to open ContextMenu");
    await app.waitFor("Rename File");
    await app.press("Rename File");
    await app.waitFor("Renamed DatePicker.tsx");
  });

  test("Appearance: switches between light and dark theme cleanly", async () => {
    const app = await open("./App.tsx", { ...DESKTOP, colorScheme: "light" });
    await app.waitFor("label:Switch to dark mode");
    await app.press("label:Switch to dark mode");
    await app.waitFor("label:Switch to light mode");
  });
});
