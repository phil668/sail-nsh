# Sail NSH Design System (`DESIGN.md`)

Desktop-first Native Shell (NSH) component library aligned with **Sail Design for Web** (`Figma: Sail-Design-for-Web`, `sail/packages/scss/tokens/web/default`) and built strictly on `nsh/base` semantics and NSH Design & Coding Guides.

## 1. Targets & Density

- **Primary targets**: Desktop (`macos`, `windows`, `linux`) and desktop `web`.
- **Control size scale** (shared across `Button`, `IconButton`, `Input`, `InputNumber`, `Select`):
  - `sm`: height `24pt` (`min-h-6`), `text-xs`, horizontal padding `8pt` (`px-2`), icon `14pt`
  - `md` (default): height `32pt` (`min-h-8`), `text-sm`, horizontal padding `12pt` (`px-3`), icon `16pt`
  - `lg`: height `40pt` (`min-h-10`), `text-base`, horizontal padding `16pt` (`px-4`), icon `18pt`
- **Radii** (defined in `theme.json`):
  - `--radius-micro`: `2pt` (`0.125rem`) — square tags, compact chips
  - `--radius`: `4pt` (`0.25rem`) — controls, inputs, cards, popups, dialogs (Sail `shape-tiny`)
  - `--radius-lg`: `8pt` (`0.5rem`) — large containers and sheets (Sail `shape-base`)
  - `--radius-full`: `999px` — pills, switches, radios, avatars, round buttons

## 2. Semantic Color Tokens (`theme.json`)

All component and page colors consume semantic tokens from `theme.json`; raw hex/RGB values and Tailwind palette classes (`bg-red-500`, `bg-zinc-100`) are prohibited outside `theme.json`.

- **Brand**: `primary` (`#b6002a` light / `#e02447` dark), `primary-hover`, `primary-active`, `primary-light`, `primary-foreground`
- **Surfaces**: `background`, `card`, `popover`, `sidebar`, `surface-subtle`, `surface-hover`, `surface-active`, `muted`, `accent`
- **Text**: `foreground`, `text-secondary`, `text-tertiary`, `text-disabled`, `muted-foreground`
- **Borders & Focus**: `border`, `border-strong`, `border-subtle`, `input`, `ring`
- **Status**: `success` (`#03bdc4`), `warning` (`#ea6101`), `destructive` (`#ee3738`), `info` (`#9f539b`), `neutral` (`#75828b`) with `-hover`, `-active`, `-light`, `-foreground` pairs

## 3. Architecture & `ui` Layer Contract

- Every reusable control lives in `src/ui/` and wraps its `nsh/base` counterpart (`Button`, `Link`, `Input`, `NumberInput`, `Checkbox`, `RadioGroup`/`Radio`, `Switch`, `Select`, `Tabs`/`Tab`, `Menu`/`MenuItem`/`Submenu`, `Dialog`/`AlertDialog`, `Sheet`, `Popover`, `Tooltip`, `ToastStack`/`Toast`, `Avatar`/`AvatarGroup`, `DataTable`, `ToggleGroup`/`Toggle`).
- Icons come solely from `src/ui/Icon.tsx` (unified 24x24 Lucide-style SVG templates tinted via reactive `token(...)`). No text glyphs (`▾`, `›`, `✕`, `✓`) or emoji are used as GUI icons.
- Feature pages (`App.tsx`, `pages/`) import only from `src/ui/` and `nsh` layout primitives; they never import controls directly from `nsh/base`.

## 4. Motion Tokens (`src/ui/motion.ts`)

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
| Sidebar category selection | Transition (`transition-colors`) | `instant` (`120ms`), `ease-out` | Instant |
| Theme switch (Light / Dark) | Native NSH token restyle (`setColorScheme`) | Native single-commit token update | Instant |
