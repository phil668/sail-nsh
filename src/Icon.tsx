import { Image, token, type Tokens } from "nsh";
import { SAIL_ICON_LIST, SAIL_ICON_SVGS, type SailIconName } from "./sailIcons";

export { SAIL_ICON_LIST, type SailIconName };

/**
 * Supplemental desktop-shell utility icons not yet present in Sail Design for Web's
 * 56-icon set (theme toggle, brand emblem, spinner, file tree, external link).
 */
const DESKTOP_SUPPLEMENT_SVGS = {
  sail: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v14"/><path d="M12 3 5 17h7"/><path d="M12 6l7 11h-7"/><path d="M3 20h18"/></svg>',
  sun: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  loader: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
  copy: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none"><rect width="7" height="7" x="6.5" y="6.5" stroke="#000000" stroke-width="1.2"/><path d="M10 2L10 7L9 7L9 3L3 3L3 9L7 9L7 10L2 10L2 2L10 2Z" fill="#000000" fill-rule="evenodd"/></svg>',
  "external-link": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  inbox: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
  folder: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
  file: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
  sliders: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>',
  table: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>',
  "panel-right": '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/></svg>',
  menu: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
} as const;

export type DesktopSupplementIconName = keyof typeof DESKTOP_SUPPLEMENT_SVGS;

/** All icon names supported by `Icon`: the 56 official Sail Design for Web icons plus desktop-shell supplements. */
export type IconName = SailIconName | DesktopSupplementIconName;

const ALL_ICON_SVGS: Record<IconName, string> = {
  ...SAIL_ICON_SVGS,
  ...DESKTOP_SUPPLEMENT_SVGS,
};

/** Size tiers aligned with Sail control heights. */
export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

/** Semantic color tokens supported by Icon. */
export type IconTone =
  | "foreground"
  | "secondary"
  | "tertiary"
  | "disabled"
  | "primary"
  | "primary-foreground"
  | "destructive"
  | "success"
  | "warning"
  | "info"
  | "neutral"
  | "tooltip-foreground";

const SIZE_PX: Record<IconSize, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
};

const TONE_TOKEN: Record<IconTone, keyof Tokens> = {
  foreground: "foreground",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  disabled: "text-disabled",
  primary: "primary",
  "primary-foreground": "primary-foreground",
  destructive: "destructive",
  success: "success",
  warning: "warning",
  info: "info",
  neutral: "neutral",
  "tooltip-foreground": "tooltip-foreground",
};

const SVG_URI_CACHE = new Map<IconName, string>();

/** Builds a cached SVG data URI for a Sail vector icon template. */
export function iconDataUri(name: IconName): string {
  const cached = SVG_URI_CACHE.get(name);
  if (cached) return cached;
  const uri = `data:image/svg+xml;utf8,${encodeURIComponent(ALL_ICON_SVGS[name])}`;
  SVG_URI_CACHE.set(name, uri);
  return uri;
}

export interface IconProps {
  /** Official Sail icon name (or desktop-shell supplement). */
  name: IconName;
  /** Size tier aligned with Sail control geometry (default: `"md"`, 16pt). */
  size?: IconSize;
  /** Semantic token tone (default: `"foreground"`). */
  tone?: IconTone;
  /** Continuously spins the icon (for loading indicators; stops under reduced motion). */
  spin?: boolean;
  /** Accessible label for standalone meaningful icons; decorative icons stay hidden. */
  accessibilityLabel?: string;
  /** Optional layout classes (margin, alignment). */
  class?: string;
}

/**
 * Sail NSH SVG icon primitive backed by Sail Design for Web's official 56-icon SVG set.
 * Renders vector templates tinted reactively from theme tokens in light and dark modes.
 */
export function Icon(props: IconProps) {
  const px = () => SIZE_PX[props.size ?? "md"];
  const tint = () => {
    const key = TONE_TOKEN[props.tone ?? "foreground"];
    return token(key) as string;
  };

  return (
    <Image
      src={iconDataUri(props.name)}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityElementsHidden={!props.accessibilityLabel}
      class={`${props.spin ? "animate-spin motion-reduce:animate-none" : ""} ${props.class ?? ""}`}
      style={{
        width: px(),
        height: px(),
        tintColor: tint(),
      }}
    />
  );
}
