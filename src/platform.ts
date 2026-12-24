import { platform, signal, windowSize } from "nsh";
import { Haptics, isAvailable as isMobileNative } from "nsh/mobile";
import type { MenuPresentation } from "nsh/base";

/** Active visual and interaction idiom for Sail NSH adaptive components. */
export type PlatformMode = "desktop" | "mobile";

/** Viewport width threshold below which desktop/web shells switch to compact mobile layout. */
export const COMPACT_BREAKPOINT = 768;

const platformOverride = signal<PlatformMode | null>(null);

/**
 * Whether the current viewport is a phone or narrow window (`< 768pt`, reactive).
 * Use this for responsive shell layout (drawer navigation, stacked API cards, mobile header).
 */
export function isCompactViewport(): boolean {
  if (!platform.desktop) return true;
  const w = windowSize().width;
  return w > 0 && w < COMPACT_BREAKPOINT;
}

/**
 * Returns the explicit platform preview override, or `null` when following
 * NSH's native `platform.desktop` detection.
 */
export function uiPlatformOverride(): PlatformMode | null {
  return platformOverride();
}

/**
 * Active Sail NSH platform mode (reactive).
 * Automatically resolves to `"desktop"` on macOS/Windows/Linux/Desktop Web and
 * `"mobile"` on iOS/Android/Mobile Web unless explicitly overridden for previewing.
 */
export function uiPlatform(): PlatformMode {
  return platformOverride() ?? (isCompactViewport() ? "mobile" : "desktop");
}

/** Whether adaptive Sail controls should render in mobile touch density (reactive). */
export function isMobileUI(): boolean {
  return uiPlatform() === "mobile";
}

/** Whether adaptive Sail controls should render in desktop pointer density (reactive). */
export function isDesktopUI(): boolean {
  return uiPlatform() === "desktop";
}

/**
 * Overrides the active UI platform mode (primarily for dual-platform documentation
 * previews). Pass `null` to restore native `platform.desktop` detection.
 */
export function setUIPlatformOverride(mode: PlatformMode | null) {
  platformOverride.set(mode);
}

/**
 * Resolves `nsh/base` overlay presentation (`"popover"` on desktop, `"sheet"` on mobile)
 * while respecting an explicit caller override.
 */
export function adaptivePresentation(explicit?: MenuPresentation): MenuPresentation {
  if (explicit && explicit !== "auto") return explicit;
  return isMobileUI() ? "sheet" : "popover";
}

/** Plays a subtle selection haptic on native iOS/Android; safe no-op on desktop/web. */
export function triggerSelectionHaptic() {
  if (isMobileNative) {
    Haptics.selection();
  }
}

/** Plays a native impact haptic on iOS/Android; safe no-op on desktop/web. */
export function triggerImpactHaptic(style: "light" | "medium" | "heavy" = "light") {
  if (isMobileNative) {
    Haptics.impact(style);
  }
}
