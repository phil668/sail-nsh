import { Text, View } from "nsh";
import { Button as BaseButton } from "nsh/base";
import { Icon } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export type StepStatus = "wait" | "process" | "finish" | "error";
export type StepsDirection = "horizontal" | "vertical";
export type StepsVariant = "number" | "dot";

export interface StepItem {
  /** Stable identifier for the step. */
  id: string;
  /** Step title. */
  title: string;
  /** Optional supporting description. */
  description?: string;
  /** Explicit status override (otherwise derived from `current` index). */
  status?: StepStatus;
  /** Prevents interactive switching to this step. */
  disabled?: boolean;
}

export interface StepsProps {
  /** Ordered step definitions. */
  items: StepItem[];
  /** Zero-based index of the current active step. */
  current: number;
  /** Layout axis (`"horizontal"` default or `"vertical"`). */
  direction?: StepsDirection;
  /** Indicator style (`"number"` 24pt badge default or `"dot"` 8pt marker). */
  variant?: StepsVariant;
  /** Optional status applied to the active step (e.g. `"error"`). */
  status?: StepStatus;
  /** Accessible landmark label. */
  accessibilityLabel?: string;
  /** Layout classes from caller. */
  class?: string;
  /** When supplied, steps become keyboard-focusable buttons that report the chosen index. */
  onChange?: (index: number) => void;
}

function resolveStatus(
  item: StepItem,
  index: number,
  current: number,
  activeStatus?: StepStatus,
): StepStatus {
  if (item.status) return item.status;
  if (index < current) return "finish";
  if (index === current) return activeStatus ?? "process";
  return "wait";
}

function connectorClass(status: StepStatus): string {
  if (status === "finish") return "bg-primary";
  if (status === "error") return "bg-destructive";
  return "bg-border-strong";
}

function titleClass(status: StepStatus): string {
  switch (status) {
    case "process":
      return "text-primary font-medium";
    case "error":
      return "text-destructive font-medium";
    case "finish":
      return "text-foreground font-medium";
    case "wait":
      return "text-text-secondary font-medium";
  }
}

function descriptionClass(status: StepStatus): string {
  if (status === "process" || status === "error") return "text-foreground";
  return "text-text-secondary";
}

function renderIndicator(variant: StepsVariant, status: StepStatus, stepNumber: number) {
  if (variant === "dot") {
    const dotStyle =
      status === "process"
        ? "bg-primary border-primary"
        : status === "finish"
          ? "bg-card border-primary"
          : status === "error"
            ? "bg-destructive border-destructive"
            : "bg-card border-border-strong";
    return (
      <View class="size-6 items-center justify-center">
        <View
          class={`size-2 rounded-(--radius-full) border ${dotStyle} ${colorMotion}`}
        />
      </View>
    );
  }

  const circleStyle =
    status === "process"
      ? "bg-primary border-primary"
      : status === "finish"
        ? "bg-primary-light border-primary-light"
        : status === "error"
          ? "bg-destructive border-destructive"
          : "bg-card border-border";

  return (
    <View
      class={`size-6 items-center justify-center rounded-(--radius-full) border ${circleStyle} ${colorMotion}`}
    >
      <If when={status === "finish"}>
        <Icon name="check" size="xs" tone="primary" />
      </If>
      <If when={status === "error"}>
        <Icon name="close" size="xs" tone="primary-foreground" />
      </If>
      <If when={status === "process" || status === "wait"}>
        <Text
          class={`text-xs leading-4 font-medium tabular-nums ${
            status === "process" ? "text-primary-foreground" : "text-text-secondary"
          }`}
        >
          {String(stepNumber)}
        </Text>
      </If>
    </View>
  );
}

/**
 * Sail NSH Steps progress indicator following Sail `_comp-step-item.scss`.
 * Supports horizontal/vertical layout, numbered/dot indicators, error status,
 * and accessible interactive step selection.
 */
export function Steps(props: StepsProps) {
  const direction = () => props.direction ?? "horizontal";
  const variant = () => props.variant ?? "number";

  return (
    <View
      role="list"
      accessibilityLabel={props.accessibilityLabel ?? "Steps"}
      class={`${
        direction() === "horizontal" ? "w-full flex-row items-start" : "w-full gap-0"
      } ${props.class ?? ""}`}
    >
      <Each of={props.items} key={(item) => item.id}>
        {(item, index) => {
          const isLast = () => index() === props.items.length - 1;
          const stepStatus = () =>
            resolveStatus(item(), index(), props.current, props.status);
          const interactive = () => Boolean(props.onChange && !item().disabled);

          const horizontalStep = () => (
            <View class={`gap-1 ${isLast() ? "shrink-0" : "flex-1"}`}>
              <View class="flex-row items-center gap-2.5">
                <If
                  when={interactive()}
                  else={
                    <View
                      accessibilityState={{
                        current: stepStatus() === "process" ? "step" : undefined,
                        disabled: item().disabled,
                      }}
                      class="flex-row items-center gap-2.5"
                    >
                      {renderIndicator(variant(), stepStatus(), index() + 1)}
                      <Text class={`text-sm leading-6 ${titleClass(stepStatus())}`}>
                        {item().title}
                      </Text>
                    </View>
                  }
                >
                  <BaseButton
                    accessibilityLabel={item().title}
                    accessibilityState={{
                      current: stepStatus() === "process" ? "step" : undefined,
                    }}
                    onPress={() => props.onChange?.(index())}
                    class={`flex-row items-center gap-2.5 rounded-(--radius) px-1 py-0.5 -mx-1 hover:bg-surface-hover/60 active:bg-surface-active/60 ${colorMotion} ${sailFocusRing}`}
                  >
                    {renderIndicator(variant(), stepStatus(), index() + 1)}
                    <Text class={`text-sm leading-6 ${titleClass(stepStatus())}`}>
                      {item().title}
                    </Text>
                  </BaseButton>
                </If>
                <If when={!isLast()}>
                  <View
                    accessibilityElementsHidden
                    class={`mr-3 h-px flex-1 min-w-6 ${connectorClass(stepStatus())} ${colorMotion}`}
                  />
                </If>
              </View>
              <If when={item().description !== undefined}>
                <Text class={`pl-8 pr-4 text-xs leading-4 ${descriptionClass(stepStatus())}`}>
                  {item().description}
                </Text>
              </If>
            </View>
          );

          return (
            <If
              when={direction() === "horizontal"}
              else={
                <View class="flex-row items-stretch gap-3">
                  <View class="items-center">
                    {renderIndicator(variant(), stepStatus(), index() + 1)}
                    <If when={!isLast()}>
                      <View
                        accessibilityElementsHidden
                        class={`my-1.5 w-px flex-1 min-h-6 ${connectorClass(stepStatus())} ${colorMotion}`}
                      />
                    </If>
                  </View>
                  <View class={`flex-1 ${isLast() ? "pb-0" : "pb-6"}`}>
                    <If
                      when={interactive()}
                      else={
                        <View
                          accessibilityState={{
                            current: stepStatus() === "process" ? "step" : undefined,
                            disabled: item().disabled,
                          }}
                          class="gap-1"
                        >
                          <Text class={`text-sm leading-6 ${titleClass(stepStatus())}`}>
                            {item().title}
                          </Text>
                          <If when={item().description !== undefined}>
                            <Text class={`text-xs leading-4 ${descriptionClass(stepStatus())}`}>
                              {item().description}
                            </Text>
                          </If>
                        </View>
                      }
                    >
                      <BaseButton
                        accessibilityLabel={item().title}
                        accessibilityState={{
                          current: stepStatus() === "process" ? "step" : undefined,
                        }}
                        onPress={() => props.onChange?.(index())}
                        class={`items-start gap-1 rounded-(--radius) p-1 -m-1 hover:bg-surface-hover/60 ${colorMotion} ${sailFocusRing}`}
                      >
                        <Text class={`text-sm leading-6 ${titleClass(stepStatus())}`}>
                          {item().title}
                        </Text>
                        <If when={item().description !== undefined}>
                          <Text class={`text-xs leading-4 ${descriptionClass(stepStatus())}`}>
                            {item().description}
                          </Text>
                        </If>
                      </BaseButton>
                    </If>
                  </View>
                </View>
              }
            >
              {horizontalStep()}
            </If>
          );
        }}
      </Each>
    </View>
  );
}
