// Auto-extracted by scripts/generate-api-docs.py from src/*.tsx.
// Contains exact TypeScript props, events, defaults, and exported types.
import type { ComponentId } from "../store";

export interface ApiPropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue: string | null;
  description: string;
  isEvent: boolean;
}

export interface ApiInterfaceDoc {
  name: string;
  description: string;
  props: ApiPropDoc[];
}

export interface ApiTypeDoc {
  name: string;
  definition: string;
  description: string;
}

export interface GeneratedComponentApi {
  exports: string[];
  interfaces: ApiInterfaceDoc[];
  types: ApiTypeDoc[];
}

export const GENERATED_COMPONENT_API: Partial<Record<ComponentId, GeneratedComponentApi>> = {
  "icon": {
    "exports": [
      "iconDataUri",
      "Icon"
    ],
    "interfaces": [
      {
        "name": "IconProps",
        "description": "",
        "props": [
          {
            "name": "name",
            "type": "IconName",
            "required": true,
            "defaultValue": null,
            "description": "Official Sail icon name (or desktop-shell supplement).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "IconSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Size tier aligned with Sail control geometry (default: `\"md\"`, 16pt).",
            "isEvent": false
          },
          {
            "name": "tone",
            "type": "IconTone",
            "required": false,
            "defaultValue": "\"foreground\"",
            "description": "Semantic token tone (default: `\"foreground\"`).",
            "isEvent": false
          },
          {
            "name": "spin",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Continuously spins the icon (for loading indicators; stops under reduced motion).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label for standalone meaningful icons; decorative icons stay hidden.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional layout classes (margin, alignment).",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "IconName",
        "definition": "SailIconName | DesktopSupplementIconName",
        "description": "All icon names supported by `Icon`: the 56 official Sail Design for Web icons plus desktop-shell supplements."
      },
      {
        "name": "IconSize",
        "definition": "\"xs\" | \"sm\" | \"md\" | \"lg\" | \"xl\"",
        "description": "Size tiers aligned with Sail control heights."
      },
      {
        "name": "IconTone",
        "definition": "\"foreground\" | \"secondary\" | \"tertiary\" | \"disabled\" | \"primary\" | \"primary-foreground\" | \"destructive\" | \"success\" | \"warning\" | \"info\" | \"neutral\" | \"tooltip-foreground\"",
        "description": "Semantic color tokens supported by Icon."
      }
    ]
  },
  "button": {
    "exports": [
      "Button",
      "IconButton",
      "ButtonGroup"
    ],
    "interfaces": [
      {
        "name": "ButtonProps",
        "description": "",
        "props": [
          {
            "name": "variant",
            "type": "ButtonVariant",
            "required": false,
            "defaultValue": "\"outline\"",
            "description": "Visual variant expressing local hierarchy (default: `\"outline\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "ButtonSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Size tier governing height, padding, font size, and icon size (default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "density",
            "type": "\"auto\" | \"desktop\" | \"mobile\"",
            "required": false,
            "defaultValue": null,
            "description": "Density override (`\"auto\"` follows `uiPlatform()`, `\"desktop\"` or `\"mobile\"` locks density).",
            "isEvent": false
          },
          {
            "name": "shape",
            "type": "ButtonShape",
            "required": false,
            "defaultValue": null,
            "description": "Corner shape (`\"default\"` uses `--radius`, `\"round\"` uses `--radius-full`).",
            "isEvent": false
          },
          {
            "name": "block",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Stretches button to full container width.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables interaction and removes hover/press styling.",
            "isEvent": false
          },
          {
            "name": "loading",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows spinner, sets `busy`, and prevents duplicate presses while preserving size.",
            "isEvent": false
          },
          {
            "name": "selected",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Persistent selected or menu-open state.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Leading icon from the Sail SVG icon set.",
            "isEvent": false
          },
          {
            "name": "trailingIcon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Trailing icon from the Sail SVG icon set.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Button label text (always rendered inside `<Text>`).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional custom children (text or inline composition).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name override (required when no visible label text exists).",
            "isEvent": false
          },
          {
            "name": "tooltip",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional tooltip element (use `<Tooltip>`).",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller (width, flex, margin, alignment).",
            "isEvent": false
          },
          {
            "name": "onPress",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when activated by pointer or keyboard.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "IconButtonProps",
        "description": "",
        "props": [
          {
            "name": "icon",
            "type": "IconName",
            "required": true,
            "defaultValue": null,
            "description": "Icon name from the Sail SVG icon set.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Accessible name (required for every icon-only control).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "ButtonVariant",
            "required": false,
            "defaultValue": "\"ghost\"",
            "description": "Visual variant (default: `\"ghost\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "ButtonSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Square button size (`sm` 24pt, `md` 32pt, `lg` 40pt; default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "density",
            "type": "\"auto\" | \"desktop\" | \"mobile\"",
            "required": false,
            "defaultValue": null,
            "description": "Density override (`\"auto\"` follows `uiPlatform()`, `\"desktop\"` or `\"mobile\"` locks density).",
            "isEvent": false
          },
          {
            "name": "shape",
            "type": "ButtonShape",
            "required": false,
            "defaultValue": null,
            "description": "Corner shape (`\"default\"` or `\"round\"`).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables interaction.",
            "isEvent": false
          },
          {
            "name": "loading",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows loading spinner and prevents duplicate activation.",
            "isEvent": false
          },
          {
            "name": "selected",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Persistent selected or open state.",
            "isEvent": false
          },
          {
            "name": "tooltip",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional tooltip explaining an unfamiliar icon or shortcut.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onPress",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when activated.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "ButtonGroupProps",
        "description": "",
        "props": [
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Grouped buttons rendered in a single horizontal strip.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible group label.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional layout classes.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "ButtonVariant",
        "definition": "\"primary\" | \"secondary\" | \"outline\" | \"outline-primary\" | \"ghost\" | \"danger\"",
        "description": "Visual hierarchy variants aligned with Sail Design for Web."
      },
      {
        "name": "ButtonSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": "Control size scale shared across Sail desktop controls (`sm` 24pt, `md` 32pt, `lg` 40pt)."
      },
      {
        "name": "ButtonShape",
        "definition": "\"default\" | \"round\"",
        "description": "Corner radius shape."
      }
    ]
  },
  "link": {
    "exports": [
      "Link"
    ],
    "interfaces": [
      {
        "name": "LinkProps",
        "description": "",
        "props": [
          {
            "name": "href",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "External URL or email address opened by the platform.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Link text label.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional custom inline children.",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "LinkVariant",
            "required": false,
            "defaultValue": "\"brand\"",
            "description": "Semantic color variant (default: `\"brand\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "LinkSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Typography size tier (default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "underline",
            "type": "\"always\" | \"hover\" | \"none\"",
            "required": false,
            "defaultValue": "\"hover\"",
            "description": "Show underline styling (default: `\"hover\"`).",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "external",
            "type": "boolean",
            "required": false,
            "defaultValue": "false",
            "description": "Show trailing external-link indicator (default: `false`).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables navigation and dims label.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name override.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onOpen",
            "type": "(event: { href: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called before or when opening the link.",
            "isEvent": true
          },
          {
            "name": "onPress",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when pressed.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "LinkVariant",
        "definition": "\"brand\" | \"neutral\" | \"danger\"",
        "description": "Sail link color hierarchy. Reserve Link for external URLs, docs, or mailto targets."
      },
      {
        "name": "LinkSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": "Link typography scale."
      }
    ]
  },
  "divider": {
    "exports": [
      "Divider"
    ],
    "interfaces": [
      {
        "name": "DividerProps",
        "description": "",
        "props": [
          {
            "name": "orientation",
            "type": "\"horizontal\" | \"vertical\"",
            "required": false,
            "defaultValue": "\"horizontal\"",
            "description": "Line orientation (default: `\"horizontal\"`).",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional centered or aligned label text (horizontal only).",
            "isEvent": false
          },
          {
            "name": "align",
            "type": "\"start\" | \"center\" | \"end\"",
            "required": false,
            "defaultValue": "\"center\"",
            "description": "Label alignment when `label` is set (default: `\"center\"`).",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional layout classes (margin, height for vertical).",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "field": {
    "exports": [
      "Field"
    ],
    "interfaces": [
      {
        "name": "FieldContext",
        "description": "Reactive field context passed to `Field` render-function children. Read properties where used (e.g. `field.invalid`) without destructuring so bindings stay reactive without recreating the input control.",
        "props": []
      },
      {
        "name": "FieldProps",
        "description": "",
        "props": [
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Visible label positioned above the control (also exposed on `FieldContext.label`).",
            "isEvent": false
          },
          {
            "name": "required",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks the field required with a semantic indicator.",
            "isEvent": false
          },
          {
            "name": "help",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Supporting helper description shown when there is no validation error.",
            "isEvent": false
          },
          {
            "name": "error",
            "type": "string | null",
            "required": false,
            "defaultValue": null,
            "description": "Validation error naming the fix; replaces help text when set.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element | ((field: FieldContext) => JSX.Element)",
            "required": true,
            "defaultValue": null,
            "description": "Field control, or render function receiving reactive `FieldContext`.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional layout classes.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "input": {
    "exports": [
      "Input"
    ],
    "interfaces": [
      {
        "name": "InputProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Controlled text value.",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled text value.",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Example value hint (never replaces a visible Field label).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Size tier (default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "density",
            "type": "\"auto\" | \"desktop\" | \"mobile\"",
            "required": false,
            "defaultValue": null,
            "description": "Density override (`\"auto\"` follows `uiPlatform()`, `\"desktop\"` or `\"mobile\"` locks density).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "InputVariant",
            "required": false,
            "defaultValue": "\"outlined\"",
            "description": "Visual variant (default: `\"outlined\"`).",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks input invalid with destructive border and `accessibilityState.invalid`.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Blocks editing and dims container.",
            "isEvent": false
          },
          {
            "name": "readonly",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Allows focus/selection without editing.",
            "isEvent": false
          },
          {
            "name": "password",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Password input with built-in show/hide toggle.",
            "isEvent": false
          },
          {
            "name": "clearable",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows clear button when non-empty and editable.",
            "isEvent": false
          },
          {
            "name": "maxLength",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Maximum allowed characters (enforced natively on the main thread).",
            "isEvent": false
          },
          {
            "name": "prefixIcon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Leading icon inside the input frame.",
            "isEvent": false
          },
          {
            "name": "suffixIcon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Trailing icon inside the input frame.",
            "isEvent": false
          },
          {
            "name": "prefix",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Custom leading slot.",
            "isEvent": false
          },
          {
            "name": "suffix",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Custom trailing slot.",
            "isEvent": false
          },
          {
            "name": "keyboardType",
            "type": "\"default\" | \"decimal-pad\" | \"email-address\" | \"url\" | \"number-pad\"",
            "required": false,
            "defaultValue": null,
            "description": "Keyboard hint for mobile/web input methods.",
            "isEvent": false
          },
          {
            "name": "returnKeyType",
            "type": "\"done\" | \"go\" | \"next\" | \"search\" | \"send\"",
            "required": false,
            "defaultValue": null,
            "description": "Return key intent.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name (automatically set by `Field`).",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error text describing this input.",
            "isEvent": false
          },
          {
            "name": "ref",
            "type": "InputRef | ((node: InputRef) => void)",
            "required": false,
            "defaultValue": null,
            "description": "Ref for imperative `focus()` / `blur()`.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when text changes.",
            "isEvent": true
          },
          {
            "name": "onSubmit",
            "type": "(event: { text: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called on Return key press.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "InputSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": "Input size tier matching Sail Button/Select heights (`sm` 24pt, `md` 32pt, `lg` 40pt)."
      },
      {
        "name": "InputVariant",
        "definition": "\"outlined\" | \"underlined\"",
        "description": "Sail Input visual style (`outlined` default, `underlined` minimal)."
      }
    ]
  },
  "textarea": {
    "exports": [
      "Textarea"
    ],
    "interfaces": [
      {
        "name": "TextareaProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Controlled multiline value.",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled value.",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Placeholder example hint.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Size tier controlling text and padding scale (default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks field invalid.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables editing.",
            "isEvent": false
          },
          {
            "name": "readonly",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Allows selection without editing.",
            "isEvent": false
          },
          {
            "name": "maxLength",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Character limit enforced natively; also enables counter when `showCount` is true.",
            "isEvent": false
          },
          {
            "name": "showCount",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Displays character counter below the field.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name (set automatically by `Field`).",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error text describing this textarea.",
            "isEvent": false
          },
          {
            "name": "ref",
            "type": "InputRef | ((node: InputRef) => void)",
            "required": false,
            "defaultValue": null,
            "description": "Imperative ref.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when value changes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "input-number": {
    "exports": [
      "InputNumber"
    ],
    "interfaces": [
      {
        "name": "InputNumberProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "number | null",
            "required": false,
            "defaultValue": null,
            "description": "Controlled numeric value.",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "number | null",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled value.",
            "isEvent": false
          },
          {
            "name": "min",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Minimum allowed number.",
            "isEvent": false
          },
          {
            "name": "max",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Maximum allowed number.",
            "isEvent": false
          },
          {
            "name": "step",
            "type": "number",
            "required": false,
            "defaultValue": "1",
            "description": "Step increment/decrement amount (default: `1`).",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Placeholder text when empty.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Size tier aligned with Sail Button/Input (`sm` 24pt, `md` 32pt, `lg` 40pt; default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks field invalid.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables editing and stepper controls.",
            "isEvent": false
          },
          {
            "name": "readonly",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Read-only numeric field.",
            "isEvent": false
          },
          {
            "name": "controlsRight",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Place increment/decrement controls on the right side (default: `true`).",
            "isEvent": false
          },
          {
            "name": "prefix",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional prefix slot (e.g. currency symbol).",
            "isEvent": false
          },
          {
            "name": "suffix",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional suffix slot (e.g. unit).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name.",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error line.",
            "isEvent": false
          },
          {
            "name": "ref",
            "type": "NumberInputRef | ((node: NumberInputRef) => void)",
            "required": false,
            "defaultValue": null,
            "description": "Imperative ref.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: number | null }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when the numeric value changes.",
            "isEvent": true
          },
          {
            "name": "onSubmit",
            "type": "(event: { value: number | null }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called on Return key submit.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "search": {
    "exports": [
      "Search"
    ],
    "interfaces": [
      {
        "name": "SearchProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Controlled search query.",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": "\"Search…\"",
            "description": "Placeholder text (default: `\"Search…\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier matching Sail Button/Input (`sm`, `md` default, `lg`).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "InputVariant",
            "required": false,
            "defaultValue": null,
            "description": "Input visual style (`outlined` default or `underlined`).",
            "isEvent": false
          },
          {
            "name": "actionLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional explicit search action button label (e.g. `\"Search\"`).",
            "isEvent": false
          },
          {
            "name": "loading",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows loading spinner on the search action button.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables editing and searching.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Search\"",
            "description": "Accessible name (default: `\"Search\"`).",
            "isEvent": false
          },
          {
            "name": "ref",
            "type": "InputRef | ((node: InputRef) => void)",
            "required": false,
            "defaultValue": null,
            "description": "Imperative ref.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string }) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called as the query text changes.",
            "isEvent": true
          },
          {
            "name": "onSearch",
            "type": "(event: { query: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called on Return key or search button press.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "select": {
    "exports": [
      "Select"
    ],
    "interfaces": [
      {
        "name": "SelectProps",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "SelectOption[]",
            "required": true,
            "defaultValue": null,
            "description": "Selectable options (supports optional `group` and `disabled`).",
            "isEvent": false
          },
          {
            "name": "value",
            "type": "string | null",
            "required": false,
            "defaultValue": null,
            "description": "Controlled selected option value.",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "string | null",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled value.",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Placeholder shown when no option is selected.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier matching Sail Button/Input (`sm` 24pt, `md` 32pt, `lg` 40pt on desktop; 36/44/48pt on mobile).",
            "isEvent": false
          },
          {
            "name": "presentation",
            "type": "MenuPresentation",
            "required": false,
            "defaultValue": null,
            "description": "Overlay presentation (`\"auto\"` adapts to popover on desktop / bottom sheet on mobile).",
            "isEvent": false
          },
          {
            "name": "searchable",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Enables inline option search inside the dropdown panel.",
            "isEvent": false
          },
          {
            "name": "searchPlaceholder",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Placeholder for the search field.",
            "isEvent": false
          },
          {
            "name": "cleanable",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows a clear button when an option is selected.",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks the select invalid.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables opening and selection.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name (set automatically by `Field`).",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error text.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller (width, flex, margin).",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string | null }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when selection changes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "SelectOption",
        "definition": "SelectItem",
        "description": ""
      }
    ]
  },
  "checkbox": {
    "exports": [
      "Checkbox"
    ],
    "interfaces": [
      {
        "name": "CheckboxProps",
        "description": "",
        "props": [
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Whether the checkbox is checked.",
            "isEvent": false
          },
          {
            "name": "indeterminate",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Partial / mixed selection state.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables interaction.",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks invalid for form validation.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "CheckboxSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Size tier (`sm` 16pt box, `md` 16pt box, `lg` 20pt box; default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "\"default\" | \"card\"",
            "required": false,
            "defaultValue": null,
            "description": "Card-bordered checkbox layout from Sail Design for Web.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Visible label text.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional custom label children.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label override.",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to field help/error text.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { checked: boolean }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when toggled.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "CheckboxSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "radio": {
    "exports": [
      "RadioGroup",
      "Radio"
    ],
    "interfaces": [
      {
        "name": "RadioGroupProps",
        "description": "",
        "props": [
          {
            "name": "axis",
            "type": "\"horizontal\" | \"vertical\"",
            "required": false,
            "defaultValue": "\"vertical\"",
            "description": "Layout direction (default: `\"vertical\"`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible group name.",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks the group invalid.",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to field help/error text.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Radio items.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "RadioProps",
        "description": "",
        "props": [
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Whether this radio option is selected.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables selection.",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks invalid.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "RadioSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier (`sm`, `md` default, `lg`).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "\"default\" | \"card\"",
            "required": false,
            "defaultValue": null,
            "description": "Sail presentation style (`default` or bordered `card`).",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Visible option label.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional secondary description line (recommended in `card` variant).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Custom children.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label override.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { checked: boolean }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when selected.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "RadioSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "switch": {
    "exports": [
      "Switch"
    ],
    "interfaces": [
      {
        "name": "SwitchProps",
        "description": "",
        "props": [
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Controlled on/off value.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables toggling.",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks invalid.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "SwitchSize",
            "required": false,
            "defaultValue": null,
            "description": "Sail size scale (`sm` 32x16, `md` 36x20 default, `lg` 44x24).",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Visible label placed beside the switch.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional custom children beside the track.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name override (required when no label is rendered).",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error text.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { checked: boolean }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when toggled.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "SwitchSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "check-tag": {
    "exports": [
      "CheckTag",
      "CheckTagGroup"
    ],
    "interfaces": [
      {
        "name": "CheckTagProps",
        "description": "",
        "props": [
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Visible label text.",
            "isEvent": false
          },
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Controlled checked/pressed state.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables toggling.",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "CheckTagVariant",
            "required": false,
            "defaultValue": null,
            "description": "Sail appearance style (`filled-light` default, `filled`, `outlined`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "CheckTagSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier (`sm` 20pt, `md` 24pt default, `lg` 32pt).",
            "isEvent": false
          },
          {
            "name": "shape",
            "type": "CheckTagShape",
            "required": false,
            "defaultValue": null,
            "description": "Corner style (`square` `--radius-micro` default, `round` `--radius-full`).",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label override.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { checked: boolean }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when toggled.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "CheckTagOption",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable option key.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Visible option label.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables this tag.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "CheckTagGroupProps",
        "description": "",
        "props": [
          {
            "name": "options",
            "type": "CheckTagOption[]",
            "required": true,
            "defaultValue": null,
            "description": "Available selectable tag options.",
            "isEvent": false
          },
          {
            "name": "value",
            "type": "string[]",
            "required": true,
            "defaultValue": null,
            "description": "Controlled selected option values.",
            "isEvent": false
          },
          {
            "name": "multiple",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow selecting multiple tags (default: `true`; set `false` for single choice).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "CheckTagVariant",
            "required": false,
            "defaultValue": null,
            "description": "Visual variant applied to all tags.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "CheckTagSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier applied to all tags.",
            "isEvent": false
          },
          {
            "name": "shape",
            "type": "CheckTagShape",
            "required": false,
            "defaultValue": null,
            "description": "Corner shape applied to all tags.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables the whole group.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label for the group.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string[] }) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called with the updated array of selected values.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "CheckTagVariant",
        "definition": "\"filled-light\" | \"filled\" | \"outlined\"",
        "description": "Sail CheckTag visual variants from `_comp-check-tag.scss`."
      },
      {
        "name": "CheckTagSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      },
      {
        "name": "CheckTagShape",
        "definition": "\"square\" | \"round\"",
        "description": ""
      }
    ]
  },
  "date-picker": {
    "exports": [
      "DatePicker",
      "Calendar"
    ],
    "interfaces": [
      {
        "name": "DatePickerProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "DatePickerValue",
            "required": false,
            "defaultValue": null,
            "description": "Controlled date, date-time, or `[start, end]` range value (ISO strings).",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "DatePickerValue",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled value.",
            "isEvent": false
          },
          {
            "name": "range",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Enables picking a `[start, end]` date range.",
            "isEvent": false
          },
          {
            "name": "numberOfMonths",
            "type": "number",
            "required": false,
            "defaultValue": "2",
            "description": "Number of months shown side by side (defaults to `2` when `range` is true, else `1`).",
            "isEvent": false
          },
          {
            "name": "timePrecision",
            "type": "TimePrecision",
            "required": false,
            "defaultValue": null,
            "description": "Enables inline time editing (`\"minute\"` or `\"second\"`).",
            "isEvent": false
          },
          {
            "name": "presets",
            "type": "DateRangePreset[]",
            "required": false,
            "defaultValue": null,
            "description": "Quick shortcut presets rendered in the Sail left shortcuts panel.",
            "isEvent": false
          },
          {
            "name": "disabledMatcher",
            "type": "DateMatcher",
            "required": false,
            "defaultValue": null,
            "description": "Dates that cannot be picked (weekday array, bounds object, or predicate).",
            "isEvent": false
          },
          {
            "name": "firstDayOfWeek",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "First day of week (`0` Sunday default to `6` Saturday).",
            "isEvent": false
          },
          {
            "name": "cleanable",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows a clear button beside the trigger when a value is selected.",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Placeholder text when no date is selected.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier matching Sail Button/Input/Select (`sm` 24pt, `md` 32pt default, `lg` 40pt on desktop; 36/44/48pt on mobile).",
            "isEvent": false
          },
          {
            "name": "presentation",
            "type": "MenuPresentation",
            "required": false,
            "defaultValue": null,
            "description": "Overlay presentation (`\"auto\"` adapts to popover on desktop, bottom sheet on mobile).",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks field invalid with destructive border.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables opening and editing.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name (set automatically by `Field`).",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error line.",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional custom footer slot inside the popup.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: DatePickerValue }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when a date, range, preset, or time changes.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "CalendarProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "CalendarValue",
            "required": false,
            "defaultValue": null,
            "description": "Controlled date or `[start, end]` range value.",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "CalendarValue",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled value.",
            "isEvent": false
          },
          {
            "name": "range",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Enables range selection.",
            "isEvent": false
          },
          {
            "name": "numberOfMonths",
            "type": "number",
            "required": false,
            "defaultValue": "1",
            "description": "Number of months shown side by side (default: `1`).",
            "isEvent": false
          },
          {
            "name": "firstDayOfWeek",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "First day of week (`0` Sunday default to `6` Saturday).",
            "isEvent": false
          },
          {
            "name": "disabledMatcher",
            "type": "DateMatcher",
            "required": false,
            "defaultValue": null,
            "description": "Dates that cannot be picked.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: CalendarValue }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when a date or range completes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "time-picker": {
    "exports": [
      "TimePicker"
    ],
    "interfaces": [
      {
        "name": "TimePickerProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string | null",
            "required": false,
            "defaultValue": null,
            "description": "Controlled ISO time string (`\"09:30\"` or `\"09:30:15\"`).",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "string",
            "required": false,
            "defaultValue": "\"00:00\"",
            "description": "Initial uncontrolled time (default `\"00:00\"`).",
            "isEvent": false
          },
          {
            "name": "min",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Earliest selectable time.",
            "isEvent": false
          },
          {
            "name": "max",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Latest selectable time.",
            "isEvent": false
          },
          {
            "name": "precision",
            "type": "TimePrecision",
            "required": false,
            "defaultValue": null,
            "description": "Smallest editable unit (`\"minute\"` default or `\"second\"`).",
            "isEvent": false
          },
          {
            "name": "hourCycle",
            "type": "HourCycle",
            "required": false,
            "defaultValue": null,
            "description": "12- or 24-hour clock (`\"h23\"` default or `\"h12\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier matching Sail Button/Input/Select (`sm` 24pt, `md` 32pt default, `lg` 40pt).",
            "isEvent": false
          },
          {
            "name": "invalid",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks field invalid.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables keyboard focus and editing.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name (set automatically by `Field`).",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error text.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called whenever a segment changes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "slider": {
    "exports": [
      "Slider"
    ],
    "interfaces": [
      {
        "name": "SliderProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "SliderValue",
            "required": false,
            "defaultValue": null,
            "description": "Controlled value (number for single thumb, `[start, end]` for range).",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "SliderValue",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled value.",
            "isEvent": false
          },
          {
            "name": "min",
            "type": "number",
            "required": false,
            "defaultValue": "0",
            "description": "Minimum value (default: `0`).",
            "isEvent": false
          },
          {
            "name": "max",
            "type": "number",
            "required": false,
            "defaultValue": "100",
            "description": "Maximum value (default: `100`).",
            "isEvent": false
          },
          {
            "name": "step",
            "type": "number",
            "required": false,
            "defaultValue": "1",
            "description": "Step increment (default: `1`).",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional label rendered above the track.",
            "isEvent": false
          },
          {
            "name": "unit",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional unit suffix shown beside the numeric readout (e.g. `\"%\"`, `\"pt\"`).",
            "isEvent": false
          },
          {
            "name": "showValue",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Show live numeric readout beside `label` (default: `true` when `label` is set).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables dragging and keyboard stepping.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label override.",
            "isEvent": false
          },
          {
            "name": "accessibilityDescribedBy",
            "type": "ViewRef | null",
            "required": false,
            "defaultValue": null,
            "description": "Ref to help/error text.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: SliderValue }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called continuously as the thumb moves.",
            "isEvent": true
          },
          {
            "name": "onChangeEnd",
            "type": "(event: { value: SliderValue }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when the user releases the thumb.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "tabs": {
    "exports": [
      "Tabs",
      "Tab"
    ],
    "interfaces": [
      {
        "name": "TabsProps",
        "description": "",
        "props": [
          {
            "name": "variant",
            "type": "TabsVariant",
            "required": false,
            "defaultValue": null,
            "description": "Visual style: Sail underline `\"line\"` (default) or surface `\"pill\"`.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name for the tab list.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "`<Tab>` children.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "TabProps",
        "description": "",
        "props": [
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Tab label text.",
            "isEvent": false
          },
          {
            "name": "selected",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Whether this tab is currently active.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables selection.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "TabsSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier (`md` 40pt default, `lg` 48pt).",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "badge",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional compact badge count or text.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": "label",
            "description": "Accessible name override (defaults to `label`).",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "onPress",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when selected.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "TabsVariant",
        "definition": "\"line\" | \"pill\"",
        "description": ""
      },
      {
        "name": "TabsSize",
        "definition": "\"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "segmented-control": {
    "exports": [
      "SegmentedControl"
    ],
    "interfaces": [
      {
        "name": "SegmentedOption",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Option identifier.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Visible option label.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional icon.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables this option.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "SegmentedControlProps",
        "description": "",
        "props": [
          {
            "name": "options",
            "type": "SegmentedOption[]",
            "required": true,
            "defaultValue": null,
            "description": "Mutually exclusive options.",
            "isEvent": false
          },
          {
            "name": "value",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Currently selected value.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "\"sm\" | \"md\"",
            "required": false,
            "defaultValue": null,
            "description": "Size tier (`sm` 24pt, `md` 32pt default).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name for the group.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(value: string) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called when another segment is chosen.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "breadcrumb": {
    "exports": [
      "Breadcrumb"
    ],
    "interfaces": [
      {
        "name": "BreadcrumbItem",
        "description": "",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable identifier for the crumb.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Visible segment label.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables activation on this crumb.",
            "isEvent": false
          },
          {
            "name": "onPress",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when navigating back to an ancestor crumb.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "BreadcrumbProps",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "BreadcrumbItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Ordered path segments from root to current page.",
            "isEvent": false
          },
          {
            "name": "separator",
            "type": "\"chevron\" | \"slash\"",
            "required": false,
            "defaultValue": "\"chevron\"",
            "description": "Separator style aligned with Sail Figma (`slash` or `chevron`; default: `\"chevron\"`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible navigation landmark label.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "menu": {
    "exports": [
      "Menu",
      "MenuItem",
      "MenuSeparator",
      "MenuGroupLabel",
      "Submenu"
    ],
    "interfaces": [
      {
        "name": "MenuProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Controlled open state.",
            "isEvent": false
          },
          {
            "name": "defaultOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Default open state when uncontrolled.",
            "isEvent": false
          },
          {
            "name": "placement",
            "type": "Placement",
            "required": false,
            "defaultValue": "\"bottom\"",
            "description": "Popup placement relative to trigger (default: `\"bottom\"`).",
            "isEvent": false
          },
          {
            "name": "align",
            "type": "Align",
            "required": false,
            "defaultValue": "\"start\"",
            "description": "Alignment along the trigger edge (default: `\"start\"`).",
            "isEvent": false
          },
          {
            "name": "presentation",
            "type": "MenuPresentation",
            "required": false,
            "defaultValue": null,
            "description": "Overlay presentation (`\"auto\"` uses anchored popover on desktop, bottom sheet on mobile).",
            "isEvent": false
          },
          {
            "name": "trigger",
            "type": "JSX.Element",
            "required": true,
            "defaultValue": null,
            "description": "Trigger element that opens the menu.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Menu items, separators, labels, and submenus.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes on the menu host.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(event: { open: boolean }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when open state changes.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "MenuItemProps",
        "description": "",
        "props": [
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Action label text.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "shortcut",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional keyboard shortcut hint (e.g. `keymap.label(\"mod+s\")`).",
            "isEvent": false
          },
          {
            "name": "checked",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Checkable item state (`true` shows a Sail checkmark).",
            "isEvent": false
          },
          {
            "name": "destructive",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Destructive command styled in `text-destructive`.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables selection.",
            "isEvent": false
          },
          {
            "name": "closeOnSelect",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Keep menu open after selection when set to `false` (default: `true`).",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "onSelect",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when selected via pointer or keyboard.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "SubmenuProps",
        "description": "",
        "props": [
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Label shown on the parent menu row.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon on the trigger row.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables opening the submenu.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Child menu items.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "pagination": {
    "exports": [
      "Pagination"
    ],
    "interfaces": [
      {
        "name": "PaginationProps",
        "description": "",
        "props": [
          {
            "name": "page",
            "type": "number",
            "required": true,
            "defaultValue": null,
            "description": "Current 1-based page number (controlled).",
            "isEvent": false
          },
          {
            "name": "totalPages",
            "type": "number",
            "required": true,
            "defaultValue": null,
            "description": "Total number of pages (at least `1`).",
            "isEvent": false
          },
          {
            "name": "total",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Optional total record count displayed before the pager (`Total N items`).",
            "isEvent": false
          },
          {
            "name": "visiblePages",
            "type": "number",
            "required": false,
            "defaultValue": "7",
            "description": "Maximum visible page buttons including first and last (default: `7`, minimum `5`).",
            "isEvent": false
          },
          {
            "name": "compact",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Compact prev/label/next layout for narrow regions.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "PaginationSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier aligned with Sail tokens (`sm` 24pt, `md` 32pt default).",
            "isEvent": false
          },
          {
            "name": "showQuickJumper",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows a quick jump-to-page numeric input.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables all pagination items.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible navigation landmark label.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { page: number }) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called when the user selects another page.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "PaginationSize",
        "definition": "\"sm\" | \"md\"",
        "description": ""
      }
    ]
  },
  "steps": {
    "exports": [
      "Steps"
    ],
    "interfaces": [
      {
        "name": "StepItem",
        "description": "",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable identifier for the step.",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Step title.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional supporting description.",
            "isEvent": false
          },
          {
            "name": "status",
            "type": "StepStatus",
            "required": false,
            "defaultValue": null,
            "description": "Explicit status override (otherwise derived from `current` index).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Prevents interactive switching to this step.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "StepsProps",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "StepItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Ordered step definitions.",
            "isEvent": false
          },
          {
            "name": "current",
            "type": "number",
            "required": true,
            "defaultValue": null,
            "description": "Zero-based index of the current active step.",
            "isEvent": false
          },
          {
            "name": "direction",
            "type": "StepsDirection",
            "required": false,
            "defaultValue": null,
            "description": "Layout axis (`\"horizontal\"` default or `\"vertical\"`).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "StepsVariant",
            "required": false,
            "defaultValue": null,
            "description": "Indicator style (`\"number\"` 24pt badge default or `\"dot\"` 8pt marker).",
            "isEvent": false
          },
          {
            "name": "status",
            "type": "StepStatus",
            "required": false,
            "defaultValue": null,
            "description": "Optional status applied to the active step (e.g. `\"error\"`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible landmark label.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(index: number) => void",
            "required": false,
            "defaultValue": null,
            "description": "When supplied, steps become keyboard-focusable buttons that report the chosen index.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "StepStatus",
        "definition": "\"wait\" | \"process\" | \"finish\" | \"error\"",
        "description": ""
      },
      {
        "name": "StepsDirection",
        "definition": "\"horizontal\" | \"vertical\"",
        "description": ""
      },
      {
        "name": "StepsVariant",
        "definition": "\"number\" | \"dot\"",
        "description": ""
      }
    ]
  },
  "card": {
    "exports": [
      "Card"
    ],
    "interfaces": [
      {
        "name": "CardProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional card title in the header band.",
            "isEvent": false
          },
          {
            "name": "subtitle",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional secondary subtitle under the title.",
            "isEvent": false
          },
          {
            "name": "extra",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional trailing header slot (actions or status).",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional footer slot separated by a subtle hairline.",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Shows subtle border (default: `true`).",
            "isEvent": false
          },
          {
            "name": "padding",
            "type": "CardPadding",
            "required": false,
            "defaultValue": null,
            "description": "Body padding tier (`none`, `sm` 12pt, `md` 16pt default, `lg` 24pt).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Card content.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "CardPadding",
        "definition": "\"none\" | \"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "tag": {
    "exports": [
      "Tag"
    ],
    "interfaces": [
      {
        "name": "TagProps",
        "description": "",
        "props": [
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Short tag label text.",
            "isEvent": false
          },
          {
            "name": "tone",
            "type": "TagTone",
            "required": false,
            "defaultValue": "\"neutral\"",
            "description": "Semantic tone (default: `\"neutral\"`).",
            "isEvent": false
          },
          {
            "name": "variant",
            "type": "TagVariant",
            "required": false,
            "defaultValue": "\"light\"",
            "description": "Surface fill style (default: `\"light\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "TagSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier (`sm` 20pt, `md` 24pt default, `lg` 32pt).",
            "isEvent": false
          },
          {
            "name": "shape",
            "type": "TagShape",
            "required": false,
            "defaultValue": null,
            "description": "Corner style (`square` uses `--radius-micro`, `round` uses `--radius-full`).",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "closable",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows a dismiss button and invokes `onClose`.",
            "isEvent": false
          },
          {
            "name": "onClose",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when the close icon button is activated.",
            "isEvent": true
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "TagTone",
        "definition": "\"neutral\" | \"brand\" | \"success\" | \"warning\" | \"danger\" | \"info\"",
        "description": "Semantic Sail Tag tones. Keep ordinary metadata neutral; reserve semantic tones for real status."
      },
      {
        "name": "TagVariant",
        "definition": "\"light\" | \"solid\" | \"outline\"",
        "description": ""
      },
      {
        "name": "TagSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      },
      {
        "name": "TagShape",
        "definition": "\"square\" | \"round\"",
        "description": ""
      }
    ]
  },
  "badge": {
    "exports": [
      "Badge"
    ],
    "interfaces": [
      {
        "name": "BadgeProps",
        "description": "",
        "props": [
          {
            "name": "count",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Numeric count to display (`0` hides unless `showZero` is true).",
            "isEvent": false
          },
          {
            "name": "text",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Short text badge override (takes precedence over `count`).",
            "isEvent": false
          },
          {
            "name": "max",
            "type": "number",
            "required": false,
            "defaultValue": "99",
            "description": "Cap count with `+` suffix (default: `99`).",
            "isEvent": false
          },
          {
            "name": "dot",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Render a compact 6pt status dot instead of a number pill.",
            "isEvent": false
          },
          {
            "name": "showZero",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Show badge when `count` is `0`.",
            "isEvent": false
          },
          {
            "name": "tone",
            "type": "BadgeTone",
            "required": false,
            "defaultValue": "\"danger\"",
            "description": "Semantic color tone (default: `\"danger\"` for unread/alert counts).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "BadgeSize",
            "required": false,
            "defaultValue": null,
            "description": "Pill size (`md` 16pt default, `lg` 20pt).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional wrapped element (icon, button, avatar) to anchor the badge on.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "BadgeTone",
        "definition": "\"danger\" | \"brand\" | \"success\" | \"warning\" | \"neutral\"",
        "description": ""
      },
      {
        "name": "BadgeSize",
        "definition": "\"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "avatar": {
    "exports": [
      "Avatar",
      "AvatarGroup"
    ],
    "interfaces": [
      {
        "name": "AvatarProps",
        "description": "",
        "props": [
          {
            "name": "src",
            "type": "string | ImageAsset",
            "required": false,
            "defaultValue": null,
            "description": "Image source URL or imported asset.",
            "isEvent": false
          },
          {
            "name": "name",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "User name used for initials fallback and accessibility label.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "AvatarSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier aligned with Sail tokens (`sm` 24pt, `md` 32pt default, `lg` 40pt, `xl` 64pt).",
            "isEvent": false
          },
          {
            "name": "shape",
            "type": "AvatarShape",
            "required": false,
            "defaultValue": null,
            "description": "Corner geometry (`circle` default or `square`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name override.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "AvatarGroupProps",
        "description": "",
        "props": [
          {
            "name": "limit",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Maximum avatars shown before overflow pill.",
            "isEvent": false
          },
          {
            "name": "total",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Total count override when backed by a larger collection.",
            "isEvent": false
          },
          {
            "name": "overflowLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Custom overflow text (auto-computed as `+{total - limit}` when `total` and `limit` are set).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible group label.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Avatar children.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "AvatarSize",
        "definition": "\"sm\" | \"md\" | \"lg\" | \"xl\"",
        "description": ""
      },
      {
        "name": "AvatarShape",
        "definition": "\"circle\" | \"square\"",
        "description": ""
      }
    ]
  },
  "data-table": {
    "exports": [
      "DataTable"
    ],
    "interfaces": [],
    "types": [
      {
        "name": "DataTableDensity",
        "definition": "\"compact\" | \"default\" | \"comfortable\"",
        "description": ""
      }
    ]
  },
  "collapse": {
    "exports": [
      "Collapse",
      "CollapseItem"
    ],
    "interfaces": [
      {
        "name": "CollapseProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string[]",
            "required": true,
            "defaultValue": null,
            "description": "Controlled array of expanded item keys.",
            "isEvent": false
          },
          {
            "name": "multiple",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow several panels to stay open simultaneously (default: `true`; set `false` for accordion mode).",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Renders an outer card border around the collapse list (default: `true`).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables toggling all panels.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "`<CollapseItem>` children.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string[] }) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called with the next array of open item keys.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "CollapseItemProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable key matching `Collapse.value`.",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Header title text.",
            "isEvent": false
          },
          {
            "name": "subtitle",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional secondary subtitle beside or under the title.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon in the header.",
            "isEvent": false
          },
          {
            "name": "extra",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional trailing slot rendered on the right of the header.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables expanding/collapsing this panel.",
            "isEvent": false
          },
          {
            "name": "keepMounted",
            "type": "boolean",
            "required": false,
            "defaultValue": "false",
            "description": "Keep panel content mounted while collapsed (default: `false`).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Panel body content.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "statistic": {
    "exports": [
      "Statistic"
    ],
    "interfaces": [
      {
        "name": "StatisticProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Metric label shown above the figure.",
            "isEvent": false
          },
          {
            "name": "value",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Formatted primary metric value (rendered with `tabular-nums`).",
            "isEvent": false
          },
          {
            "name": "prefix",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading affix (e.g. `\"HKD\"`, `\"$\"`).",
            "isEvent": false
          },
          {
            "name": "suffix",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional trailing unit (e.g. `\"%\"`, `\"ms\"`).",
            "isEvent": false
          },
          {
            "name": "trend",
            "type": "StatisticTrend",
            "required": false,
            "defaultValue": null,
            "description": "Optional trend direction with icon and semantic color.",
            "isEvent": false
          },
          {
            "name": "delta",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional delta text beside the trend arrow (e.g. `\"+4.2%\"`).",
            "isEvent": false
          },
          {
            "name": "caption",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional helper caption below the metric.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "StatisticTrend",
        "definition": "\"up\" | \"down\" | \"flat\"",
        "description": ""
      }
    ]
  },
  "descriptions": {
    "exports": [
      "Descriptions"
    ],
    "interfaces": [
      {
        "name": "DescriptionItem",
        "description": "",
        "props": [
          {
            "name": "key",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable identifier for the entry.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Field label.",
            "isEvent": false
          },
          {
            "name": "value",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Formatted text value (or pass `content` for custom elements like `<Tag>`).",
            "isEvent": false
          },
          {
            "name": "content",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Custom value element (takes precedence over `value`).",
            "isEvent": false
          },
          {
            "name": "mono",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Mark numeric/code value as selectable and tabular-aligned.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "DescriptionsProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional heading above the description list.",
            "isEvent": false
          },
          {
            "name": "items",
            "type": "DescriptionItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Key-value items rendered in balanced rows.",
            "isEvent": false
          },
          {
            "name": "columns",
            "type": "1 | 2 | 3",
            "required": false,
            "defaultValue": null,
            "description": "Number of columns per row (`1`, `2` default, `3`).",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "false",
            "description": "Bordered Sail table-like presentation (default: `false`).",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "empty": {
    "exports": [
      "Empty"
    ],
    "interfaces": [
      {
        "name": "EmptyProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Headline describing the empty state.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional guidance explaining why it is empty or what to do next.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": "\"inbox\"",
            "description": "Icon rendered inside the Sail empty-state emblem (default: `\"inbox\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "EmptySize",
            "required": false,
            "defaultValue": null,
            "description": "Vertical breathing room tier (`sm`, `md` default, `lg`).",
            "isEvent": false
          },
          {
            "name": "actions",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional primary/secondary action buttons.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "EmptySize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "alert": {
    "exports": [
      "Alert"
    ],
    "interfaces": [
      {
        "name": "AlertProps",
        "description": "",
        "props": [
          {
            "name": "tone",
            "type": "AlertTone",
            "required": false,
            "defaultValue": "\"info\"",
            "description": "Semantic severity (default: `\"info\"`).",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Primary alert message or title.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional supporting details or recovery steps.",
            "isEvent": false
          },
          {
            "name": "showIcon",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Show leading semantic icon (default: `true`).",
            "isEvent": false
          },
          {
            "name": "action",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional inline action button(s).",
            "isEvent": false
          },
          {
            "name": "closable",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Show a dismiss button and call `onClose`.",
            "isEvent": false
          },
          {
            "name": "onClose",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when the alert is dismissed.",
            "isEvent": true
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "AlertTone",
        "definition": "\"info\" | \"success\" | \"warning\" | \"danger\"",
        "description": ""
      }
    ]
  },
  "dialog": {
    "exports": [
      "Dialog",
      "confirmAction"
    ],
    "interfaces": [
      {
        "name": "DialogProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Controlled visibility of the dialog.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": true,
            "defaultValue": null,
            "description": "Keeps controlled `open` in sync on Escape, backdrop press, or close button.",
            "isEvent": true
          },
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Dialog title shown in header and exposed as `accessibilityLabel`.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional subtitle exposed as `accessibilityDescription`.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "DialogSize",
            "required": false,
            "defaultValue": null,
            "description": "Sail width tier (`sm` 480pt default, `md` 640pt, `lg` 800pt).",
            "isEvent": false
          },
          {
            "name": "closable",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Show top-right close button (default: `true`).",
            "isEvent": false
          },
          {
            "name": "closeOnEscape",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow Escape to close (default: `true`).",
            "isEvent": false
          },
          {
            "name": "closeOnBackdropPress",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow clicking outside to close (default: `true`).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Dialog body content.",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Footer actions (Cancel first, primary verb last).",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "ConfirmOptions",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Specific action & object in the title (e.g. `\"Delete workspace “Acme”?\"`).",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Consequence copy (e.g. `\"This cannot be undone.\"`).",
            "isEvent": false
          },
          {
            "name": "confirmLabel",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Verb label for the confirm button (e.g. `\"Delete\"`).",
            "isEvent": false
          },
          {
            "name": "cancelLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Cancel\"",
            "description": "Label for cancel button (default: `\"Cancel\"`).",
            "isEvent": false
          },
          {
            "name": "destructive",
            "type": "boolean",
            "required": false,
            "defaultValue": "false",
            "description": "Mark confirm action destructive (default: `false`).",
            "isEvent": false
          },
          {
            "name": "presentation",
            "type": "AlertDialogPresentation",
            "required": false,
            "defaultValue": "\"alert\"",
            "description": "Native alert dialog or mobile action sheet presentation (default: `\"alert\"`).",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "DialogSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "drawer": {
    "exports": [
      "Drawer"
    ],
    "interfaces": [
      {
        "name": "DrawerProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Controlled open state.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": true,
            "defaultValue": null,
            "description": "Syncs controlled state when closed by Escape, backdrop press, or close button.",
            "isEvent": true
          },
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Drawer title shown in the header and used as `accessibilityLabel`.",
            "isEvent": false
          },
          {
            "name": "subtitle",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional subtitle under the title.",
            "isEvent": false
          },
          {
            "name": "side",
            "type": "Placement",
            "required": false,
            "defaultValue": "\"right\"",
            "description": "Edge the drawer slides from (default: `\"right\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "DrawerSize",
            "required": false,
            "defaultValue": null,
            "description": "Width tier for left/right drawers (`sm` 400pt, `md` 520pt default, `lg` 720pt).",
            "isEvent": false
          },
          {
            "name": "closable",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Show top-right close icon button (default: `true`).",
            "isEvent": false
          },
          {
            "name": "closeOnEscape",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow Escape dismissal (default: `true`).",
            "isEvent": false
          },
          {
            "name": "closeOnBackdropPress",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow backdrop dismissal (default: `true`).",
            "isEvent": false
          },
          {
            "name": "scroll",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Wraps children in a padded vertical Scroll view (default: `true`). Set `false` for custom scroll regions.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Scrollable body content.",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional pinned footer actions.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "DrawerSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "popover": {
    "exports": [
      "Popover"
    ],
    "interfaces": [
      {
        "name": "PopoverProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Controlled open state.",
            "isEvent": false
          },
          {
            "name": "defaultOpen",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Default open state when uncontrolled.",
            "isEvent": false
          },
          {
            "name": "placement",
            "type": "Placement",
            "required": false,
            "defaultValue": "\"bottom\"",
            "description": "Placement relative to trigger (default: `\"bottom\"`).",
            "isEvent": false
          },
          {
            "name": "align",
            "type": "Align",
            "required": false,
            "defaultValue": "\"start\"",
            "description": "Alignment along trigger edge (default: `\"start\"`).",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional header title inside the popover card.",
            "isEvent": false
          },
          {
            "name": "trigger",
            "type": "JSX.Element",
            "required": true,
            "defaultValue": null,
            "description": "Trigger element anchoring the popover.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Popover body content.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes on the popover host.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(event: { open: boolean }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when open state changes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "popconfirm": {
    "exports": [
      "Popconfirm"
    ],
    "interfaces": [
      {
        "name": "PopconfirmProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Short confirmation question naming the action and object.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional supporting consequence explanation.",
            "isEvent": false
          },
          {
            "name": "tone",
            "type": "PopconfirmTone",
            "required": false,
            "defaultValue": "\"warning\"",
            "description": "Severity tone controlling icon and confirm button treatment (default: `\"warning\"`).",
            "isEvent": false
          },
          {
            "name": "confirmLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Confirm\"",
            "description": "Verb label on the confirm button (default: `\"Confirm\"`).",
            "isEvent": false
          },
          {
            "name": "cancelLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Cancel\"",
            "description": "Label on the cancel button (default: `\"Cancel\"`).",
            "isEvent": false
          },
          {
            "name": "placement",
            "type": "Placement",
            "required": false,
            "defaultValue": "\"top\"",
            "description": "Placement relative to trigger (default: `\"top\"`).",
            "isEvent": false
          },
          {
            "name": "align",
            "type": "Align",
            "required": false,
            "defaultValue": "\"center\"",
            "description": "Alignment along edge (default: `\"center\"`).",
            "isEvent": false
          },
          {
            "name": "trigger",
            "type": "JSX.Element",
            "required": true,
            "defaultValue": null,
            "description": "Trigger element that opens the confirmation popover.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes on the host.",
            "isEvent": false
          },
          {
            "name": "onConfirm",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when the user confirms.",
            "isEvent": true
          },
          {
            "name": "onCancel",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when the user cancels.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "PopconfirmTone",
        "definition": "\"warning\" | \"danger\" | \"info\"",
        "description": ""
      }
    ]
  },
  "tooltip": {
    "exports": [
      "Tooltip"
    ],
    "interfaces": [
      {
        "name": "TooltipProps",
        "description": "",
        "props": [
          {
            "name": "content",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Short explanatory text shown when hovering or focusing the owner control.",
            "isEvent": false
          },
          {
            "name": "shortcut",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional keyboard shortcut rendered in monospace beside the label.",
            "isEvent": false
          },
          {
            "name": "placement",
            "type": "Placement",
            "required": false,
            "defaultValue": "\"top\"",
            "description": "Placement relative to owner control (default: `\"top\"`).",
            "isEvent": false
          },
          {
            "name": "align",
            "type": "Align",
            "required": false,
            "defaultValue": "\"center\"",
            "description": "Alignment along edge (default: `\"center\"`).",
            "isEvent": false
          },
          {
            "name": "delay",
            "type": "number",
            "required": false,
            "defaultValue": "400",
            "description": "Hover rest delay in milliseconds (default: `400`).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables tooltip display.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "toast": {
    "exports": [
      "ToastViewport",
      "toast"
    ],
    "interfaces": [
      {
        "name": "ToastOptions",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Primary message text.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional supporting detail line.",
            "isEvent": false
          },
          {
            "name": "tone",
            "type": "ToastTone",
            "required": false,
            "defaultValue": "\"info\"",
            "description": "Semantic severity (default: `\"info\"`).",
            "isEvent": false
          },
          {
            "name": "duration",
            "type": "number",
            "required": false,
            "defaultValue": "3200",
            "description": "Auto-dismiss delay in ms (`0` disables auto-dismiss; default: `3200`).",
            "isEvent": false
          },
          {
            "name": "actionLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional inline action button label.",
            "isEvent": false
          },
          {
            "name": "onAction",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when the action button is pressed.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "ToastViewportProps",
        "description": "",
        "props": [
          {
            "name": "placement",
            "type": "Anchor",
            "required": false,
            "defaultValue": "\"topCenter\"",
            "description": "Viewport edge anchor (defaults to `\"topCenter\"` on mobile and `\"bottomRight\"` on desktop).",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "ToastTone",
        "definition": "\"info\" | \"success\" | \"warning\" | \"danger\"",
        "description": ""
      }
    ]
  },
  "progress": {
    "exports": [
      "Progress"
    ],
    "interfaces": [
      {
        "name": "ProgressProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Completion percentage from `0` to `100`.",
            "isEvent": false
          },
          {
            "name": "indeterminate",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Unknown duration / indeterminate state.",
            "isEvent": false
          },
          {
            "name": "tone",
            "type": "ProgressTone",
            "required": false,
            "defaultValue": "\"brand\"",
            "description": "Semantic bar color (default: `\"brand\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "ProgressSize",
            "required": false,
            "defaultValue": null,
            "description": "Track height (`sm` 4pt, `md` 6pt default, `lg` 10pt).",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading label shown above the track.",
            "isEvent": false
          },
          {
            "name": "showValue",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Show numeric percentage readout (default: `true` when determinate).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name override.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "ProgressTone",
        "definition": "\"brand\" | \"success\" | \"warning\" | \"danger\"",
        "description": ""
      },
      {
        "name": "ProgressSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "loading": {
    "exports": [
      "Spinner",
      "Loading"
    ],
    "interfaces": [
      {
        "name": "SpinnerProps",
        "description": "",
        "props": [
          {
            "name": "size",
            "type": "LoadingSize",
            "required": false,
            "defaultValue": null,
            "description": "Spinner size (`sm` 14pt, `md` 24pt default, `lg` 32pt).",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional status label shown beside or below the spinner.",
            "isEvent": false
          },
          {
            "name": "direction",
            "type": "\"horizontal\" | \"vertical\"",
            "required": false,
            "defaultValue": "\"horizontal\"",
            "description": "Layout direction when `label` is set (default: `\"horizontal\"`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Loading\"",
            "description": "Accessible loading label (default: `\"Loading\"`).",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "LoadingProps",
        "description": "",
        "props": [
          {
            "name": "loading",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Whether the loading overlay is active.",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "LoadingSize",
            "required": false,
            "defaultValue": "\"md\"",
            "description": "Spinner size (default: `\"md\"`).",
            "isEvent": false
          },
          {
            "name": "tip",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional status text below the spinner.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Wrapped region preserved beneath the translucent Sail overlay.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "LoadingSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "skeleton": {
    "exports": [
      "Skeleton",
      "SkeletonText"
    ],
    "interfaces": [
      {
        "name": "SkeletonProps",
        "description": "",
        "props": [
          {
            "name": "shape",
            "type": "\"rect\" | \"circle\"",
            "required": false,
            "defaultValue": null,
            "description": "Shape geometry (`rect` uses `--radius`, `circle` uses `--radius-full`).",
            "isEvent": false
          },
          {
            "name": "animated",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disable pulse animation (also automatically pauses under reduced motion).",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes setting width and height (e.g. `\"h-4 w-48\"`).",
            "isEvent": false
          }
        ]
      },
      {
        "name": "SkeletonTextProps",
        "description": "",
        "props": [
          {
            "name": "lines",
            "type": "number",
            "required": false,
            "defaultValue": "3",
            "description": "Number of placeholder lines (default: `3`).",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "result": {
    "exports": [
      "Result"
    ],
    "interfaces": [
      {
        "name": "ResultProps",
        "description": "",
        "props": [
          {
            "name": "status",
            "type": "ResultStatus",
            "required": false,
            "defaultValue": "\"info\"",
            "description": "Semantic outcome status (default: `\"info\"`).",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Primary headline stating what happened.",
            "isEvent": false
          },
          {
            "name": "subtitle",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Supporting explanation or next-step guidance.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional custom icon override.",
            "isEvent": false
          },
          {
            "name": "actions",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Primary / secondary action buttons below the copy.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional extra detail region rendered below actions.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "ResultStatus",
        "definition": "\"success\" | \"error\" | \"warning\" | \"info\" | \"forbidden\" | \"not-found\"",
        "description": ""
      }
    ]
  },
  "command-palette": {
    "exports": [
      "Command",
      "CommandPalette"
    ],
    "interfaces": [
      {
        "name": "CommandProps",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "CommandItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Searchable command list (supports `group`, `keywords`, `shortcut`, `checked`, `disabled`).",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": "\"Type a command or search…\"",
            "description": "Search field placeholder (default: `\"Type a command or search…\"`).",
            "isEvent": false
          },
          {
            "name": "autoFocus",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Focus the search field automatically when mounted (default: `true`).",
            "isEvent": false
          },
          {
            "name": "header",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional header above the search bar.",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional footer below the results list.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Command palette\"",
            "description": "Accessible name (default: `\"Command palette\"`).",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onSelect",
            "type": "(event: { id: string }) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called when a command is chosen by press or Enter.",
            "isEvent": true
          },
          {
            "name": "onCancel",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Called on Escape when the query is empty.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "CommandPaletteProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Controlled open state.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": true,
            "defaultValue": null,
            "description": "Keeps open state in sync on Escape, backdrop press, or command selection.",
            "isEvent": true
          },
          {
            "name": "items",
            "type": "CommandItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Commands exposed in the palette.",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Search placeholder text.",
            "isEvent": false
          },
          {
            "name": "onSelect",
            "type": "(id: string) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called when a command is selected (palette automatically closes).",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "toolbar": {
    "exports": [
      "Toolbar",
      "ToolbarGroup",
      "ToolbarSeparator"
    ],
    "interfaces": [
      {
        "name": "ToolbarProps",
        "description": "",
        "props": [
          {
            "name": "axis",
            "type": "Axis",
            "required": false,
            "defaultValue": null,
            "description": "Toolbar layout axis (`\"horizontal\"` default or `\"vertical\"`).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables all controls inside the toolbar.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible toolbar name.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Toolbar buttons, groups, and separators.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "ToolbarGroupProps",
        "description": "",
        "props": [
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label for this command group.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables all controls in this group.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Grouped toolbar controls.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "split-pane": {
    "exports": [
      "SplitPane",
      "SplitPanel"
    ],
    "interfaces": [
      {
        "name": "SplitPaneProps",
        "description": "",
        "props": [
          {
            "name": "axis",
            "type": "Axis",
            "required": false,
            "defaultValue": null,
            "description": "Split direction (`\"horizontal\"` side-by-side default, or `\"vertical\"` stacked).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables dragging split handles.",
            "isEvent": false
          },
          {
            "name": "handleAccessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Resize panes\"",
            "description": "Accessible label for the resize handle (default: `\"Resize panes\"`).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "`<SplitPanel>` children.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller (width, height, flex).",
            "isEvent": false
          },
          {
            "name": "onResize",
            "type": "(event: { sizes: number[] }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called with the updated sizes when panes resize.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "SplitPanelProps",
        "description": "",
        "props": [
          {
            "name": "size",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Initial or controlled size in points.",
            "isEvent": false
          },
          {
            "name": "minSize",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Minimum pane size in points.",
            "isEvent": false
          },
          {
            "name": "maxSize",
            "type": "number",
            "required": false,
            "defaultValue": null,
            "description": "Maximum pane size in points.",
            "isEvent": false
          },
          {
            "name": "fixed",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Locks pane size while other panes absorb window resizes.",
            "isEvent": false
          },
          {
            "name": "visible",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Shows or collapses this pane (default: `true`).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Pane content.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes on the pane surface.",
            "isEvent": false
          },
          {
            "name": "onResize",
            "type": "(event: { size: number }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when this pane's size changes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "tree": {
    "exports": [
      "Tree"
    ],
    "interfaces": [
      {
        "name": "TreeProps",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "TreeItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Hierarchical tree items.",
            "isEvent": false
          },
          {
            "name": "expanded",
            "type": "string[]",
            "required": false,
            "defaultValue": null,
            "description": "Controlled expanded node IDs.",
            "isEvent": false
          },
          {
            "name": "defaultExpanded",
            "type": "string[]",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled expanded node IDs.",
            "isEvent": false
          },
          {
            "name": "selected",
            "type": "string | null",
            "required": false,
            "defaultValue": null,
            "description": "Controlled selected node ID.",
            "isEvent": false
          },
          {
            "name": "defaultSelected",
            "type": "string | null",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled selected node ID.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables interaction.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Tree\"",
            "description": "Accessible tree label (default: `\"Tree\"`).",
            "isEvent": false
          },
          {
            "name": "header",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional header slot above the tree rows.",
            "isEvent": false
          },
          {
            "name": "empty",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional empty slot when `items` is empty.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onExpandedChange",
            "type": "(event: { expanded: string[] }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when expanded nodes change.",
            "isEvent": true
          },
          {
            "name": "onSelectedChange",
            "type": "(event: { selected: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when selection changes.",
            "isEvent": true
          },
          {
            "name": "onAction",
            "type": "(event: { id: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called on double-press / Enter activation of a leaf item.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "context-menu": {
    "exports": [
      "ContextMenu"
    ],
    "interfaces": [
      {
        "name": "ContextMenuProps",
        "description": "",
        "props": [
          {
            "name": "trigger",
            "type": "JSX.Element",
            "required": true,
            "defaultValue": null,
            "description": "Region that opens the context menu on secondary click (or long press on touch).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "`MenuItem`, `MenuSeparator`, `MenuGroupLabel`, and `Submenu` children.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables opening the context menu.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes on the host container.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(event: { open: boolean }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when open state changes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "shortcut-input": {
    "exports": [
      "ShortcutInput"
    ],
    "interfaces": [
      {
        "name": "ShortcutInputProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string | null",
            "required": false,
            "defaultValue": null,
            "description": "Controlled keystroke string (e.g. `\"mod+k\"`).",
            "isEvent": false
          },
          {
            "name": "defaultValue",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Initial uncontrolled keystroke.",
            "isEvent": false
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "defaultValue": "\"Press shortcut…\"",
            "description": "Placeholder shown while unset (default: `\"Press shortcut…\"`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "InputSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier matching Sail Button/Input (`sm`, `md` default, `lg`).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables recording.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Keyboard shortcut\"",
            "description": "Accessible name (default: `\"Keyboard shortcut\"`).",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(event: { value: string }) => void",
            "required": false,
            "defaultValue": null,
            "description": "Called when the user records or clears a shortcut.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "nav-bar": {
    "exports": [
      "NavBar"
    ],
    "interfaces": [
      {
        "name": "NavBarProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Page title centered in the mobile navigation bar.",
            "isEvent": false
          },
          {
            "name": "subtitle",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional subtitle displayed below the title.",
            "isEvent": false
          },
          {
            "name": "showBack",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows a leading back button (`44pt` touch target).",
            "isEvent": false
          },
          {
            "name": "backLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional text beside the back chevron (e.g. `\"Back\"`).",
            "isEvent": false
          },
          {
            "name": "left",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Custom leading slot (overrides `showBack` when provided).",
            "isEvent": false
          },
          {
            "name": "right",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Custom trailing action slot (icon buttons or text action).",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Draws bottom hairline border (default: `true`).",
            "isEvent": false
          },
          {
            "name": "onBack",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when the back button is activated.",
            "isEvent": true
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "tab-bar": {
    "exports": [
      "TabBar"
    ],
    "interfaces": [
      {
        "name": "MobileTabItem",
        "description": "",
        "props": [
          {
            "name": "key",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable tab key.",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Short tab label under the icon.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": true,
            "defaultValue": null,
            "description": "Icon name from Sail SVG icon set.",
            "isEvent": false
          },
          {
            "name": "selectedIcon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional filled/active icon variant when selected.",
            "isEvent": false
          },
          {
            "name": "badge",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional badge string (`\"3\"`, `\"New\"`) or `\"\"` for a dot badge.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "TabBarProps",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "MobileTabItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Bottom navigation destinations (typically 3–5 tabs).",
            "isEvent": false
          },
          {
            "name": "activeKey",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Controlled active tab key.",
            "isEvent": false
          },
          {
            "name": "native",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Use native `nsh/mobile` `TabBar` on iOS/Android when `true` (default: `true`).",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Shows top hairline divider (default: `true`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible navigation bar label.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(key: string) => void",
            "required": true,
            "defaultValue": null,
            "description": "Invoked when the user switches tab.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": []
  },
  "cell": {
    "exports": [
      "Cell",
      "CellGroup"
    ],
    "interfaces": [
      {
        "name": "CellProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Primary row label.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional secondary description below the title.",
            "isEvent": false
          },
          {
            "name": "value",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional trailing text value (e.g. current selection or metadata).",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "extra",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Custom trailing slot (e.g. `<Switch />`, `<Tag />`, or `<Badge />`).",
            "isEvent": false
          },
          {
            "name": "arrow",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Displays a trailing disclosure chevron (`arrow-right`).",
            "isEvent": false
          },
          {
            "name": "clickable",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Renders the row as an interactive button (also enabled automatically when `onPress` is provided).",
            "isEvent": false
          },
          {
            "name": "destructive",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Marks title as destructive (`text-destructive`).",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables interaction and dims text.",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Draws bottom inset hairline separator (default: `true`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name override.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onPress",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when an interactive cell is pressed.",
            "isEvent": true
          }
        ]
      },
      {
        "name": "CellGroupProps",
        "description": "",
        "props": [
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional section header above the group.",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional explanatory footer below the group.",
            "isEvent": false
          },
          {
            "name": "inset",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Inset rounded card presentation (default: `true`).",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "`<Cell>` children.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "popup": {
    "exports": [
      "Popup",
      "Overlay"
    ],
    "interfaces": [
      {
        "name": "PopupProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Controlled open visibility.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": true,
            "defaultValue": null,
            "description": "Syncs controlled state on backdrop press, swipe, Escape, or close button.",
            "isEvent": true
          },
          {
            "name": "side",
            "type": "Placement",
            "required": false,
            "defaultValue": "\"bottom\"",
            "description": "Screen edge the popup slides from (default: `\"bottom\"`).",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional header title (also used as `accessibilityLabel`).",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional subtitle below the title.",
            "isEvent": false
          },
          {
            "name": "round",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Rounded corners on the open edge (default: `true`).",
            "isEvent": false
          },
          {
            "name": "grabber",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Shows a drag grabber pill on bottom popups (default: `true` for bottom).",
            "isEvent": false
          },
          {
            "name": "closeOnSwipe",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allows downward swipe to dismiss on bottom popups (default: `true` for bottom).",
            "isEvent": false
          },
          {
            "name": "detents",
            "type": "SheetDetent[]",
            "required": false,
            "defaultValue": null,
            "description": "Optional snap detents for bottom sheets (e.g. `[\"medium\", \"large\"]`).",
            "isEvent": false
          },
          {
            "name": "closable",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Shows top-right close button when header is shown (default: `true`).",
            "isEvent": false
          },
          {
            "name": "closeOnEscape",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow Escape/Android Back dismissal (default: `true`).",
            "isEvent": false
          },
          {
            "name": "closeOnBackdropPress",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow backdrop tap dismissal (default: `true`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible dialog name when `title` is omitted.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Popup body content.",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional sticky footer slot.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "OverlayProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Controlled scrim visibility.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": true,
            "defaultValue": null,
            "description": "Syncs controlled state on backdrop press or Escape/Back.",
            "isEvent": true
          },
          {
            "name": "closeOnBackdropPress",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow dismissing when pressing the backdrop scrim (default: `true`).",
            "isEvent": false
          },
          {
            "name": "closeOnEscape",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Allow Escape/Back dismissal (default: `true`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible label for the modal overlay.",
            "isEvent": false
          },
          {
            "name": "children",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Centered content rendered above the scrim.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "action-sheet": {
    "exports": [
      "ActionSheet"
    ],
    "interfaces": [
      {
        "name": "ActionSheetAction",
        "description": "",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable action identifier.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Action label text.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional supporting sublabel below the label.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional leading icon.",
            "isEvent": false
          },
          {
            "name": "destructive",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Destructive action styled in `text-destructive`.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables selection.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "ActionSheetProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Controlled open visibility.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": true,
            "defaultValue": null,
            "description": "Syncs controlled state on dismiss or selection.",
            "isEvent": true
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional title explaining the sheet's context.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional secondary description below the title.",
            "isEvent": false
          },
          {
            "name": "actions",
            "type": "ActionSheetAction[]",
            "required": true,
            "defaultValue": null,
            "description": "Ordered list of touch-sized action rows.",
            "isEvent": false
          },
          {
            "name": "cancelLabel",
            "type": "string | null",
            "required": false,
            "defaultValue": "\"Cancel\"",
            "description": "Label for the separated cancel button (default: `\"Cancel\"`). Set `null` to hide.",
            "isEvent": false
          },
          {
            "name": "onSelect",
            "type": "(action: ActionSheetAction) => void",
            "required": true,
            "defaultValue": null,
            "description": "Invoked when an action is selected.",
            "isEvent": true
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "notice-bar": {
    "exports": [
      "NoticeBar"
    ],
    "interfaces": [
      {
        "name": "NoticeBarProps",
        "description": "",
        "props": [
          {
            "name": "text",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Announcement text displayed in the bar.",
            "isEvent": false
          },
          {
            "name": "tone",
            "type": "NoticeBarTone",
            "required": false,
            "defaultValue": "\"warning\"",
            "description": "Semantic tone (default: `\"warning\"`).",
            "isEvent": false
          },
          {
            "name": "mode",
            "type": "NoticeBarMode",
            "required": false,
            "defaultValue": null,
            "description": "Trailing interaction mode (`\"default\"`, `\"link\"` chevron, or `\"closable\"`).",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": false,
            "defaultValue": null,
            "description": "Optional custom leading icon override.",
            "isEvent": false
          },
          {
            "name": "wrap",
            "type": "boolean",
            "required": false,
            "defaultValue": "false",
            "description": "Wrap long text across multiple lines instead of single-line truncation (default: `false`).",
            "isEvent": false
          },
          {
            "name": "actionLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional trailing text action label.",
            "isEvent": false
          },
          {
            "name": "onAction",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when pressing the bar in `\"link\"` mode or pressing `actionLabel`.",
            "isEvent": true
          },
          {
            "name": "onClose",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when dismissing the bar in `\"closable\"` mode.",
            "isEvent": true
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": [
      {
        "name": "NoticeBarTone",
        "definition": "\"warning\" | \"info\" | \"success\" | \"danger\"",
        "description": ""
      },
      {
        "name": "NoticeBarMode",
        "definition": "\"default\" | \"link\" | \"closable\"",
        "description": ""
      }
    ]
  },
  "picker": {
    "exports": [
      "Picker"
    ],
    "interfaces": [
      {
        "name": "PickerOption",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Option value.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Visible option label.",
            "isEvent": false
          },
          {
            "name": "description",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional secondary hint text.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables selecting this option.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "PickerColumn",
        "description": "",
        "props": [
          {
            "name": "key",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Column identifier.",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional column header label (for multi-column pickers).",
            "isEvent": false
          },
          {
            "name": "options",
            "type": "PickerOption[]",
            "required": true,
            "defaultValue": null,
            "description": "Selectable options in this column.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "PickerProps",
        "description": "",
        "props": [
          {
            "name": "open",
            "type": "boolean",
            "required": true,
            "defaultValue": null,
            "description": "Controlled open visibility of the picker sheet.",
            "isEvent": false
          },
          {
            "name": "onOpenChange",
            "type": "(open: boolean) => void",
            "required": true,
            "defaultValue": null,
            "description": "Syncs open state on Cancel, Confirm, Escape, or backdrop dismiss.",
            "isEvent": true
          },
          {
            "name": "columns",
            "type": "PickerColumn[]",
            "required": true,
            "defaultValue": null,
            "description": "One or more selectable columns (single column for simple choice, multi-column for compound values).",
            "isEvent": false
          },
          {
            "name": "value",
            "type": "string[]",
            "required": true,
            "defaultValue": null,
            "description": "Controlled selected values (one string per column).",
            "isEvent": false
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Header title shown between Cancel and Confirm.",
            "isEvent": false
          },
          {
            "name": "confirmLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Confirm\"",
            "description": "Confirm button label (default: `\"Confirm\"`).",
            "isEvent": false
          },
          {
            "name": "cancelLabel",
            "type": "string",
            "required": false,
            "defaultValue": "\"Cancel\"",
            "description": "Cancel button label (default: `\"Cancel\"`).",
            "isEvent": false
          },
          {
            "name": "onConfirm",
            "type": "(values: string[]) => void",
            "required": true,
            "defaultValue": null,
            "description": "Invoked when Confirm is pressed with the chosen column values.",
            "isEvent": true
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "stepper": {
    "exports": [
      "Stepper"
    ],
    "interfaces": [
      {
        "name": "StepperProps",
        "description": "",
        "props": [
          {
            "name": "value",
            "type": "number",
            "required": true,
            "defaultValue": null,
            "description": "Controlled numeric value.",
            "isEvent": false
          },
          {
            "name": "min",
            "type": "number",
            "required": false,
            "defaultValue": "0",
            "description": "Minimum allowed value (default: `0`).",
            "isEvent": false
          },
          {
            "name": "max",
            "type": "number",
            "required": false,
            "defaultValue": "999",
            "description": "Maximum allowed value (default: `999`).",
            "isEvent": false
          },
          {
            "name": "step",
            "type": "number",
            "required": false,
            "defaultValue": "1",
            "description": "Step increment/decrement amount (default: `1`).",
            "isEvent": false
          },
          {
            "name": "size",
            "type": "StepperSize",
            "required": false,
            "defaultValue": null,
            "description": "Size tier (`sm`, `md` default, `lg`). Adapts automatically to touch height on mobile.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables both stepper buttons.",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name for the stepper group.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          },
          {
            "name": "onChange",
            "type": "(value: number) => void",
            "required": true,
            "defaultValue": null,
            "description": "Called whenever the numeric value changes.",
            "isEvent": true
          }
        ]
      }
    ],
    "types": [
      {
        "name": "StepperSize",
        "definition": "\"sm\" | \"md\" | \"lg\"",
        "description": ""
      }
    ]
  },
  "virtual-list": {
    "exports": [
      "VirtualList"
    ],
    "interfaces": [
      {
        "name": "VirtualListProps<T>",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "readonly T[]",
            "required": true,
            "defaultValue": null,
            "description": "Data array rendered via NSH's native virtualized `List`.",
            "isEvent": false
          },
          {
            "name": "keyExtractor",
            "type": "(item: T, index: number) => string",
            "required": true,
            "defaultValue": null,
            "description": "Stable key extractor for cell recycling.",
            "isEvent": false
          },
          {
            "name": "renderItem",
            "type": "(item: () => T, index: () => number) => JSX.Element",
            "required": true,
            "defaultValue": null,
            "description": "Row renderer (receives reactive `item()` and `index()` getters; keep per-row state in data).",
            "isEvent": false
          },
          {
            "name": "header",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional list header scrolling with the rows.",
            "isEvent": false
          },
          {
            "name": "footer",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Optional list footer (e.g. end-of-list caption or load-more spinner).",
            "isEvent": false
          },
          {
            "name": "loadingMore",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Shows loading indicator in footer while paginating.",
            "isEvent": false
          },
          {
            "name": "empty",
            "type": "JSX.Element",
            "required": false,
            "defaultValue": null,
            "description": "Shown when `items` is empty; defaults to Sail `<Empty />`.",
            "isEvent": false
          },
          {
            "name": "emptyTitle",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Empty-state title used when `empty` is omitted.",
            "isEvent": false
          },
          {
            "name": "divided",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Draws hairline separators between rows (default: `true`).",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Bordered Sail container frame (default: `true`).",
            "isEvent": false
          },
          {
            "name": "onLoadMore",
            "type": "() => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked as the user scrolls near the end of the list.",
            "isEvent": true
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name for the list.",
            "isEvent": false
          },
          {
            "name": "testID",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Stable test identifier.",
            "isEvent": false
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller (height, flex, width).",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  },
  "grid": {
    "exports": [
      "Grid"
    ],
    "interfaces": [
      {
        "name": "GridItem",
        "description": "",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Stable item identifier.",
            "isEvent": false
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "defaultValue": null,
            "description": "Short tile label.",
            "isEvent": false
          },
          {
            "name": "icon",
            "type": "IconName",
            "required": true,
            "defaultValue": null,
            "description": "Sail SVG icon name.",
            "isEvent": false
          },
          {
            "name": "iconTone",
            "type": "IconTone",
            "required": false,
            "defaultValue": "\"foreground\"",
            "description": "Optional semantic icon tone (default: `\"foreground\"`).",
            "isEvent": false
          },
          {
            "name": "badge",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Optional short badge string (`\"New\"`, `\"3\"`) or `\"\"` for a dot.",
            "isEvent": false
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "defaultValue": null,
            "description": "Disables pressing this tile.",
            "isEvent": false
          }
        ]
      },
      {
        "name": "GridProps",
        "description": "",
        "props": [
          {
            "name": "items",
            "type": "GridItem[]",
            "required": true,
            "defaultValue": null,
            "description": "Grid tiles arranged into balanced rows.",
            "isEvent": false
          },
          {
            "name": "columns",
            "type": "2 | 3 | 4 | 5",
            "required": false,
            "defaultValue": "4",
            "description": "Number of columns per row (`2 | 3 | 4 | 5`; default: `4`).",
            "isEvent": false
          },
          {
            "name": "bordered",
            "type": "boolean",
            "required": false,
            "defaultValue": "true",
            "description": "Draws hairline borders between cells (default: `true`).",
            "isEvent": false
          },
          {
            "name": "accessibilityLabel",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Accessible name for the grid.",
            "isEvent": false
          },
          {
            "name": "onSelect",
            "type": "(item: GridItem) => void",
            "required": false,
            "defaultValue": null,
            "description": "Invoked when a tile is pressed.",
            "isEvent": true
          },
          {
            "name": "class",
            "type": "string",
            "required": false,
            "defaultValue": null,
            "description": "Layout classes from caller.",
            "isEvent": false
          }
        ]
      }
    ],
    "types": []
  }
};
