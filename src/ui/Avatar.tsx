import { Text, type ImageAsset, type JSX } from "nsh";
import { Avatar as BaseAvatar, AvatarGroup as BaseAvatarGroup } from "nsh/base";

export type AvatarSize = "sm" | "md" | "lg" | "xl";
export type AvatarShape = "circle" | "square";

export interface AvatarProps {
  /** Image source URL or imported asset. */
  src?: string | ImageAsset;
  /** User name used for initials fallback and accessibility label. */
  name?: string;
  /** Size tier aligned with Sail tokens (`sm` 24pt, `md` 32pt default, `lg` 40pt, `xl` 64pt). */
  size?: AvatarSize;
  /** Corner geometry (`circle` default or `square`). */
  shape?: AvatarShape;
  /** Accessible name override. */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
}

const AVATAR_BOX: Record<AvatarSize, string> = {
  sm: "size-6",
  md: "size-8",
  lg: "size-10",
  xl: "size-16",
};

const AVATAR_TEXT: Record<AvatarSize, string> = {
  sm: "text-xs leading-4 font-medium",
  md: "text-sm leading-5 font-medium",
  lg: "text-base leading-6 font-medium",
  xl: "text-xl leading-7 font-semibold",
};

function initialsFrom(name?: string): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Sail NSH Avatar wrapping `nsh/base` `Avatar`.
 */
export function Avatar(props: AvatarProps) {
  const size = () => props.size ?? "md";
  const shape = () => props.shape ?? "circle";
  const radius = () => (shape() === "square" ? "rounded-(--radius)" : "rounded-(--radius-full)");

  return (
    <BaseAvatar
      src={props.src}
      name={props.name}
      accessibilityLabel={props.accessibilityLabel ?? props.name}
      class={`overflow-hidden border-2 border-card bg-surface-active ${AVATAR_BOX[size()]} ${radius()} ${
        props.class ?? ""
      }`}
      imageClass={`size-full ${radius()}`}
      fallbackClass={`size-full items-center justify-center bg-surface-active ${radius()}`}
      fallback={
        <Text class={`${AVATAR_TEXT[size()]} text-text-secondary`}>{initialsFrom(props.name)}</Text>
      }
    />
  );
}

export interface AvatarGroupProps {
  /** Maximum avatars shown before overflow pill. */
  limit?: number;
  /** Total count override when backed by a larger collection. */
  total?: number;
  /** Custom overflow text (auto-computed as `+{total - limit}` when `total` and `limit` are set). */
  overflowLabel?: string;
  /** Accessible group label. */
  accessibilityLabel?: string;
  /** Avatar children. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
}

/**
 * Sail NSH AvatarGroup wrapping `nsh/base` `AvatarGroup`.
 */
export function AvatarGroup(props: AvatarGroupProps) {
  const overflowText = () => {
    if (props.overflowLabel !== undefined) return props.overflowLabel;
    if (props.total !== undefined && props.limit !== undefined && props.total > props.limit) {
      return `+${props.total - props.limit}`;
    }
    return "+";
  };

  return (
    <BaseAvatarGroup
      limit={props.limit}
      total={props.total}
      accessibilityLabel={props.accessibilityLabel}
      class={`flex-row items-center -space-x-1.5 ${props.class ?? ""}`}
      overflowClass="size-8 items-center justify-center rounded-(--radius-full) border-2 border-card bg-surface-subtle"
      overflow={
        <Text class="text-xs leading-4 font-medium text-text-secondary tabular-nums">
          {overflowText()}
        </Text>
      }
    >
      {props.children}
    </BaseAvatarGroup>
  );
}
