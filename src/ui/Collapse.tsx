import { Text, View, type JSX } from "nsh";
import {
  Accordion as BaseAccordion,
  AccordionHeader as BaseAccordionHeader,
  AccordionItem as BaseAccordionItem,
  AccordionPanel as BaseAccordionPanel,
  AccordionTrigger as BaseAccordionTrigger,
} from "nsh/base";
import { Icon, type IconName } from "./Icon";
import { colorMotion, sailFocusRing } from "./motion";

export interface CollapseProps {
  /** Controlled array of expanded item keys. */
  value: string[];
  /** Allow several panels to stay open simultaneously (default: `true`; set `false` for accordion mode). */
  multiple?: boolean;
  /** Renders an outer card border around the collapse list (default: `true`). */
  bordered?: boolean;
  /** Disables toggling all panels. */
  disabled?: boolean;
  /** `<CollapseItem>` children. */
  children?: JSX.Element;
  /** Layout classes from caller. */
  class?: string;
  /** Called with the next array of open item keys. */
  onChange: (event: { value: string[] }) => void;
}

/**
 * Sail NSH Collapse / Accordion container wrapping `nsh/base` `Accordion`.
 * Supports multi-expand collapse and single-expand accordion modes with native
 * spring height reveal (`reveal`) and reduced-motion compliance.
 */
export function Collapse(props: CollapseProps) {
  const bordered = () => props.bordered ?? true;

  return (
    <BaseAccordion
      value={props.value}
      multiple={props.multiple ?? true}
      disabled={props.disabled}
      onChange={props.onChange}
      class={`w-full overflow-hidden ${
        bordered()
          ? "rounded-(--radius) border border-border-subtle bg-card"
          : "bg-transparent"
      } ${props.class ?? ""}`}
    >
      {props.children}
    </BaseAccordion>
  );
}

export interface CollapseItemProps {
  /** Stable key matching `Collapse.value`. */
  value: string;
  /** Header title text. */
  title: string;
  /** Optional secondary subtitle beside or under the title. */
  subtitle?: string;
  /** Optional leading icon in the header. */
  icon?: IconName;
  /** Optional trailing slot rendered on the right of the header. */
  extra?: JSX.Element;
  /** Disables expanding/collapsing this panel. */
  disabled?: boolean;
  /** Keep panel content mounted while collapsed (default: `false`). */
  keepMounted?: boolean;
  /** Panel body content. */
  children?: JSX.Element;
  /** Stable test identifier. */
  testID?: string;
}

/**
 * Sail NSH CollapseItem wrapping `nsh/base` `AccordionItem`, `AccordionHeader`,
 * `AccordionTrigger`, and spring-animated `AccordionPanel`.
 */
export function CollapseItem(props: CollapseItemProps) {
  return (
    <BaseAccordionItem
      value={props.value}
      disabled={props.disabled}
      testID={props.testID}
      class="w-full border-b border-border-subtle last:border-b-0"
    >
      <BaseAccordionHeader class="w-full flex-row items-center">
        <BaseAccordionTrigger
          class={`group flex-1 flex-row items-center justify-between gap-3 bg-card px-4 py-3 hover:bg-surface-subtle active:bg-surface-hover disabled:hover:bg-card ${colorMotion} ${sailFocusRing}`}
        >
          <View class="flex-1 flex-row items-center gap-2.5">
            <View class="transition-transform duration-200 ease-out group-aria-expanded:rotate-90 motion-reduce:transition-none">
              <Icon
                name="chevron-right"
                size="sm"
                tone={props.disabled ? "disabled" : "secondary"}
              />
            </View>
            <If when={props.icon}>
              {(name) => (
                <Icon
                  name={name()}
                  size="sm"
                  tone={props.disabled ? "disabled" : "secondary"}
                />
              )}
            </If>
            <View class="flex-1 gap-0.5">
              <Text
                class={`text-sm leading-5 font-medium ${
                  props.disabled ? "text-text-disabled" : "text-foreground"
                }`}
              >
                {props.title}
              </Text>
              <If when={props.subtitle !== undefined}>
                <Text class="text-xs leading-4 text-text-tertiary">{props.subtitle}</Text>
              </If>
            </View>
          </View>
          {props.extra}
        </BaseAccordionTrigger>
      </BaseAccordionHeader>
      <BaseAccordionPanel
        reveal
        keepMounted={props.keepMounted}
        accessibilityLabel={props.title}
      >
        <View class="border-t border-border-subtle bg-card px-4 py-3.5 gap-2">
          {props.children}
        </View>
      </BaseAccordionPanel>
    </BaseAccordionItem>
  );
}
