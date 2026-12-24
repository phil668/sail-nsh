# Sail NSH (`sail-nsh`)

Dual-platform (**Desktop + Mobile**) [Native Shell (NSH)](https://nsh.dev) component library aligned with **Sail Design for Web** and **Sail Design for Mobile**, built on `nsh/base`, `nsh/mobile`, and semantic light/dark tokens.

- **61 documented components & foundations** across General, Form & Input, Navigation, Data Display, Feedback & Overlays, Desktop Kit, and Mobile Kit
- **Single semantic API, native platform idioms**: automatically adapts control heights (`24/32/40pt` desktop ↔ `36/44/48pt` mobile), overlays (`Select` / `Menu` / `DatePicker` popover ↔ bottom sheet), `Drawer` edge, `Toast` placement, and iOS/Android `Haptics`
- **Pure TSX nshm**: zero Rust build requirement for consumers, full TypeScript checking via `nsh check`, compatible with NSH OTA updates

---

## Installation

Install `sail-nsh` into any NSH app using `nsh add`:

```sh
# From GitHub (recommended — resolves the latest version tag)
nsh add github:phil668/sail-nsh

# Or pin a version range
nsh add github:phil668/sail-nsh@^1.0

# Or develop against a local checkout
nsh add --path ../sail-nsh
```

### Theme Setup

`sail-nsh` consumes Sail semantic color and radius tokens from `theme.json`. Copy [`theme.json`](./theme.json) into your app and reference it in your `nsh.json`:

```json
{
  "name": "My Sail App",
  "id": "com.example.my-sail-app",
  "version": "1.0.0",
  "theme": "theme.json",
  "appearance": "system",
  "dependencies": {
    "sail-nsh": { "github": "phil668/sail-nsh", "version": "^1.0.0" }
  }
}
```

---

## Quick Start

```tsx
import { mount, signal, View } from "nsh";
import { Window } from "nsh/desktop";
import { Button, Card, Input, toast, ToastViewport } from "sail-nsh";

function App() {
  const name = signal("");

  return (
    <View class="flex-1 bg-background p-6">
      <Card title="Welcome to Sail NSH" subtitle="Works on macOS, Windows, Linux, Web, iOS & Android">
        <View class="gap-4">
          <Input
            value={name()}
            onChange={({ value }) => name.set(value)}
            placeholder="Enter workspace name"
            clearable
          />
          <Button
            variant="primary"
            label="Create Workspace"
            onPress={() => toast.success("Created", name() || "Untitled")}
          />
        </View>
      </Card>
      <ToastViewport />
    </View>
  );
}

mount(() => (
  <Window id="main" title="My Sail App" defaultSize={{ width: 1000, height: 700 }}>
    <App />
  </Window>
));
```

---

## Package Exports

| Specifier | Contents |
| --- | --- |
| `"sail-nsh"` | All 60+ components, Desktop Kit, Mobile Kit, `toast`, `confirmAction`, icons, motion, and platform helpers |
| `"sail-nsh/icons"` | `Icon`, `iconDataUri`, `SAIL_ICON_LIST`, `IconName`, `IconSize`, `IconTone` |
| `"sail-nsh/motion"` | `motionDuration`, `motionEasing`, `controlPressMotion`, `colorMotion`, `sailPopupSurface`, `sailFocusRing` |
| `"sail-nsh/platform"` | `uiPlatform`, `isMobileUI`, `isDesktopUI`, `isCompactViewport`, `adaptivePresentation`, `triggerSelectionHaptic` |

---

## Interactive Documentation & Showcase (`docs/`)

The `docs/` directory is a standalone NSH app that consumes the root `sail-nsh` nshm via `nsh add --path ..` and provides live interactive demos, complete API docs (Props / Events / Types / copyable snippets), Light/Dark toggle, and Desktop/Mobile responsive preview:

```sh
# Typecheck, bundle, and run headless tests
nsh check docs
nsh build docs
nsh test docs

# Launch interactive docs on desktop or web
nsh run docs
nsh run docs --target web

# Launch on paired iOS or connected Android device
./scripts/run-ios.sh
./scripts/run-android.sh
```

To regenerate `docs/src/docs/generatedApi.ts` after changing component props in `src/`:

```sh
python3 scripts/generate-api-docs.py
```

---

## Repository Structure

```text
sail-nsh/
├── nsh.json          # Standard TSX nshm manifest (`exports` map)
├── theme.json        # Official Sail light/dark semantic tokens
├── DESIGN.md         # Dual-platform design standards & motion inventory
├── src/              # Pure Sail NSH component library source
├── docs/             # Standalone showcase & API documentation app
└── scripts/          # API doc generator & physical device launch scripts
```
