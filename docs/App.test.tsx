import { describe, expect, open, test } from "nsh/test";

const DESKTOP = { platform: "macos" as const, width: 1200, height: 800 };

describe("Sail NSH Desktop Component Library", () => {
  test("Sidebar: shows individual components, filters live, and switches pages", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.waitFor("Button Variants");

    // Individual component navigation directly from sidebar
    await app.press("id:nav-link");
    await app.waitFor("External Links");

    // Live filter narrows sidebar to matching individual components
    await app.type("label:Filter components", "DatePicker");
    await app.waitFor("1/61");
    await app.press("id:nav-date-picker");
    await app.waitFor("Single Date & Date-Time");

    // No-match empty state and clear filter recovery
    await app.clear("label:Filter components");
    await app.type("label:Filter components", "no-such-widget");
    await app.waitFor("No matching components");
    await app.press("role:button[Clear filter]");
    await app.waitFor("61/61");
  });

  test("Button: press counter, loading toggle, and disabled guard", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.waitFor("Button Variants");
    expect(app.enabled("role:button[Disabled]")).toBe(false);

    await app.press("role:button[Primary]");
    await app.waitFor("Activations: 1");

    await app.press("role:button[Toggle Loading]");
    await app.waitFor("Saving…");
    expect(app.enabled("role:button[Saving…]")).toBe(false);
  });

  test("Form components: Field validation, DatePicker, Search, and CheckTag", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.press("id:nav-field");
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

    // DatePicker individual page
    await app.press("id:nav-date-picker");
    await app.waitFor("Single Date & Date-Time");
    await app.press("label:Settlement Date");
    await app.waitFor("Year End");
    await app.press("Year End");
    await app.waitFor("2026-12-31");

    // Search individual page
    await app.press("id:nav-search");
    await app.type("label:Quick Search", "HKG-001");
    await app.press("id:page-body >> role:button[Search]");
    await app.waitFor("Last search: HKG-001");

    // CheckTag individual page
    await app.press("id:nav-check-tag");
    await app.press("role:button[Singapore]");
    await app.waitFor("Selected filters: hk, desktop, sg");
  });

  test("Navigation components: Tabs, SegmentedControl, Menu, Pagination, and Steps", async () => {
    const app = await open("./App.tsx", DESKTOP);

    await app.press("id:nav-tabs");
    await app.waitFor("Active tab: overview");
    await app.press("role:tab[Components]");
    await app.waitFor("Active tab: components");

    await app.press("id:nav-segmented-control");
    await app.press("label:Table");
    await app.waitFor("Selected view: table");

    await app.press("id:nav-menu");
    await app.press("role:button[Actions Menu]");
    await app.waitFor("Duplicate");
    await app.press("Duplicate");
    await app.waitFor("Duplicated document");

    await app.press("id:nav-pagination");
    await app.press("label:Next page >> nth=0");
    await app.waitFor("Current page: 3");

    await app.press("id:nav-steps");
    await app.press("role:button[Next Step]");
    await app.waitFor("Approval");
  });

  test("Data Display components: DataTable, Tag, and Collapse", async () => {
    const app = await open("./App.tsx", DESKTOP);

    await app.press("id:nav-data-table");
    await app.waitFor("HK Treasury Main");

    await app.press("id:nav-tag");
    await app.press("label:Remove Treasury");
    await app.waitFor("Restore tags");

    await app.press("id:nav-collapse");
    await app.press("Keyboard & Focus Contract");
    await app.waitFor(
      "Every interactive control wraps its nsh/base primitive to preserve native keyboard focus rings, accessible roles, and overlay focus restoration.",
    );
  });

  test("Feedback components: Dialog, AlertDialog, Drawer, Popover, Popconfirm, and Progress", async () => {
    const app = await open("./App.tsx", DESKTOP);

    await app.press("id:nav-dialog");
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

    // Drawer page
    await app.press("id:nav-drawer");
    await app.press("role:button[Open Drawer]");
    await app.waitFor("Inspector Drawer");
    await app.press("role:button[Apply]");
    await app.waitFor("Inspector Drawer", { state: "gone" });

    // Popover page
    await app.press("id:nav-popover");
    await app.press("role:button[Open Popover]");
    await app.waitFor("Quick Summary");
    await app.press("role:button[Ping Toast]");
    await app.waitFor("Popover action triggered");

    // Popconfirm page
    await app.press("id:nav-popconfirm");
    await app.press("id:page-body >> role:button[Popconfirm]");
    await app.waitFor("Remove cached bundle?");
    await app.press("role:button[Remove]");
    await app.waitFor("Popconfirm: Removed cached bundle");

    // Progress page
    await app.press("id:nav-progress");
    await app.press("role:button[+15%]");
    await app.waitFor("83%");
  });

  test("Desktop Kit: CommandPalette jump to Tree and ContextMenu", async () => {
    const app = await open("./App.tsx", DESKTOP);

    // Open CommandPalette, filter for Tree, and jump directly to it
    await app.press("label:Open command palette");
    await app.waitFor("Sail Command");
    await app.type("Type a command or search…", "Tree");
    await app.press("label:Command palette >> Tree");
    await app.waitFor("Sail Command", { state: "gone" });
    await app.waitFor("Hierarchical Tree");

    await app.press("DatePicker.tsx");
    await app.waitFor("Selected node: DatePicker.tsx");

    // Switch to ContextMenu and trigger right-click menu
    await app.press("id:nav-context-menu");
    await app.rightClick("Right-click anywhere inside this region to run contextual file commands.");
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

  test("Web: mounts and navigates individual components without desktop window APIs", async () => {
    const app = await open("./App.tsx", { platform: "web", width: 1200, height: 800 });
    await app.waitFor("Button Variants");
    await app.press("id:nav-icon");
    await app.waitFor("Sail Official Icons (56/56)");
    await app.type("label:Search Sail icons", "zoom");
    await app.waitFor("Sail Official Icons (2/56)");
    await app.waitFor("zoom-in");
    await app.waitFor("zoom-out");
  });

  test("API Documentation: switches to API tab, copies import, filters props/events, and covers foundations", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.waitFor("Button Variants");

    // Open API tab for Button
    await app.press("id:doc-tab-api");
    await app.waitFor("Import & Quick Usage");
    await app.waitFor("ButtonProps");
    await app.waitFor("IconButtonProps");
    await app.waitFor("Exported Types");

    // Copy import statement to clipboard
    await app.press("label:Copy import statement");
    await app.waitFor("Copied import statement");
    expect(app.clipboard()).toContain("Button");
    expect(app.clipboard()).toContain("sail-nsh");

    // Filter to Events only
    await app.press("label:Events");
    await app.waitFor("onPress");

    // Search unmatched property and reset
    await app.type("label:Filter API properties", "zzz_nonexistent");
    await app.waitFor("No matching API properties");
    await app.press("role:button[Reset API filter]");
    await app.waitFor("ButtonProps");

    // Foundation API docs (Color & Tokens)
    await app.press("id:nav-color-tokens");
    await app.waitFor("Semantic Color Roles (theme.json)");
    await app.waitFor("Methods & Helpers");

    // Return to Examples tab
    await app.press("id:doc-tab-examples");
    await app.waitFor("Semantic Color Tokens");
  });

  test("Dual-Platform Preview: toggles Mobile preview frame and adapts Select to bottom sheet", async () => {
    const app = await open("./App.tsx", DESKTOP);
    await app.waitFor("Button Variants");

    // Switch to Mobile preview mode
    await app.press("label:Mobile");
    await app.waitFor("Mobile Preview · 390pt");
    await app.waitFor("Touch Density ≥44pt");

    // Adaptive Select works in mobile sheet presentation
    await app.press("id:nav-select");
    await app.waitFor("Grouped & Searchable Select");
    await app.press("label:Primary Region");
    await app.waitFor("Singapore (SIN)");
    await app.press("Singapore (SIN)");
    await app.waitFor("Selected: primary=sg · failover=none");

    // Switch back to Desktop preview
    await app.press("label:Desktop");
    await app.waitFor("Mobile Preview · 390pt", { state: "gone" });
  });

  test("Mobile Kit: NavBar, TabBar, Cell, Popup, ActionSheet, NoticeBar, Picker, Stepper, List, and Grid", async () => {
    const app = await open("./App.tsx", DESKTOP);

    // NavBar
    await app.press("id:nav-nav-bar");
    await app.waitFor("Current stack level: 1");
    await app.press("role:button[Next]");
    await app.waitFor("Current stack level: 2");
    await app.press("label:Back");
    await app.waitFor("Current stack level: 1");

    // TabBar
    await app.press("id:nav-tab-bar");
    await app.waitFor("Active mobile tab: home");
    await app.press("role:tab[Alerts]");
    await app.waitFor("Active mobile tab: alerts");

    // Cell
    await app.press("id:nav-cell");
    await app.press("Trading Profile");
    await app.waitFor("Last tapped cell: Trading Profile · Biometric: On");
    await app.press("role:switch[Biometric Sign-In]");
    await app.waitFor("Last tapped cell: Trading Profile · Biometric: Off");

    // Popup & Overlay
    await app.press("id:nav-popup");
    await app.press("role:button[Open Bottom Popup]");
    await app.waitFor("Quick Deposit");
    await app.press("role:button[Confirm Deposit]");
    await app.waitFor("Deposit queued");

    await app.press("role:button[Show Scrim Overlay]");
    await app.waitFor("Verifying settlement…");
    await app.press("role:button[Dismiss]");
    await app.waitFor("Verifying settlement…", { state: "gone" });

    // ActionSheet
    await app.press("id:nav-action-sheet");
    await app.press("role:button[Open ActionSheet]");
    await app.waitFor("Watchlist Actions");
    await app.press("role:button[Share Report]");
    await app.waitFor("Result: Share Report");

    // NoticeBar
    await app.press("id:nav-notice-bar");
    await app.press("label:Dismiss notice");
    await app.waitFor("role:button[Restore]");
    await app.press("role:button[Details]");
    await app.waitFor("Notice actions triggered: 1");

    // Picker
    await app.press("id:nav-picker");
    await app.press("Settlement Preference");
    await app.waitFor("Currency");
    await app.press("role:button[USD]");
    await app.press("role:button[T+2]");
    await app.press("role:button[Confirm]");
    await app.waitFor("Confirmed selection: USD / T+2");

    // Stepper
    await app.press("id:nav-stepper");
    await app.press("label:Increase >> nth=0");
    await app.waitFor("Lots: 3 · Allocation: 50%");

    // VirtualList
    await app.press("id:nav-virtual-list");
    await app.waitFor("Settlement batch #1040");
    await app.press("Settlement batch #1040");
    await app.waitFor("Selected item: Settlement batch #1040");

    // Grid
    await app.press("id:nav-grid");
    await app.press("role:button[FX Convert]");
    await app.waitFor("Last selected tile: FX Convert");
  });

  test("Mobile Viewport: collapses sidebar into drawer and stacks API docs cleanly on phone width", async () => {
    const app = await open("./App.tsx", { platform: "ios", width: 390, height: 844 });
    await app.waitFor("Button Variants");
    await app.waitFor("id:mobile-nav-trigger");

    // Open mobile navigation drawer, filter, and switch to TabBar
    await app.press("id:mobile-nav-trigger");
    await app.waitFor("label:Filter components");
    await app.type("label:Filter components", "TabBar");
    await app.waitFor("1/61");
    await app.press("id:nav-tab-bar");
    await app.waitFor("Bottom TabBar");

    // Open stacked mobile API view
    await app.press("id:doc-tab-api");
    await app.waitFor("TabBarProps");
    await app.waitFor("Import & Quick Usage");
  });
});
