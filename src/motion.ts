/**
 * Sail NSH motion tokens and shared surface/control transition classes.
 * All motion respects `motion-reduce:` and NSH's `reduceMotion()` setting.
 */

export const motionDuration = {
  instant: 120,
  fast: 180,
  base: 240,
  slow: 360,
  slower: 500,
} as const;

export const motionEasing = {
  enter: "ease-out",
  exit: "ease-in",
  move: "ease-in-out",
  softSettle: "cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

export const motionScale = {
  press: 0.97,
  pressIcon: 0.95,
  popupEnter: 0.96,
} as const;

export const motionDistance = {
  label: 4,
  popup: 6,
  dialog: 10,
} as const;

/** Shared tactile feedback for buttons (hover wash + press scale, reduced-motion safe). */
export const controlPressMotion =
  "transition-all duration-150 ease-out active:scale-[0.97] disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100";

/** Stronger tactile press for square icon buttons. */
export const iconPressMotion =
  "transition-all duration-150 ease-out active:scale-[0.95] disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100";

/** Subtle color/border transition for inputs, rows, links, and selection items. */
export const colorMotion =
  "transition-colors duration-150 ease-out motion-reduce:transition-none";

/** Unified Sail popup surface shared by Menu, Select, Popover, and Dropdown. */
export const sailPopupSurface =
  "rounded-(--radius) border border-border-subtle bg-popover shadow-md transition-all duration-150 ease-out motion-reduce:transition-none";

/** Shared starting state for anchored popups growing near their trigger. */
export const sailPopupStarting =
  "opacity-0 scale-95 -translate-y-1 motion-reduce:scale-100 motion-reduce:translate-y-0";

/** Shared ending state for anchored popups leaving smoothly. */
export const sailPopupEnding =
  "opacity-0 scale-95 -translate-y-1 motion-reduce:scale-100 motion-reduce:translate-y-0";

/** Shared focus-visible ring sitting outside the border. */
export const sailFocusRing =
  "focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2";
