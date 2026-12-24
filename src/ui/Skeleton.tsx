import { View } from "nsh";

export interface SkeletonProps {
  /** Shape geometry (`rect` uses `--radius`, `circle` uses `--radius-full`). */
  shape?: "rect" | "circle";
  /** Disable pulse animation (also automatically pauses under reduced motion). */
  animated?: boolean;
  /** Layout classes setting width and height (e.g. `"h-4 w-48"`). */
  class?: string;
}

/**
 * Sail NSH Skeleton placeholder block for content-preserving loading states.
 */
export function Skeleton(props: SkeletonProps) {
  const animated = () => props.animated ?? true;
  const shape = () => props.shape ?? "rect";

  return (
    <View
      accessibilityElementsHidden
      class={`bg-surface-active ${
        shape() === "circle" ? "rounded-(--radius-full)" : "rounded-(--radius)"
      } ${animated() ? "animate-pulse motion-reduce:animate-none" : ""} ${props.class ?? "h-4 w-full"}`}
    />
  );
}

export interface SkeletonTextProps {
  /** Number of placeholder lines (default: `3`). */
  lines?: number;
  /** Layout classes from caller. */
  class?: string;
}

/** Multi-line text skeleton with a realistic shortened trailing line. */
export function SkeletonText(props: SkeletonTextProps) {
  const count = () => Math.max(1, props.lines ?? 3);
  const rows = () => Array.from({ length: count() }, (_, i) => i);

  return (
    <View class={`w-full gap-2 ${props.class ?? ""}`}>
      <Each of={rows()} key={(i) => i}>
        {(i) => (
          <Skeleton class={`h-3.5 ${i() === count() - 1 && count() > 1 ? "w-2/3" : "w-full"}`} />
        )}
      </Each>
    </View>
  );
}
