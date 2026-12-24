import { keymap, signal, Text, View } from "nsh";
import { Button, ButtonGroup, Card, Divider, IconButton, Link, Tooltip } from "sail-nsh";

/** Button: Button variants, sizes, shapes, loading, IconButton, and ButtonGroup. */
export function ButtonPage() {
  const pressCount = signal(0);
  const loading = signal(false);

  return (
    <View class="gap-6">
      <Card
        title="Button Variants"
        subtitle="Primary is reserved for the default commit; outline/secondary/ghost handle routine commands"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              label="Primary"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="secondary"
              label="Secondary"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="outline"
              label="Outline"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="outline-primary"
              label="Outline Primary"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="ghost"
              label="Ghost"
              onPress={() => pressCount.update((c) => c + 1)}
            />
            <Button
              variant="danger"
              label="Danger"
              onPress={() => pressCount.update((c) => c + 1)}
            />
          </View>

          <Text class="text-xs leading-4 text-text-secondary tabular-nums">
            Activations: {pressCount()}
          </Text>
        </View>
      </Card>

      <Card
        title="Sizes, Shapes & States"
        subtitle="Shared Sail control heights (24pt / 32pt / 40pt), pill shape, loading, and disabled"
      >
        <View class="flex-row flex-wrap items-center gap-2.5">
          <Button variant="primary" size="sm" label="Small 24pt" />
          <Button variant="primary" size="md" label="Medium 32pt" />
          <Button variant="primary" size="lg" label="Large 40pt" />
          <Button variant="outline" shape="round" icon="plus" label="Round" />
          <Button
            variant="primary"
            loading={loading()}
            label={loading() ? "Saving…" : "Toggle Loading"}
            onPress={() => loading.update((v) => !v)}
          />
          <Button variant="primary" disabled label="Disabled" />
        </View>
      </Card>

      <Card
        title="IconButton & ButtonGroup"
        subtitle="Square icon-only controls require accessibilityLabel and use Tooltip for shortcuts"
      >
        <ButtonGroup accessibilityLabel="Document toolbar">
          <IconButton
            icon="edit"
            variant="outline"
            accessibilityLabel="Edit item"
            tooltip={<Tooltip content="Edit item" shortcut={keymap.label("mod+e")} />}
            onPress={() => pressCount.update((c) => c + 1)}
          />
          <IconButton
            icon="copy"
            variant="outline"
            accessibilityLabel="Copy item"
            tooltip={<Tooltip content="Copy item" shortcut={keymap.label("mod+c")} />}
            onPress={() => pressCount.update((c) => c + 1)}
          />
          <IconButton
            icon="trash"
            variant="ghost"
            accessibilityLabel="Delete item"
            tooltip={<Tooltip content="Delete item" />}
            onPress={() => pressCount.update((c) => c + 1)}
          />
        </ButtonGroup>
      </Card>
    </View>
  );
}

/** Link: external URL and documentation links. */
export function LinkPage() {
  return (
    <View class="gap-6">
      <Card
        title="External Links"
        subtitle="Links are reserved for external URLs/docs and use the pointing-hand cursor"
      >
        <View class="flex-row flex-wrap items-center gap-5">
          <Link href="https://nsh.dev" label="NSH Documentation" external />
          <Link
            href="https://nsh.dev/docs/design-guides"
            variant="neutral"
            label="Design Guides"
            external
          />
          <Link href="https://nsh.dev" variant="danger" label="Deprecated Endpoint" />
          <Link href="https://nsh.dev" disabled label="Disabled Link" />
        </View>
      </Card>
    </View>
  );
}

/** Divider: horizontal labeled hairlines and vertical inline separators. */
export function DividerPage() {
  return (
    <View class="gap-6">
      <Card
        title="Horizontal Dividers"
        subtitle="Subtle hairlines for grouping sections with optional aligned labels"
      >
        <View class="gap-4">
          <Text class="text-sm text-text-secondary">Plain hairline separator</Text>
          <Divider />
          <Divider label="Start Aligned" align="start" />
          <Divider label="Centered Section" align="center" />
          <Divider label="End Aligned" align="end" />
        </View>
      </Card>

      <Card
        title="Vertical Dividers"
        subtitle="Inline separation between sibling metadata items or compact actions"
      >
        <View class="h-6 flex-row items-center gap-3">
          <Text class="text-sm text-foreground">Region A</Text>
          <Divider orientation="vertical" />
          <Text class="text-sm text-foreground">Region B</Text>
          <Divider orientation="vertical" />
          <Text class="text-sm text-text-secondary">Region C</Text>
        </View>
      </Card>
    </View>
  );
}
