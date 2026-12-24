import { keymap, signal, Text, View } from "nsh";
import {
  Card,
  Icon,
  Input,
  SAIL_ICON_LIST,
  SegmentedControl,
  type IconSize,
  type IconTone,
} from "sail-nsh";

const TOKEN_SWATCHES: { name: string; role: string; bgClass: string }[] = [
  { name: "Primary", role: "brand (#b6002a)", bgClass: "bg-primary" },
  { name: "Primary Light", role: "brand-light", bgClass: "bg-primary-light" },
  { name: "Success", role: "success (#03bdc4)", bgClass: "bg-success" },
  { name: "Warning", role: "warning (#ea6101)", bgClass: "bg-warning" },
  { name: "Destructive", role: "danger (#ee3738)", bgClass: "bg-destructive" },
  { name: "Info", role: "info (#9f539b)", bgClass: "bg-info" },
  { name: "Neutral", role: "neutral (#75828b)", bgClass: "bg-neutral" },
  { name: "Surface Subtle", role: "bg-2 / fill-4", bgClass: "bg-surface-subtle" },
];

const RADIUS_TOKENS: { name: string; tokenName: string; sampleClass: string }[] = [
  { name: "Micro (2pt)", tokenName: "--radius-micro", sampleClass: "rounded-(--radius-micro)" },
  { name: "Default (4pt)", tokenName: "--radius", sampleClass: "rounded-(--radius)" },
  { name: "Large (8pt)", tokenName: "--radius-lg", sampleClass: "rounded-(--radius-lg)" },
  { name: "Full (Pill)", tokenName: "--radius-full", sampleClass: "rounded-(--radius-full)" },
];

/** Color & Tokens: Sail semantic colors and corner radii. */
export function ColorTokensPage() {
  return (
    <View class="gap-6">
      <Card
        title="Semantic Color Tokens"
        subtitle="Defined once in theme.json for light & dark; zero raw hex in presentation code"
      >
        <View class="flex-row flex-wrap gap-3">
          <Each of={TOKEN_SWATCHES} key={(s) => s.name}>
            {(swatch) => (
              <View class="w-40 overflow-hidden rounded-(--radius) border border-border-subtle bg-card">
                <View class={`h-12 w-full ${swatch().bgClass}`} />
                <View class="gap-0.5 p-2.5">
                  <Text class="text-xs leading-4 font-medium text-foreground">
                    {swatch().name}
                  </Text>
                  <Text class="text-xs leading-4 text-text-tertiary">{swatch().role}</Text>
                </View>
              </View>
            )}
          </Each>
        </View>
      </Card>

      <Card
        title="Corner Radius Scale"
        subtitle="Geometry explains containment: micro for chips, default for controls, lg for sheets"
      >
        <View class="flex-row flex-wrap gap-3">
          <Each of={RADIUS_TOKENS} key={(r) => r.name}>
            {(rad) => (
              <View class="w-40 items-center gap-2 rounded-(--radius) border border-border-subtle bg-surface-subtle/50 p-3">
                <View
                  class={`h-10 w-24 border border-border-strong bg-card ${rad().sampleClass}`}
                />
                <View class="items-center gap-0.5">
                  <Text class="text-xs leading-4 font-medium text-foreground">{rad().name}</Text>
                  <Text class="font-mono text-xs leading-4 text-text-tertiary">
                    {rad().tokenName}
                  </Text>
                </View>
              </View>
            )}
          </Each>
        </View>
      </Card>
    </View>
  );
}

/** Typography: platform type ramp and tabular monospace. */
export function TypographyPage() {
  return (
    <View class="gap-6">
      <Card
        title="Typography & Spacing Scale"
        subtitle="Platform UI font for prose and tabular monospace for shortcuts and numeric figures"
      >
        <View class="gap-3">
          <Text class="text-2xl leading-8 font-semibold text-foreground">
            Heading — Sail Desktop UI
          </Text>
          <Text class="text-base leading-6 font-medium text-foreground">
            Section Title — Clear visual hierarchy without clutter
          </Text>
          <Text class="text-sm leading-5 text-foreground">
            Body (14pt) — Default desktop interface copy for forms, tables, and lists.
          </Text>
          <Text class="text-xs leading-4 text-text-secondary">
            Caption (12pt) — Supporting metadata, timestamps, and field helper copy.
          </Text>
          <Text class="font-mono text-xs leading-4 text-text-tertiary tabular-nums">
            HKD 1,280,450.00 · {keymap.label("mod+k")} · SHA-256
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** Icon: all 56 official Sail Design for Web SVG icons. */
export function IconPage() {
  const query = signal("");
  const iconSize = signal<IconSize>("lg");
  const iconTone = signal<IconTone>("foreground");

  const filteredIcons = () => {
    const q = query().trim().toLowerCase();
    if (!q) return SAIL_ICON_LIST;
    return SAIL_ICON_LIST.filter((name) => name.includes(q));
  };

  return (
    <View class="gap-6">
      <Card
        title={`Sail Official Icons (${filteredIcons().length}/${SAIL_ICON_LIST.length})`}
        subtitle="Synced with Sail Design for Web (@sail/ui-web) and tinted reactively via NSH token()"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center justify-between gap-3">
            <Input
              size="sm"
              prefixIcon="search"
              clearable
              value={query()}
              onChange={({ value }) => query.set(value)}
              placeholder="Search Sail icons…"
              accessibilityLabel="Search Sail icons"
              class="w-56"
            />
            <View class="flex-row flex-wrap items-center gap-3">
              <SegmentedControl
                size="sm"
                accessibilityLabel="Icon size"
                value={iconSize()}
                onChange={(v) => iconSize.set(v as IconSize)}
                options={[
                  { value: "sm", label: "14pt" },
                  { value: "md", label: "16pt" },
                  { value: "lg", label: "18pt" },
                  { value: "xl", label: "24pt" },
                ]}
              />
              <SegmentedControl
                size="sm"
                accessibilityLabel="Icon tone"
                value={iconTone()}
                onChange={(v) => iconTone.set(v as IconTone)}
                options={[
                  { value: "foreground", label: "Default" },
                  { value: "primary", label: "Brand" },
                  { value: "success", label: "Success" },
                  { value: "warning", label: "Warning" },
                  { value: "destructive", label: "Danger" },
                ]}
              />
            </View>
          </View>

          <If
            when={filteredIcons().length > 0}
            else={
              <View class="items-center py-8">
                <Text class="text-sm text-text-tertiary">No Sail icons match “{query()}”</Text>
              </View>
            }
          >
            <View class="flex-row flex-wrap gap-2">
              <Each of={filteredIcons()} key={(name) => name}>
                {(name) => (
                  <View class="w-36 items-center gap-2 rounded-(--radius) border border-border-subtle bg-surface-subtle/50 px-2 py-3">
                    <Icon name={name()} size={iconSize()} tone={iconTone()} />
                    <Text class="text-center font-mono text-xs leading-4 text-text-tertiary">
                      {name()}
                    </Text>
                  </View>
                )}
              </Each>
            </View>
          </If>
        </View>
      </Card>

      <Card
        title="Sizes & Semantic Status Pairs"
        subtitle="Line and solid Sail icons aligned with control size tiers"
      >
        <View class="flex-row flex-wrap items-center gap-6">
          <View class="flex-row items-center gap-3">
            <Icon name="setting" size="xs" tone="foreground" />
            <Icon name="setting" size="sm" tone="foreground" />
            <Icon name="setting" size="md" tone="foreground" />
            <Icon name="setting" size="lg" tone="foreground" />
            <Icon name="setting" size="xl" tone="foreground" />
          </View>
          <View class="flex-row items-center gap-3">
            <Icon name="check-solid" size="lg" tone="success" />
            <Icon name="warning-solid" size="lg" tone="warning" />
            <Icon name="error-solid" size="lg" tone="destructive" />
            <Icon name="info-solid" size="lg" tone="info" />
            <Icon name="home-solid" size="lg" tone="primary" />
          </View>
        </View>
      </Card>
    </View>
  );
}
