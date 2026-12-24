import { View, type InputRef } from "nsh";
import { Button } from "./Button";
import { Input, type InputSize, type InputVariant } from "./Input";

export interface SearchProps {
  /** Controlled search query. */
  value: string;
  /** Placeholder text (default: `"Search…"`). */
  placeholder?: string;
  /** Size tier matching Sail Button/Input (`sm`, `md` default, `lg`). */
  size?: InputSize;
  /** Input visual style (`outlined` default or `underlined`). */
  variant?: InputVariant;
  /** Optional explicit search action button label (e.g. `"Search"`). */
  actionLabel?: string;
  /** Shows loading spinner on the search action button. */
  loading?: boolean;
  /** Disables editing and searching. */
  disabled?: boolean;
  /** Accessible name (default: `"Search"`). */
  accessibilityLabel?: string;
  /** Imperative ref. */
  ref?: InputRef | ((node: InputRef) => void);
  /** Stable test identifier. */
  testID?: string;
  /** Layout classes from caller. */
  class?: string;
  /** Called as the query text changes. */
  onChange: (event: { value: string }) => void;
  /** Called on Return key or search button press. */
  onSearch?: (event: { query: string }) => void;
}

/**
 * Sail NSH Search input with leading search icon, built-in clear affordance,
 * Return-key submit, and optional trailing action button.
 */
export function Search(props: SearchProps) {
  const size = () => props.size ?? "md";
  const triggerSearch = () => props.onSearch?.({ query: props.value.trim() });

  return (
    <View class={`w-full flex-row items-center gap-2 ${props.class ?? ""}`}>
      <Input
        ref={props.ref}
        value={props.value}
        onChange={props.onChange}
        onSubmit={triggerSearch}
        placeholder={props.placeholder ?? "Search…"}
        size={size()}
        variant={props.variant}
        disabled={props.disabled}
        prefixIcon="search"
        clearable
        returnKeyType="search"
        accessibilityLabel={props.accessibilityLabel ?? "Search"}
        testID={props.testID}
        class="flex-1"
      />
      <If when={props.actionLabel !== undefined}>
        <Button
          variant="primary"
          size={size()}
          loading={props.loading}
          disabled={props.disabled}
          label={props.actionLabel}
          onPress={triggerSearch}
        />
      </If>
    </View>
  );
}
