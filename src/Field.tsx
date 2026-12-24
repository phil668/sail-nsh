import { signal, Text, View, type JSX, type ViewRef } from "nsh";

/**
 * Reactive field context passed to `Field` render-function children.
 * Read properties where used (e.g. `field.invalid`) without destructuring so
 * bindings stay reactive without recreating the input control.
 */
export interface FieldContext {
  /** Ref to the active help or error text element, or `null` when hidden. */
  readonly describedBy: ViewRef | null;
  /** Whether the field currently has a validation error. */
  readonly invalid: boolean;
  /** Visible label text for `accessibilityLabel`. */
  readonly label: string;
}

export interface FieldProps {
  /** Visible label positioned above the control (also exposed on `FieldContext.label`). */
  label: string;
  /** Marks the field required with a semantic indicator. */
  required?: boolean;
  /** Supporting helper description shown when there is no validation error. */
  help?: string;
  /** Validation error naming the fix; replaces help text when set. */
  error?: string | null;
  /** Field control, or render function receiving reactive `FieldContext`. */
  children: JSX.Element | ((field: FieldContext) => JSX.Element);
  /** Optional layout classes. */
  class?: string;
}

/**
 * Sail NSH form field layout (label, control, help/error feedback).
 * Follows NSH Forms guidelines: visible label above the control, error naming
 * the fix in `text-destructive`, linked via `accessibilityDescribedBy`.
 */
export function Field(props: FieldProps) {
  const messageRef = signal<ViewRef | null>(null);
  const message = () => props.error ?? props.help;
  const isInvalid = () => Boolean(props.error);

  // Build reactive getters once so the child control stays mounted while validation changes.
  const ctx: FieldContext = {
    get describedBy() {
      return message() ? messageRef() : null;
    },
    get invalid() {
      return isInvalid();
    },
    get label() {
      return props.label;
    },
  };
  const control: JSX.Element =
    typeof props.children === "function" ? props.children(ctx) : props.children;

  return (
    <View class={`w-full gap-1.5 ${props.class ?? ""}`}>
      <View class="flex-row items-center gap-1">
        <Text class="text-sm leading-5 font-medium text-foreground">{props.label}</Text>
        <If when={props.required}>
          <Text class="text-sm leading-5 font-medium text-destructive">*</Text>
        </If>
      </View>
      {control}
      <If when={message()}>
        <Text
          ref={(node) => messageRef.set(node)}
          class={`text-xs leading-4 ${isInvalid() ? "text-destructive" : "text-text-tertiary"}`}
        >
          {message()}
        </Text>
      </If>
    </View>
  );
}
