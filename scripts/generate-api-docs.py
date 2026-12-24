#!/usr/bin/env python3
"""Extracts exact TypeScript props, events, and exported types from src/*.tsx into docs/src/docs/generatedApi.ts."""
import os
import re
import json

UI_DIR = "src"

COMPONENT_FILES = {
    "icon": [("Icon.tsx", None)],
    "button": [("Button.tsx", None)],
    "link": [("Link.tsx", None)],
    "divider": [("Divider.tsx", None)],
    "field": [("Field.tsx", None)],
    "input": [("Input.tsx", None)],
    "textarea": [("Textarea.tsx", None)],
    "input-number": [("InputNumber.tsx", None)],
    "search": [("Search.tsx", None)],
    "select": [("Select.tsx", None)],
    "checkbox": [("Checkbox.tsx", None)],
    "radio": [("Radio.tsx", None)],
    "switch": [("Switch.tsx", None)],
    "check-tag": [("CheckTag.tsx", None)],
    "date-picker": [("DatePicker.tsx", None)],
    "time-picker": [("TimePicker.tsx", None)],
    "slider": [("Slider.tsx", None)],
    "tabs": [("Tabs.tsx", ["Tabs", "Tab", "TabsProps", "TabProps", "TabsVariant", "TabsSize"])],
    "segmented-control": [("Tabs.tsx", ["SegmentedControl", "SegmentedControlProps", "SegmentedOption"])],
    "breadcrumb": [("Breadcrumb.tsx", None)],
    "menu": [("Menu.tsx", None)],
    "pagination": [("Pagination.tsx", None)],
    "steps": [("Steps.tsx", None)],
    "card": [("Card.tsx", None)],
    "tag": [("Tag.tsx", None)],
    "badge": [("Badge.tsx", None)],
    "avatar": [("Avatar.tsx", None)],
    "data-table": [("DataTable.tsx", None)],
    "collapse": [("Collapse.tsx", None)],
    "statistic": [("Statistic.tsx", None)],
    "descriptions": [("Descriptions.tsx", None)],
    "empty": [("Empty.tsx", None)],
    "alert": [("Alert.tsx", None)],
    "dialog": [("Dialog.tsx", None)],
    "drawer": [("Drawer.tsx", None)],
    "popover": [("Popover.tsx", None)],
    "popconfirm": [("Popconfirm.tsx", None)],
    "tooltip": [("Tooltip.tsx", None)],
    "toast": [("Toast.tsx", None)],
    "progress": [("Progress.tsx", None)],
    "loading": [("Loading.tsx", None)],
    "skeleton": [("Skeleton.tsx", None)],
    "result": [("Result.tsx", None)],
    "command-palette": [("CommandPalette.tsx", None)],
    "toolbar": [("Toolbar.tsx", None)],
    "split-pane": [("SplitPane.tsx", None)],
    "tree": [("Tree.tsx", None)],
    "context-menu": [("ContextMenu.tsx", None)],
    "shortcut-input": [("ShortcutInput.tsx", None)],
    "nav-bar": [("NavBar.tsx", None)],
    "tab-bar": [("TabBar.tsx", None)],
    "cell": [("Cell.tsx", None)],
    "popup": [("Popup.tsx", None)],
    "action-sheet": [("ActionSheet.tsx", None)],
    "notice-bar": [("NoticeBar.tsx", None)],
    "picker": [("Picker.tsx", None)],
    "stepper": [("Stepper.tsx", None)],
    "virtual-list": [("List.tsx", None)],
    "grid": [("Grid.tsx", None)],
}


def extract_default(doc: str):
    m = re.search(r"default(?:s to)?[:\s]+`([^`]+)`", doc, re.I)
    if m:
        return m.group(1)
    m = re.search(r'default[:\s]+"([^"]+)"', doc, re.I)
    if m:
        return f'"{m.group(1)}"'
    return None


def preceding_jsdoc(src: str, start_idx: int) -> str:
    prefix = src[:start_idx].rstrip()
    if not prefix.endswith("*/"):
        return ""
    open_idx = prefix.rfind("/**")
    if open_idx == -1:
        return ""
    raw = prefix[open_idx + 3 : -2]
    lines = [re.sub(r"^\s*\*\s?", "", l).strip() for l in raw.splitlines()]
    return " ".join(l for l in lines if l)


def parse_ts_file(path: str):
    with open(path, encoding="utf-8") as f:
        src = f.read()

    interfaces = []
    types = []
    exports = []

    for m in re.finditer(r"^export\s+(?:async\s+)?function\s+([A-Za-z0-9_]+)", src, re.M):
        exports.append(m.group(1))
    for m in re.finditer(r"^export\s+const\s+([A-Za-z0-9_]+)\s*=", src, re.M):
        exports.append(m.group(1))

    for m in re.finditer(r"^export\s+type\s+([A-Za-z0-9_]+(?:<[^>]+>)?)\s*=\s*([^;]+);", src, re.M):
        name, def_raw = m.group(1), m.group(2)
        definition = " ".join(def_raw.split())
        if definition.startswith("| "):
            definition = definition[2:]
        if "keyof typeof" in definition:
            continue
        doc = preceding_jsdoc(src, m.start())
        types.append({"name": name, "definition": definition, "description": doc})

    pattern = re.compile(
        r"^export\s+interface\s+([A-Za-z0-9_]+(?:<[^>]+>)?)(?:\s+extends\s+[^{]+)?\s*\{",
        re.M,
    )
    idx = 0
    while True:
        m = pattern.search(src, idx)
        if not m:
            break
        name = m.group(1)
        iface_doc = preceding_jsdoc(src, m.start())
        start = m.end()
        depth = 1
        pos = start
        while pos < len(src) and depth > 0:
            if src[pos] == "{":
                depth += 1
            elif src[pos] == "}":
                depth -= 1
            pos += 1
        body = src[start : pos - 1]
        idx = pos

        props = []
        lines = body.splitlines()
        cur_doc = []
        i = 0
        while i < len(lines):
            line = lines[i].strip()
            if not line:
                i += 1
                continue
            if line.startswith("/**"):
                cur_doc = []
                while i < len(lines):
                    l = lines[i].strip()
                    cleaned = l.replace("/**", "").replace("*/", "").lstrip("*").strip()
                    if cleaned:
                        cur_doc.append(cleaned)
                    if "*/" in l:
                        i += 1
                        break
                    i += 1
                continue
            if line.startswith("//"):
                i += 1
                continue
            prop_lines = [line]
            bdepth = line.count("{") - line.count("}") + line.count("(") - line.count(")")
            while (bdepth > 0 or not prop_lines[-1].rstrip().endswith(";")) and i + 1 < len(lines):
                i += 1
                nl = lines[i].strip()
                prop_lines.append(nl)
                bdepth += nl.count("{") - nl.count("}") + nl.count("(") - nl.count(")")
            stmt = " ".join(prop_lines).rstrip(";").strip()
            pm = re.match(r"^([A-Za-z0-9_]+)(\??)\s*:\s*([\s\S]+)$", stmt)
            if pm:
                pname, opt, ptype = pm.group(1), pm.group(2), " ".join(pm.group(3).split())
                pdoc = " ".join(cur_doc).strip()
                pdef = extract_default(pdoc)
                props.append(
                    {
                        "name": pname,
                        "type": ptype,
                        "required": opt != "?",
                        "defaultValue": pdef,
                        "description": pdoc,
                        "isEvent": pname.startswith("on") and len(pname) > 2 and pname[2].isupper(),
                    }
                )
            cur_doc = []
            i += 1

        interfaces.append({"name": name, "description": iface_doc, "props": props})

    return {"exports": exports, "interfaces": interfaces, "types": types}


def main():
    result = {}
    for comp_id, file_specs in COMPONENT_FILES.items():
        comp_exports = []
        comp_interfaces = []
        comp_types = []
        for fname, allow in file_specs:
            parsed = parse_ts_file(os.path.join(UI_DIR, fname))
            for ex in parsed["exports"]:
                if allow is None or ex in allow:
                    if ex not in comp_exports:
                        comp_exports.append(ex)
            for iface in parsed["interfaces"]:
                base_name = iface["name"].split("<")[0]
                if allow is None or base_name in allow:
                    comp_interfaces.append(iface)
            for t in parsed["types"]:
                base_name = t["name"].split("<")[0]
                if allow is None or base_name in allow:
                    comp_types.append(t)
        result[comp_id] = {
            "exports": comp_exports,
            "interfaces": comp_interfaces,
            "types": comp_types,
        }

    os.makedirs("docs/src/docs", exist_ok=True)
    with open("docs/src/docs/generatedApi.ts", "w", encoding="utf-8") as f:
        f.write(
            "// Auto-extracted by scripts/generate-api-docs.py from src/*.tsx.\n"
            "// Contains exact TypeScript props, events, defaults, and exported types.\n"
            'import type { ComponentId } from "../store";\n\n'
            "export interface ApiPropDoc {\n"
            "  name: string;\n"
            "  type: string;\n"
            "  required: boolean;\n"
            "  defaultValue: string | null;\n"
            "  description: string;\n"
            "  isEvent: boolean;\n"
            "}\n\n"
            "export interface ApiInterfaceDoc {\n"
            "  name: string;\n"
            "  description: string;\n"
            "  props: ApiPropDoc[];\n"
            "}\n\n"
            "export interface ApiTypeDoc {\n"
            "  name: string;\n"
            "  definition: string;\n"
            "  description: string;\n"
            "}\n\n"
            "export interface GeneratedComponentApi {\n"
            "  exports: string[];\n"
            "  interfaces: ApiInterfaceDoc[];\n"
            "  types: ApiTypeDoc[];\n"
            "}\n\n"
            "export const GENERATED_COMPONENT_API: Partial<Record<ComponentId, GeneratedComponentApi>> = "
        )
        f.write(json.dumps(result, ensure_ascii=False, indent=2))
        f.write(";\n")

    max_desc = max(
        (len(t["description"]) for c in result.values() for t in c["types"]),
        default=0,
    )
    print(f"Generated {len(result)} components cleanly. Max type description len = {max_desc}.")


if __name__ == "__main__":
    main()
