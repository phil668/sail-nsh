import { Clipboard, computed, effect, signal, Text, View } from "nsh";
import type { ComponentId } from "../store";
import {
  Button,
  Card,
  Empty,
  Icon,
  Input,
  isCompactViewport,
  SegmentedControl,
  Tag,
  toast,
} from "sail-nsh";
import { COMPONENT_API_GUIDES, type ApiMethodDoc } from "./apiGuides";
import {
  GENERATED_COMPONENT_API,
  type ApiInterfaceDoc,
  type ApiTypeDoc,
} from "./generatedApi";

type PropFilterKind = "all" | "props" | "events";

function CodeSnippetBox(props: {
  label: string;
  code: string;
  copyAccessibilityLabel: string;
  copyToast: string;
}) {
  const copied = signal(false);

  const handleCopy = async () => {
    try {
      await Clipboard.writeText(props.code);
      copied.set(true);
      toast.success(props.copyToast);
      setTimeout(() => copied.set(false), 1800);
    } catch {
      toast.warning("Unable to access clipboard");
    }
  };

  return (
    <View class="min-w-0 gap-1.5">
      <View class="flex-row items-center justify-between gap-2">
        <Text class="text-xs leading-4 font-medium text-text-tertiary">{props.label}</Text>
        <Button
          size="sm"
          density="desktop"
          variant="ghost"
          icon={copied() ? "check" : "copy"}
          label={copied() ? "Copied" : "Copy"}
          accessibilityLabel={props.copyAccessibilityLabel}
          onPress={handleCopy}
        />
      </View>
      <View class="min-w-0 overflow-hidden rounded-(--radius) border border-border-subtle bg-surface-subtle px-3.5 py-3">
        <Text class="select-text font-mono text-xs leading-5 text-foreground">{props.code}</Text>
      </View>
    </View>
  );
}

function PropsTableCard(props: {
  iface: ApiInterfaceDoc;
  query: string;
  kind: PropFilterKind;
}) {
  const compact = () => isCompactViewport();
  const filteredProps = () => {
    const q = props.query.trim().toLowerCase();
    return props.iface.props.filter((p) => {
      if (props.kind === "props" && p.isEvent) return false;
      if (props.kind === "events" && !p.isEvent) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  };

  return (
    <If when={filteredProps().length > 0}>
      <Card
        title={props.iface.name}
        subtitle={props.iface.description || undefined}
        padding="none"
        extra={
          <Tag
            label={`${filteredProps().length} ${filteredProps().length === 1 ? "item" : "items"}`}
            tone="neutral"
            size="sm"
          />
        }
      >
        {/* Desktop 4-column table header */}
        <If when={!compact()}>
          <View class="w-full flex-row items-center gap-3 border-b border-border-subtle bg-surface-subtle px-4 py-2.5">
            <View class="w-40">
              <Text class="text-xs leading-4 font-medium text-text-secondary">Property</Text>
            </View>
            <View class="w-48">
              <Text class="text-xs leading-4 font-medium text-text-secondary">Type</Text>
            </View>
            <View class="w-24">
              <Text class="text-xs leading-4 font-medium text-text-secondary">Default</Text>
            </View>
            <View class="flex-1">
              <Text class="text-xs leading-4 font-medium text-text-secondary">Description</Text>
            </View>
          </View>
        </If>

        {/* Rows: stacked card rows on mobile, 4-column lanes on desktop */}
        <Each of={filteredProps()} key={(p) => p.name}>
          {(prop, idx) => (
            <If
              when={compact()}
              else={
                <View
                  class={`w-full flex-row items-start gap-3 px-4 py-3 ${
                    idx() < filteredProps().length - 1 ? "border-b border-border-subtle" : ""
                  } ${idx() % 2 === 1 ? "bg-surface-subtle/35" : "bg-card"}`}
                >
                  <View class="w-40 gap-1">
                    <Text class="select-text font-mono text-xs leading-5 font-medium text-foreground">
                      {prop().name}
                    </Text>
                    <View class="flex-row flex-wrap gap-1">
                      <If when={prop().required}>
                        <Tag label="required" tone="brand" size="sm" />
                      </If>
                      <If when={prop().isEvent}>
                        <Tag label="event" tone="info" size="sm" />
                      </If>
                    </View>
                  </View>

                  <View class="w-48">
                    <Text class="select-text font-mono text-xs leading-5 text-primary">
                      {prop().type}
                    </Text>
                  </View>

                  <View class="w-24">
                    <Text class="select-text font-mono text-xs leading-5 text-text-secondary">
                      {prop().defaultValue ?? "—"}
                    </Text>
                  </View>

                  <View class="flex-1">
                    <Text class="text-xs leading-5 text-text-secondary">
                      {prop().description || "—"}
                    </Text>
                  </View>
                </View>
              }
            >
              <View
                class={`w-full gap-1.5 px-4 py-3.5 ${
                  idx() < filteredProps().length - 1 ? "border-b border-border-subtle" : ""
                } ${idx() % 2 === 1 ? "bg-surface-subtle/30" : "bg-card"}`}
              >
                <View class="flex-row flex-wrap items-center justify-between gap-2">
                  <View class="flex-row flex-wrap items-center gap-1.5">
                    <Text class="select-text font-mono text-sm leading-5 font-semibold text-foreground">
                      {prop().name}
                    </Text>
                    <If when={prop().required}>
                      <Tag label="required" tone="brand" size="sm" />
                    </If>
                    <If when={prop().isEvent}>
                      <Tag label="event" tone="info" size="sm" />
                    </If>
                  </View>
                  <If when={prop().defaultValue !== null}>
                    <Text class="select-text font-mono text-xs leading-4 text-text-tertiary">
                      default: {prop().defaultValue}
                    </Text>
                  </If>
                </View>
                <Text class="select-text font-mono text-xs leading-5 text-primary">
                  {prop().type}
                </Text>
                <If when={prop().description.length > 0}>
                  <Text class="text-xs leading-5 text-text-secondary">{prop().description}</Text>
                </If>
              </View>
            </If>
          )}
        </Each>
      </Card>
    </If>
  );
}

function MethodsCard(props: { methods: ApiMethodDoc[] }) {
  const compact = () => isCompactViewport();

  return (
    <Card
      title="Methods & Helpers"
      subtitle="Imperative utilities and runtime functions"
      padding="none"
    >
      <If when={!compact()}>
        <View class="w-full flex-row items-center gap-3 border-b border-border-subtle bg-surface-subtle px-4 py-2.5">
          <View class="w-48">
            <Text class="text-xs leading-4 font-medium text-text-secondary">Name</Text>
          </View>
          <View class="w-56">
            <Text class="text-xs leading-4 font-medium text-text-secondary">Signature</Text>
          </View>
          <View class="flex-1">
            <Text class="text-xs leading-4 font-medium text-text-secondary">Description</Text>
          </View>
        </View>
      </If>

      <Each of={props.methods} key={(m) => m.name}>
        {(method, idx) => (
          <If
            when={compact()}
            else={
              <View
                class={`w-full flex-row items-start gap-3 px-4 py-3 ${
                  idx() < props.methods.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <View class="w-48">
                  <Text class="select-text font-mono text-xs leading-5 font-medium text-foreground">
                    {method().name}
                  </Text>
                </View>
                <View class="w-56">
                  <Text class="select-text font-mono text-xs leading-5 text-primary">
                    {method().signature}
                  </Text>
                </View>
                <View class="flex-1">
                  <Text class="text-xs leading-5 text-text-secondary">{method().description}</Text>
                </View>
              </View>
            }
          >
            <View
              class={`w-full gap-1 px-4 py-3.5 ${
                idx() < props.methods.length - 1 ? "border-b border-border-subtle" : ""
              }`}
            >
              <Text class="select-text font-mono text-sm leading-5 font-semibold text-foreground">
                {method().name}
              </Text>
              <Text class="select-text font-mono text-xs leading-5 text-primary">
                {method().signature}
              </Text>
              <Text class="text-xs leading-5 text-text-secondary">{method().description}</Text>
            </View>
          </If>
        )}
      </Each>
    </Card>
  );
}

function ExportedTypesCard(props: { types: ApiTypeDoc[] }) {
  return (
    <Card
      title="Exported Types"
      subtitle="TypeScript union aliases and option types"
      padding="none"
    >
      <Each of={props.types} key={(t) => t.name}>
        {(item, idx) => (
          <View
            class={`gap-1 px-4 py-3 ${
              idx() < props.types.length - 1 ? "border-b border-border-subtle" : ""
            }`}
          >
            <View class="flex-row flex-wrap items-baseline gap-2">
              <Text class="select-text font-mono text-xs leading-5 font-semibold text-foreground">
                type {item().name}
              </Text>
              <Text class="select-text font-mono text-xs leading-5 text-primary">
                = {item().definition}
              </Text>
            </View>
            <If when={item().description.length > 0}>
              <Text class="text-xs leading-4 text-text-tertiary">{item().description}</Text>
            </If>
          </View>
        )}
      </Each>
    </Card>
  );
}

/** Counts total documented API entries (props + events + methods) for tab badges. */
export function getComponentApiCount(id: ComponentId): number {
  const generated = GENERATED_COMPONENT_API[id];
  const guide = COMPONENT_API_GUIDES[id];
  const ifaceCount = (generated?.interfaces ?? []).reduce((acc, i) => acc + i.props.length, 0);
  const extraCount = (guide.extraInterfaces ?? []).reduce((acc, i) => acc + i.props.length, 0);
  const methodCount = (guide.methods ?? []).length;
  return ifaceCount + extraCount + methodCount;
}

/** Complete API Reference panel for an individual Sail NSH component. */
export function ApiDocView(props: { componentId: ComponentId }) {
  const propQuery = signal("");
  const propKind = signal<PropFilterKind>("all");
  const compact = () => isCompactViewport();

  effect(() => {
    void props.componentId;
    propQuery.set("");
    propKind.set("all");
  });

  const guide = computed(() => COMPONENT_API_GUIDES[props.componentId]);
  const generated = computed(() => GENERATED_COMPONENT_API[props.componentId]);

  const importLine = computed(() => {
    const custom = guide().importStatement;
    if (custom) return custom;
    const exports = generated()?.exports ?? [];
    if (exports.length === 0) return 'import * as SailUI from "sail-nsh";';
    return `import { ${exports.join(", ")} } from "sail-nsh";`;
  });

  const allInterfaces = computed<ApiInterfaceDoc[]>(() => [
    ...(generated()?.interfaces ?? []),
    ...(guide().extraInterfaces ?? []),
  ]);

  const allTypes = computed<ApiTypeDoc[]>(() => [
    ...(generated()?.types ?? []),
    ...(guide().extraTypes ?? []),
  ]);

  const totalPropsCount = computed(() =>
    allInterfaces().reduce((acc, iface) => acc + iface.props.length, 0),
  );

  const hasEvents = computed(() =>
    allInterfaces().some((iface) => iface.props.some((p) => p.isEvent)),
  );

  const matchingPropsCount = computed(() => {
    const q = propQuery().trim().toLowerCase();
    const kind = propKind();
    return allInterfaces().reduce((acc, iface) => {
      return (
        acc +
        iface.props.filter((p) => {
          if (kind === "props" && p.isEvent) return false;
          if (kind === "events" && !p.isEvent) return false;
          if (!q) return true;
          return (
            p.name.toLowerCase().includes(q) ||
            p.type.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
          );
        }).length
      );
    }, 0);
  });

  return (
    <View testID="api-doc-view" class="gap-5">
      {/* Import & Usage */}
      <Card
        title="Import & Quick Usage"
        subtitle="Copy-ready TSX import and minimal working snippet"
      >
        <View class="gap-4">
          <CodeSnippetBox
            label="Import"
            code={importLine()}
            copyAccessibilityLabel="Copy import statement"
            copyToast="Copied import statement"
          />
          <CodeSnippetBox
            label="Usage Example"
            code={guide().usage}
            copyAccessibilityLabel="Copy usage example"
            copyToast="Copied usage example"
          />
        </View>
      </Card>

      {/* Platform Behavior */}
      <Card
        title="Platform Adaptation"
        subtitle="Single semantic API adapting across Desktop (macOS/Windows/Linux/Web) and Mobile (iOS/Android)"
      >
        <View class={compact() ? "gap-3" : "flex-row gap-4"}>
          <View class="flex-1 gap-1.5 rounded-(--radius) border border-border-subtle bg-surface-subtle/50 p-3.5">
            <View class="flex-row items-center gap-1.5">
              <Icon name="panel-right" size="sm" tone="secondary" />
              <Text class="text-xs leading-4 font-semibold text-foreground">Desktop & Web</Text>
            </View>
            <Text class="text-xs leading-5 text-text-secondary">{guide().desktopBehavior}</Text>
          </View>
          <View class="flex-1 gap-1.5 rounded-(--radius) border border-border-subtle bg-surface-subtle/50 p-3.5">
            <View class="flex-row items-center gap-1.5">
              <Icon name="squares-four" size="sm" tone="primary" />
              <Text class="text-xs leading-4 font-semibold text-foreground">
                Mobile (iOS & Android)
              </Text>
            </View>
            <Text class="text-xs leading-5 text-text-secondary">{guide().mobileBehavior}</Text>
          </View>
        </View>
      </Card>

      {/* Filter Toolbar for Props / Events */}
      <If when={totalPropsCount() > 0}>
        <View
          class={
            compact()
              ? "gap-2.5"
              : "flex-row items-center justify-between gap-3"
          }
        >
          <View class={compact() ? "w-full" : "flex-1 max-w-sm"}>
            <Input
              size="sm"
              density={compact() ? "mobile" : "desktop"}
              prefixIcon="search"
              clearable
              value={propQuery()}
              onChange={({ value }) => propQuery.set(value)}
              placeholder="Filter props, types, or events…"
              accessibilityLabel="Filter API properties"
            />
          </View>
          <If when={hasEvents()}>
            <SegmentedControl
              size="sm"
              accessibilityLabel="Filter API kind"
              value={propKind()}
              onChange={(val) => propKind.set(val as PropFilterKind)}
              options={[
                { value: "all", label: "All" },
                { value: "props", label: "Props" },
                { value: "events", label: "Events" },
              ]}
            />
          </If>
        </View>
      </If>

      {/* Props & Events Tables */}
      <If
        when={matchingPropsCount() > 0 || totalPropsCount() === 0}
        else={
          <Card>
            <Empty
              size="sm"
              icon="search"
              title="No matching API properties"
              description="Try another property name or clear the search filter."
              actions={
                <Button
                  size="sm"
                  variant="ghost"
                  label="Reset API filter"
                  onPress={() => {
                    propQuery.set("");
                    propKind.set("all");
                  }}
                />
              }
            />
          </Card>
        }
      >
        <Each of={allInterfaces()} key={(iface) => `${props.componentId}:${iface.name}`}>
          {(iface) => (
            <PropsTableCard iface={iface()} query={propQuery()} kind={propKind()} />
          )}
        </Each>
      </If>

      {/* Imperative Methods */}
      <If when={(guide().methods?.length ?? 0) > 0}>
        <MethodsCard methods={guide().methods!} />
      </If>

      {/* Exported Types */}
      <If when={allTypes().length > 0}>
        <ExportedTypesCard types={allTypes()} />
      </If>
    </View>
  );
}
