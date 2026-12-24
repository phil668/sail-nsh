import { type JSX } from "nsh";
import {
  ResizablePanel as BaseResizablePanel,
  ResizablePanelGroup as BaseResizablePanelGroup,
  type Axis,
} from "nsh/base";
import { colorMotion, sailFocusRing } from "./motion";

export interface SplitPaneProps {
  /** Split direction (`"horizontal"` side-by-side default, or `"vertical"` stacked). */
  axis?: Axis;
  /** Disables dragging split handles. */
  disabled?: boolean;
  /** Accessible label for the resize handle (default: `"Resize panes"`). */
  handleAccessibilityLabel?: string;
  /** `<SplitPanel>` children. */
  children?: JSX.Element;
  /** Layout classes from caller (width, height, flex). */
  class?: string;
  /** Called with the updated sizes when panes resize. */
  onResize?: (event: { sizes: number[] }) => void;
}

/**
 * Sail NSH drag-to-resize SplitPane wrapping `nsh/base` `ResizablePanelGroup`.
 */
export function SplitPane(props: SplitPaneProps) {
  const axis = () => props.axis ?? "horizontal";
  const isHorizontal = () => axis() === "horizontal";

  return (
    <BaseResizablePanelGroup
      axis={axis()}
      disabled={props.disabled}
      handleAccessibilityLabel={props.handleAccessibilityLabel ?? "Resize panes"}
      onResize={props.onResize}
      class={`w-full overflow-hidden rounded-(--radius) border border-border-subtle bg-card ${
        props.class ?? ""
      }`}
      handleClass={`${
        isHorizontal() ? "w-2 items-center justify-center" : "h-2 items-center justify-center"
      } bg-transparent hover:bg-primary/10 active:bg-primary/20 ${colorMotion} ${sailFocusRing}`}
      handleThumbClass={`${
        isHorizontal() ? "h-full w-px" : "w-full h-px"
      } bg-border group-hover:bg-primary`}
    >
      {props.children}
    </BaseResizablePanelGroup>
  );
}

export interface SplitPanelProps {
  /** Initial or controlled size in points. */
  size?: number;
  /** Minimum pane size in points. */
  minSize?: number;
  /** Maximum pane size in points. */
  maxSize?: number;
  /** Locks pane size while other panes absorb window resizes. */
  fixed?: boolean;
  /** Shows or collapses this pane (default: `true`). */
  visible?: boolean;
  /** Pane content. */
  children?: JSX.Element;
  /** Layout classes on the pane surface. */
  class?: string;
  /** Called when this pane's size changes. */
  onResize?: (event: { size: number }) => void;
}

/**
 * Sail NSH SplitPanel wrapping `nsh/base` `ResizablePanel`.
 */
export function SplitPanel(props: SplitPanelProps) {
  return (
    <BaseResizablePanel
      size={props.size}
      minSize={props.minSize}
      maxSize={props.maxSize}
      fixed={props.fixed}
      visible={props.visible}
      onResize={props.onResize}
      class={`bg-card ${props.class ?? ""}`}
    >
      {props.children}
    </BaseResizablePanel>
  );
}
