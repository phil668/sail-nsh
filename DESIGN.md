# Sail NSH Design System (`DESIGN.md`)

Unified **Desktop + Mobile** Native Shell (NSH) component library aligned with **Sail Design for Web** (`Figma: Sail-Design-for-Web`) and **Sail Design for Mobile** (`Figma: [New] Sail-Design-for-Mobile`), built strictly on `nsh/base` / `nsh/mobile` / `nsh/desktop` semantics and NSH Design & Coding Guides.

## 1. Targets & Adaptive Density (`src/platform.ts`)

- **Supported targets**:
  - **Desktop & Desktop Web** (`macos`, `windows`, `linux`, desktop `web`): compact pointer density, hover/focus-visible feedback, keyboard shortcuts, anchored popovers, resizable panes, context menus.
  - **Mobile** (`ios`, `android`, mobile `web`): touch-first density (≥ `44pt` iOS / `48dp` Android touch targets), `16pt` readable body text, native `Haptics`, bottom `Sheet` overlays, `NavBar` / `TabBar` navigation.
- **Control size scale** (shared across `Button`, `IconButton`, `Input`, `Select`, `DatePicker`):
  - **Desktop**: `sm` `24pt` (`min-h-6`), `md` `32pt` (`min-h-8`), `lg` `40pt` (`min-h-10`)
  - **Mobile**: `sm` `36pt` (`min-h-9`), `md` `44pt` (`min-h-11`), `lg` `48pt` (`min-h-12`)
- **Overlay adaptation**: `Select`, `Menu`, `DatePicker`, and `Drawer` automatically adapt between anchored popovers / trailing drawers on desktop and bottom sheets with scrim backdrop + swipe-to-dismiss on mobile (`adaptivePresentation()`).
- **Radii** (defined in `theme.json`):
  - `--radius-micro`: `2pt` (`0.125rem`) — square tags, compact chips
  - `--radius`: `4pt` (`0.25rem`) — controls, inputs, cards, popups, dialogs (Sail `shape-tiny`)
  - `--radius-lg`: `8pt` (`0.5rem`) — large containers, mobile sheets, mobile dialogs (Sail `shape-base`)
  - `--radius-full`: `999px` — pills, switches, radios, avatars, round buttons

## 2. Semantic Color Tokens (`theme.json`)

All component and page colors consume semantic tokens from `theme.json`; raw hex/RGB values and Tailwind palette classes (`bg-red-500`, `bg-zinc-100`) are prohibited outside `theme.json`.

- **Brand**: `primary` (`#b6002a` light / `#e02447` dark), `primary-hover`, `primary-active`, `primary-light`, `primary-foreground`
- **Surfaces**: `background`, `card`, `popover`, `sidebar`, `surface-subtle`, `surface-hover`, `surface-active`, `muted`, `accent`
- **Text**: `foreground`, `text-secondary`, `text-tertiary`, `text-disabled`, `muted-foreground`
- **Borders & Focus**: `border`, `border-strong`, `border-subtle`, `input`, `ring`
- **Status**: `success` (`#03bdc4`), `warning` (`#ea6101`), `destructive` (`#ee3738`), `info` (`#9f539b`), `neutral` (`#75828b`) with `-hover`, `-active`, `-light`, `-foreground` pairs

## 3. Architecture & `ui` Layer Contract

- Every reusable control lives in `src/` (exported via `nsh.json` as `"sail-nsh"`) and wraps its `nsh/base` / `nsh/mobile` counterpart (`Button`, `Link`, `Input`, `NumberInput`, `Checkbox`, `RadioGroup`/`Radio`, `Switch`, `Select`, `Tabs`/`Tab`, `Menu`/`MenuItem`/`Submenu`, `Dialog`/`AlertDialog`, `Sheet`, `Popover`, `Tooltip`, `ToastStack`/`Toast`, `Avatar`/`AvatarGroup`, `DataTable`, `ToggleGroup`/`Toggle`, `TabBar`, `List`).
- Icons come solely from `src/Icon.tsx` backed by Sail Design for Web's official 56-icon SVG set (`src/sailIcons.ts`, `@sail/ui-web@1.11.0`, Figma `Sail-Design-for-Web`) tinted via reactive `token(...)`. No text glyphs (`▾`, `›`, `✕`, `✓`) or emoji are used as GUI icons.
- Consumer apps (`docs/App.tsx`, `docs/src/pages/`) import only from `"sail-nsh"` and `nsh` layout primitives; they never import controls directly from `nsh/base`.

## 4. Motion Tokens (`src/motion.ts`)

| Token | Value | Use |
| --- | --- | --- |
| `instant` | `120ms` | Hover wash, border & color changes |
| `fast` | `180ms` | Press scale (`0.97` / `0.95`), switch thumb slide, checkbox/radio check |
| `base` | `240ms` | Sliding tab indicator, menu/popover exit, drawer transition |
| `slow` | `360ms` | Dialog/popover reveal, toast entrance |
| Easing | `ease-out` entering, `ease-in-out` sliding, `ease-in` exiting, `cubic-bezier(0.22, 1, 0.36, 1)` press settle |

## 5. Motion Inventory (Component Library & Showcase)

| State Change | Tool | Tokens | Reduced Motion (`motion-reduce:`) |
| --- | --- | --- | --- |
| Button / IconButton hover & press | CSS/NSH transition (`transition-all`, `hover:`, `active:`) | Hover wash `instant` (`120ms`), press scale `0.97` (`IconButton` `0.95`) `fast` (`180ms`) | Instant color change; `scale-100` |
| Link / Breadcrumb hover | Transition (`transition-colors`) | `instant` (`120ms`), `ease-out` | Instant color change |
| Input / Textarea / Select focus & hover border | Transition (`transition-colors`) | `instant` (`120ms`), `ease-out` | Instant |
| Switch track & thumb toggle | Transition (`transition-colors`, `transition-transform`) | `fast` (`180ms`), `ease-in-out` | Instant position & color |
| Checkbox / Radio indicator toggle | Transition (`transition-all`) | `fast` (`180ms`), `ease-out` | Instant |
| Tabs active indicator | `nsh/base` `Tabs` native `indicatorClass` | `base` (`240ms`), `ease-in-out` | Instant jump |
| Menu / Dropdown / Select / DatePicker / Popover popup | `popupStartingClass` / `popupEndingClass` + `transition-all` | Enter `fast` (`180ms`, `opacity-0 scale-95 -translate-y-1`), exit `instant` (`120ms`) | Instant appear/disappear (`scale-100 translate-y-0`) |
| Tooltip show / hide | `startingClass` / `endingClass` + `transition-all` | `instant` (`120ms`), `opacity-0 scale-95` | Instant |
| Dialog open / close | `nsh/base` `Dialog` `animation="fade"` | Built-in fade transition | Reduced/instant via system `reduceMotion()` |
| Drawer (`Sheet`) open / close | `nsh/base` `Sheet` native edge slide | Edge sheet animation | Reduced/instant via system `reduceMotion()` |
| Toast / Message stack | `nsh/base` `ToastStack` `motion` + `Toast` `startingClass` / `endingClass` | `duration: 240`, `exitDuration: 180`, slide + fade | Instant |
| Collapse / Accordion expand & chevron | `AccordionPanel reveal` native spring + `group-aria-expanded:rotate-90` | Critically damped spring + `200ms` chevron rotation | Instant open/close & rotation |
| Pagination & Steps state transitions | `controlPressMotion` & `colorMotion` | Hover `120ms`, press `0.97` `150ms`, connector color `150ms` | Instant (`scale-100`) |
| Progress / Skeleton / Loading overlay | `transition-all` (`200ms`), `animate-pulse`, `animate-spin` | Smooth fill advance, gentle skeleton pulse, brand spinner | Instant progress width; static skeleton & spinner |
| Popconfirm / CheckTag / TimePicker | `sailPopupStarting` / `sailPopupEnding`, `controlPressMotion`, `colorMotion` | Enter `150ms`, press `0.97`, focus segment highlight `150ms` | Instant (`scale-100`, no translate) |
| CommandPalette / ContextMenu / Tree / SplitPane / Slider | `Dialog` fade, `sailPopupStarting`, `Tree reveal` spring, 1:1 UI-thread drag | Native spring expand & 1:1 drag follow; hover wash `150ms` | Instant open/close & expand |
| Loading spinner | `animationName: "spin"` (`animate-spin`) | `1000ms`, linear infinite | Static indicator (`motion-reduce:animate-none`) |
| Sidebar component navigation (`NavItem`) | Transition (`transition-colors`) on background wash, leading brand bar & text | `instant` (`120ms`), `ease-out`; row deepens on press without scaling | Instant |
| Sidebar component filter (`Input`) | Immediate reactive list filter with border focus transition (`transition-colors`) | `instant` (`120ms`), `ease-out` | Instant |
| Theme switch (Light / Dark) | Native NSH token restyle (`setColorScheme`) | Native single-commit token update | Instant |
| Platform mode switch (Desktop / Mobile preview) | `SegmentedControl` toggle + reactive `uiPlatform()` density update | `instant` (`120ms`) toggle wash + instant layout adapt | Instant |
| Doc page mode tabs (`Examples` / `API`) | `Tabs` native `indicatorClass` sliding bar | `base` (`240ms`), `ease-in-out` | Instant jump |
| API code snippet copy button | `controlPressMotion` + icon swap (`copy` → `check`) + `Toast` confirmation | `fast` (`180ms`) press settle; `2000ms` reset | Instant |
| Mobile `Popup` / `ActionSheet` / `Picker` sheet | `nsh/base` `Sheet` native edge slide & swipe spring + backdrop fade | Built-in native sheet spring + scrim fade | Instant appear/disappear via `reduceMotion()` |
| Mobile `Overlay` scrim | `nsh/base` `Dialog` `animation="fade"` | Built-in fade transition | Instant |
| Mobile `Cell` / `GridItem` / `List` row press | `colorMotion` background wash (`active:bg-surface-active`) without scaling | `instant` (`120ms`), `ease-out` | Instant |
| Mobile `TabBar` active tab switch | Native `nsh/mobile` `TabBar` on iOS/Android; `Tabs` indicator & tint swap in web/desktop preview | `fast` (`180ms`), `ease-out` | Instant |
| Mobile `Stepper` +/- press | `controlPressMotion` + native `Haptics.selection()` on iOS/Android | `instant` (`120ms`) wash + `0.97` press settle | Instant (`scale-100`) |
| Mobile `NoticeBar` dismiss | Conditional unmount (`<If>`) + close button `iconPressMotion` | `instant` (`120ms`) | Instant |
