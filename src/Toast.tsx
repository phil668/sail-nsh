import { signal, Text, View } from "nsh";
import {
  Button as BaseButton,
  Toast as BaseToast,
  ToastStack as BaseToastStack,
  type Anchor,
} from "nsh/base";
import { Icon, type IconName, type IconTone } from "./Icon";
import { colorMotion, motionDuration, sailFocusRing } from "./motion";
import { isMobileUI } from "./platform";

export type ToastTone = "info" | "success" | "warning" | "danger";

export interface ToastOptions {
  /** Primary message text. */
  title: string;
  /** Optional supporting detail line. */
  description?: string;
  /** Semantic severity (default: `"info"`). */
  tone?: ToastTone;
  /** Auto-dismiss delay in ms (`0` disables auto-dismiss; default: `3200`). */
  duration?: number;
  /** Optional inline action button label. */
  actionLabel?: string;
  /** Invoked when the action button is pressed. */
  onAction?: () => void;
}

interface ToastItem extends ToastOptions {
  id: number;
  tone: ToastTone;
}

const items = signal<ToastItem[]>([]);
const timers = new Map<number, ReturnType<typeof setTimeout>>();
let nextToastId = 1;

function clearToastTimer(id: number) {
  const handle = timers.get(id);
  if (handle !== undefined) {
    clearTimeout(handle);
    timers.delete(id);
  }
}

function dismissToast(id: number) {
  clearToastTimer(id);
  items.update((list) => list.filter((item) => item.id !== id));
}

function showToast(options: ToastOptions): number {
  const id = nextToastId++;
  const tone = options.tone ?? "info";
  const record: ToastItem = { ...options, id, tone };
  items.update((list) => [...list.slice(-4), record]);
  const ms = options.duration ?? 3200;
  if (ms > 0) {
    const handle = setTimeout(() => dismissToast(id), ms);
    timers.set(id, handle);
  }
  return id;
}

/**
 * Imperative Sail NSH message/toast controller (`toast.success(...)`, `toast.danger(...)`, etc.).
 * Mount `<ToastViewport />` once near your window root to display active toasts.
 */
export const toast = {
  show: showToast,
  info: (title: string, description?: string) =>
    showToast({ title, description, tone: "info" }),
  success: (title: string, description?: string) =>
    showToast({ title, description, tone: "success" }),
  warning: (title: string, description?: string) =>
    showToast({ title, description, tone: "warning" }),
  danger: (title: string, description?: string) =>
    showToast({ title, description, tone: "danger" }),
  dismiss: dismissToast,
  clear: () => {
    for (const id of Array.from(timers.keys())) clearToastTimer(id);
    items.set([]);
  },
};

function iconFor(tone: ToastTone): IconName {
  switch (tone) {
    case "info":
      return "info";
    case "success":
      return "check-circle";
    case "warning":
      return "warning-solid";
    case "danger":
      return "error-solid";
  }
}

function iconTone(tone: ToastTone): IconTone {
  switch (tone) {
    case "info":
      return "info";
    case "success":
      return "success";
    case "warning":
      return "warning";
    case "danger":
      return "destructive";
  }
}

export interface ToastViewportProps {
  /** Viewport edge anchor (defaults to `"topCenter"` on mobile and `"bottomRight"` on desktop). */
  placement?: Anchor;
}

/**
 * Sail NSH ToastStack viewport wrapping `nsh/base` `ToastStack` + `Toast`.
 */
export function ToastViewport(props: ToastViewportProps) {
  return (
    <BaseToastStack
      placement={props.placement ?? (isMobileUI() ? "topCenter" : "bottomRight")}
      motion={{
        duration: motionDuration.base,
        exitDuration: motionDuration.fast,
        expandedGap: 8,
      }}
      class="p-4"
    >
      <Each of={items()} key={(t) => t.id}>
        {(item) => (
          <BaseToast
            accessibilityLabel={item().title}
            onDismissRequest={() => dismissToast(item().id)}
            startingClass="opacity-0 translate-y-2 scale-95 motion-reduce:translate-y-0 motion-reduce:scale-100"
            endingClass="opacity-0 translate-x-4 motion-reduce:translate-x-0"
            class="w-80 flex-row items-start gap-2.5 rounded-(--radius) border border-border-subtle bg-popover px-4 py-3 shadow-md transition-all duration-200 ease-out motion-reduce:transition-none"
          >
            <View class="pt-0.5">
              <Icon name={iconFor(item().tone)} size="md" tone={iconTone(item().tone)} />
            </View>
            <View class="flex-1 gap-0.5">
              <Text class="text-sm leading-5 font-medium text-popover-foreground">
                {item().title}
              </Text>
              <If when={item().description !== undefined}>
                <Text class="text-xs leading-4 text-text-secondary">{item().description}</Text>
              </If>
            </View>
            <If when={item().actionLabel !== undefined}>
              <BaseButton
                onPress={() => {
                  item().onAction?.();
                  dismissToast(item().id);
                }}
                class={`rounded-(--radius-micro) px-2 py-1 hover:bg-surface-hover ${colorMotion} ${sailFocusRing}`}
              >
                <Text class="text-xs leading-4 font-medium text-primary">
                  {item().actionLabel}
                </Text>
              </BaseButton>
            </If>
            <BaseButton
              accessibilityLabel="Dismiss notification"
              onPress={() => dismissToast(item().id)}
              class={`size-5 items-center justify-center rounded-(--radius-micro) hover:bg-surface-hover ${colorMotion} ${sailFocusRing}`}
            >
              <Icon name="close" size="xs" tone="tertiary" />
            </BaseButton>
          </BaseToast>
        )}
      </Each>
    </BaseToastStack>
  );
}
