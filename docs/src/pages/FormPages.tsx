import { signal, Text, View } from "nsh";
import {
  Alert,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  CheckTagGroup,
  DatePicker,
  Divider,
  Field,
  Input,
  InputNumber,
  isMobileUI,
  Radio,
  RadioGroup,
  Search,
  Select,
  Slider,
  Switch,
  Textarea,
  TimePicker,
  toast,
  type DatePickerValue,
  type DateRangePreset,
  type SliderValue,
} from "sail-nsh";

const REGION_OPTIONS = [
  { value: "hk", title: "Hong Kong (HKG)", group: "Asia Pacific" },
  { value: "sg", title: "Singapore (SIN)", group: "Asia Pacific" },
  { value: "sz", title: "Shenzhen (SZX)", group: "Asia Pacific" },
  { value: "ldn", title: "London (LDN)", group: "Europe" },
  { value: "fra", title: "Frankfurt (FRA)", group: "Europe" },
];

const DATE_PRESETS: DateRangePreset[] = [
  { label: "Today", value: "2026-12-23" },
  { label: "Year End", value: "2026-12-31" },
  { label: "Q1 Start", value: "2027-01-01" },
];

const RANGE_PRESETS: DateRangePreset[] = [
  { label: "Last 7 days", value: ["2026-12-17", "2026-12-23"], description: "Dec 17 – Dec 23" },
  { label: "December", value: ["2026-12-01", "2026-12-31"], description: "Dec 1 – Dec 31" },
];

/** Field & Form: end-to-end form validation and control composition. */
export function FieldFormPage() {
  const projectName = signal("");
  const region = signal<string | null>("hk");
  const seats = signal<number | null>(12);
  const agreeLogs = signal(true);
  const deployMode = signal("standard");
  const autoSync = signal(true);
  const triedSubmit = signal(false);
  const submittedText = signal<string | null>(null);

  const nameError = () =>
    triedSubmit() && projectName().trim().length < 2
      ? "Enter a project name of at least 2 characters."
      : null;

  const handleSubmit = () => {
    triedSubmit.set(true);
    if (nameError()) return;
    submittedText.set(
      `Saved ${projectName().trim()} · ${region() ?? "none"} · ${seats() ?? 0} seats`,
    );
    toast.success("Workspace saved", `${projectName().trim()} is ready.`);
  };

  return (
    <View class="gap-6">
      <Card
        title="Interactive Form Composition"
        subtitle="Validates on submit, links errors via accessibilityDescribedBy, and preserves keyboard order"
        footer={
          <ButtonGroup>
            <Button
              variant="outline"
              label="Reset"
              onPress={() => {
                projectName.set("");
                triedSubmit.set(false);
                submittedText.set(null);
              }}
            />
            <Button variant="primary" label="Create Workspace" onPress={handleSubmit} />
          </ButtonGroup>
        }
      >
        <View class="gap-4">
          <If when={submittedText()}>
            {(msg) => <Alert tone="success" title={msg()} />}
          </If>

          <View class={isMobileUI() ? "gap-4" : "flex-row gap-4"}>
            <Field
              label="Project Name"
              required
              help="Used as the window title and package slug."
              error={nameError()}
              class={isMobileUI() ? "w-full" : "flex-1"}
            >
              {(field) => (
                <Input
                  value={projectName()}
                  onChange={({ value }) => projectName.set(value)}
                  onSubmit={handleSubmit}
                  placeholder="e.g. Treasury Console"
                  clearable
                  invalid={field.invalid}
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>

            <Field
              label="Primary Region"
              help="Select hosting cluster."
              class={isMobileUI() ? "w-full" : "flex-1"}
            >
              {(field) => (
                <Select
                  items={REGION_OPTIONS}
                  value={region()}
                  onChange={({ value }) => region.set(value)}
                  searchable
                  cleanable
                  placeholder="Choose a region"
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>
          </View>

          <Field label="Seat Quota" class="w-48">
            {(field) => (
              <InputNumber
                value={seats()}
                onChange={({ value }) => seats.set(value)}
                min={1}
                max={500}
                step={1}
                accessibilityLabel={field.label}
              />
            )}
          </Field>

          <Divider />

          <View class="flex-row flex-wrap items-center gap-6">
            <Checkbox
              label="Enable audit logs"
              checked={agreeLogs()}
              onChange={({ checked }) => agreeLogs.set(checked)}
            />
            <Switch
              label="Auto-sync state"
              checked={autoSync()}
              onChange={({ checked }) => autoSync.set(checked)}
            />
          </View>

          <RadioGroup axis="horizontal" accessibilityLabel="Deployment tier">
            <Radio
              variant="card"
              label="Standard"
              description="Balanced compute for daily operations"
              checked={deployMode() === "standard"}
              onChange={() => deployMode.set("standard")}
            />
            <Radio
              variant="card"
              label="High Availability"
              description="Multi-zone active failover"
              checked={deployMode() === "ha"}
              onChange={() => deployMode.set("ha")}
            />
          </RadioGroup>
        </View>
      </Card>
    </View>
  );
}

/** Input: single-line text input variants, sizes, password, and states. */
export function InputPage() {
  const name = signal("Treasury Hub");
  const secretKey = signal("sail_live_9938");
  const endpointFilter = signal("");

  return (
    <View class="gap-6">
      <Card
        title="Outlined, Password & Clearable"
        subtitle="Standard desktop text inputs with prefix icons, password reveal, and clear action"
      >
        <View class="gap-4">
          <View class={isMobileUI() ? "gap-4" : "flex-row gap-4"}>
            <Field label="Workspace Name" class={isMobileUI() ? "w-full" : "flex-1"}>
              {(field) => (
                <Input
                  value={name()}
                  onChange={({ value }) => name.set(value)}
                  clearable
                  placeholder="Enter workspace name"
                  accessibilityLabel={field.label}
                />
              )}
            </Field>
            <Field label="API Secret" class={isMobileUI() ? "w-full" : "flex-1"}>
              {(field) => (
                <Input
                  value={secretKey()}
                  onChange={({ value }) => secretKey.set(value)}
                  password
                  prefixIcon="lock"
                  accessibilityLabel={field.label}
                />
              )}
            </Field>
          </View>

          <Field label="Underlined Variant">
            {(field) => (
              <Input
                variant="underlined"
                value={endpointFilter()}
                onChange={({ value }) => endpointFilter.set(value)}
                prefixIcon="search"
                placeholder="Filter endpoints…"
                clearable
                accessibilityLabel={field.label}
              />
            )}
          </Field>
        </View>
      </Card>

      <Card title="Sizes & States" subtitle="Matched to Sail Button and Select control heights">
        <View class="gap-3">
          <View class={isMobileUI() ? "gap-3" : "flex-row gap-3"}>
            <Input size="sm" placeholder="Small" accessibilityLabel="Small input" class={isMobileUI() ? "w-full" : "flex-1"} />
            <Input size="md" placeholder="Medium" accessibilityLabel="Medium input" class={isMobileUI() ? "w-full" : "flex-1"} />
            <Input size="lg" placeholder="Large" accessibilityLabel="Large input" class={isMobileUI() ? "w-full" : "flex-1"} />
          </View>
          <View class={isMobileUI() ? "gap-3" : "flex-row gap-3"}>
            <Input invalid defaultValue="Invalid value" accessibilityLabel="Invalid input" class={isMobileUI() ? "w-full" : "flex-1"} />
            <Input disabled defaultValue="Disabled input" accessibilityLabel="Disabled input" class={isMobileUI() ? "w-full" : "flex-1"} />
          </View>
        </View>
      </Card>
    </View>
  );
}

/** Textarea: multi-line text input with live character counter. */
export function TextareaPage() {
  const notes = signal("Desktop workspace settings and clearing instructions.");

  return (
    <View class="gap-6">
      <Card
        title="Multi-line Textarea"
        subtitle="Supports maxLength enforcement, live counter, invalid, and disabled states"
      >
        <View class="gap-4">
          <Field label="Release Notes" help="Up to 120 characters.">
            {(field) => (
              <Textarea
                value={notes()}
                onChange={({ value }) => notes.set(value)}
                maxLength={120}
                showCount
                placeholder="Add workspace notes"
                accessibilityLabel={field.label}
                accessibilityDescribedBy={field.describedBy}
              />
            )}
          </Field>
          <Field label="Disabled Notes">
            {(field) => (
              <Textarea
                defaultValue="Read-only compliance record."
                disabled
                accessibilityLabel={field.label}
              />
            )}
          </Field>
        </View>
      </Card>
    </View>
  );
}

/** InputNumber: numeric input with stepper controls and bounds. */
export function InputNumberPage() {
  const seats = signal<number | null>(12);
  const timeoutSec = signal<number | null>(30);

  return (
    <View class="gap-6">
      <Card
        title="Numeric Stepper"
        subtitle="Supports keyboard arrows, min/max clamping, step increments, and Sail sizes"
      >
        <View class="flex-row flex-wrap gap-6">
          <Field label="Seat Quota (1 – 500)" class="w-48">
            {(field) => (
              <InputNumber
                value={seats()}
                onChange={({ value }) => seats.set(value)}
                min={1}
                max={500}
                step={1}
                accessibilityLabel={field.label}
              />
            )}
          </Field>

          <Field label="Timeout Seconds (step 5)" class="w-48">
            {(field) => (
              <InputNumber
                size="sm"
                value={timeoutSec()}
                onChange={({ value }) => timeoutSec.set(value)}
                min={5}
                max={120}
                step={5}
                accessibilityLabel={field.label}
              />
            )}
          </Field>

          <Field label="Disabled" class="w-48">
            {(field) => (
              <InputNumber defaultValue={42} disabled accessibilityLabel={field.label} />
            )}
          </Field>
        </View>
      </Card>
    </View>
  );
}

/** Search: quick search bar with submit action. */
export function SearchPage() {
  const query = signal("");
  const lastSearch = signal<string | null>(null);

  return (
    <View class="gap-6">
      <Card
        title="Quick Search"
        subtitle="Press Enter or click Search to submit; clearable when non-empty"
      >
        <View class="gap-3">
          <Field label="Quick Search" help="Search by account code or settlement reference.">
            {(field) => (
              <Search
                value={query()}
                onChange={({ value }) => query.set(value)}
                onSearch={({ query: q }) => lastSearch.set(q || "(empty)")}
                placeholder="Search account or reference…"
                actionLabel="Search"
                accessibilityLabel={field.label}
              />
            )}
          </Field>
          <If when={lastSearch()}>
            {(q) => <Text class="text-xs text-text-secondary">Last search: {q()}</Text>}
          </If>
        </View>
      </Card>
    </View>
  );
}

/** Select: grouped, searchable, trigger-width dropdown selector. */
export function SelectPage() {
  const region = signal<string | null>("hk");
  const backupRegion = signal<string | null>(null);

  return (
    <View class="gap-6">
      <Card
        title="Grouped & Searchable Select"
        subtitle="Wraps nsh/base Select so popup width matches the trigger and supports keyboard navigation"
      >
        <View class="gap-4">
          <View class={isMobileUI() ? "gap-4" : "flex-row gap-4"}>
            <Field label="Primary Region" help="Searchable and cleanable." class={isMobileUI() ? "w-full" : "flex-1"}>
              {(field) => (
                <Select
                  items={REGION_OPTIONS}
                  value={region()}
                  onChange={({ value }) => region.set(value)}
                  searchable
                  cleanable
                  placeholder="Choose a region"
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>
            <Field label="Failover Region" help="Optional secondary cluster." class={isMobileUI() ? "w-full" : "flex-1"}>
              {(field) => (
                <Select
                  items={REGION_OPTIONS}
                  value={backupRegion()}
                  onChange={({ value }) => backupRegion.set(value)}
                  cleanable
                  placeholder="Select failover cluster"
                  accessibilityLabel={field.label}
                  accessibilityDescribedBy={field.describedBy}
                />
              )}
            </Field>
          </View>
          <Text class="text-xs text-text-secondary">
            Selected: primary={region() ?? "none"} · failover={backupRegion() ?? "none"}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** Checkbox: checked, indeterminate, and disabled states. */
export function CheckboxPage() {
  const auditLogs = signal(true);
  const autoArchive = signal(false);
  const partialSelected = signal(true);

  return (
    <View class="gap-6">
      <Card
        title="Checkbox States"
        subtitle="Independent boolean choices with native keyboard Space activation and indeterminate state"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-6">
            <Checkbox
              label="Enable audit logs"
              checked={auditLogs()}
              onChange={({ checked }) => auditLogs.set(checked)}
            />
            <Checkbox
              label="Auto-archive reports"
              checked={autoArchive()}
              onChange={({ checked }) => autoArchive.set(checked)}
            />
            <Checkbox
              label="Partial selection"
              indeterminate={partialSelected()}
              checked={false}
              onChange={() => partialSelected.update((v) => !v)}
            />
            <Checkbox label="Disabled checked" checked disabled />
            <Checkbox label="Disabled unchecked" checked={false} disabled />
          </View>
          <Text class="text-xs text-text-secondary">
            Audit logs: {auditLogs() ? "enabled" : "disabled"} · Partial:{" "}
            {partialSelected() ? "indeterminate" : "clear"}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** Radio: default and card-style mutually exclusive RadioGroup. */
export function RadioPage() {
  const deployMode = signal("standard");
  const logLevel = signal("info");

  return (
    <View class="gap-6">
      <Card
        title="Card RadioGroup"
        subtitle="Rich option cards for architectural or tier selection"
      >
        <View class="gap-3">
          <RadioGroup axis="horizontal" accessibilityLabel="Deployment tier">
            <Radio
              variant="card"
              label="Standard"
              description="Balanced compute for daily operations"
              checked={deployMode() === "standard"}
              onChange={() => deployMode.set("standard")}
            />
            <Radio
              variant="card"
              label="High Availability"
              description="Multi-zone active failover"
              checked={deployMode() === "ha"}
              onChange={() => deployMode.set("ha")}
            />
            <Radio
              variant="card"
              label="Dedicated"
              description="Isolated hardware cluster"
              disabled
              checked={deployMode() === "dedicated"}
              onChange={() => deployMode.set("dedicated")}
            />
          </RadioGroup>
          <Text class="text-xs text-text-secondary">Selected tier: {deployMode()}</Text>
        </View>
      </Card>

      <Card title="Default RadioGroup" subtitle="Compact inline options with arrow-key navigation">
        <RadioGroup axis="horizontal" accessibilityLabel="Log verbosity">
          <Radio
            label="Info"
            checked={logLevel() === "info"}
            onChange={() => logLevel.set("info")}
          />
          <Radio
            label="Warning"
            checked={logLevel() === "warn"}
            onChange={() => logLevel.set("warn")}
          />
          <Radio
            label="Error"
            checked={logLevel() === "error"}
            onChange={() => logLevel.set("error")}
          />
        </RadioGroup>
      </Card>
    </View>
  );
}

/** Switch: immediate boolean toggles across sizes. */
export function SwitchPage() {
  const autoSync = signal(true);
  const telemetry = signal(false);

  return (
    <View class="gap-6">
      <Card
        title="Switch Sizes & States"
        subtitle="Use Switch for settings that take effect immediately without a submit button"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-6">
            <Switch
              size="sm"
              label="Small"
              checked={autoSync()}
              onChange={({ checked }) => autoSync.set(checked)}
            />
            <Switch
              size="md"
              label="Auto-sync state"
              checked={autoSync()}
              onChange={({ checked }) => autoSync.set(checked)}
            />
            <Switch
              size="lg"
              label="Large"
              checked={autoSync()}
              onChange={({ checked }) => autoSync.set(checked)}
            />
            <Switch
              label="Telemetry"
              checked={telemetry()}
              onChange={({ checked }) => telemetry.set(checked)}
            />
            <Switch label="Disabled" checked disabled />
          </View>
          <Text class="text-xs text-text-secondary">
            Auto-sync: {autoSync() ? "on" : "off"} · Telemetry: {telemetry() ? "on" : "off"}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** CheckTag: selectable filter tags in Sail variants. */
export function CheckTagPage() {
  const selectedTags = signal<string[]>(["hk", "desktop"]);

  return (
    <View class="gap-6">
      <Card
        title="CheckTagGroup"
        subtitle="Selectable filter tags in Sail filled-light, filled, and outlined variants"
      >
        <View class="gap-4">
          <CheckTagGroup
            accessibilityLabel="Filter channels"
            value={selectedTags()}
            onChange={({ value }) => selectedTags.set(value)}
            options={[
              { value: "hk", label: "Hong Kong" },
              { value: "sg", label: "Singapore" },
              { value: "desktop", label: "Desktop" },
              { value: "web", label: "Web" },
              { value: "legacy", label: "Archived", disabled: true },
            ]}
          />
          <CheckTagGroup
            accessibilityLabel="Filled tags"
            variant="filled"
            shape="round"
            value={selectedTags()}
            onChange={({ value }) => selectedTags.set(value)}
            options={[
              { value: "hk", label: "HKD" },
              { value: "sg", label: "USD" },
              { value: "desktop", label: "CNH" },
            ]}
          />
          <Text class="text-xs text-text-secondary">
            Selected filters: {selectedTags().length > 0 ? selectedTags().join(", ") : "none"}
          </Text>
        </View>
      </Card>
    </View>
  );
}

/** DatePicker: single date, date-time, and two-month range picker. */
export function DatePickerPage() {
  const settlementDate = signal<DatePickerValue>("2026-12-23");
  const scheduledAt = signal<DatePickerValue>("2026-12-23T09:30");
  const auditRange = signal<DatePickerValue>(["2026-12-17", "2026-12-23"]);

  return (
    <View class="gap-6">
      <Card
        title="Single Date & Date-Time"
        subtitle="Keyboard calendar navigation with Sail presets sidebar and optional 24-hour time editor"
      >
        <View class={isMobileUI() ? "gap-4" : "flex-row gap-4"}>
          <Field label="Settlement Date" help="Supports keyboard arrows and presets." class={isMobileUI() ? "w-full" : "flex-1"}>
            {(field) => (
              <DatePicker
                value={settlementDate()}
                onChange={({ value }) => settlementDate.set(value)}
                presets={DATE_PRESETS}
                cleanable
                accessibilityLabel={field.label}
                accessibilityDescribedBy={field.describedBy}
              />
            )}
          </Field>

          <Field label="Scheduled Cutover" help="Includes 24-hour time editor." class={isMobileUI() ? "w-full" : "flex-1"}>
            {(field) => (
              <DatePicker
                value={scheduledAt()}
                onChange={({ value }) => scheduledAt.set(value)}
                timePrecision="minute"
                cleanable
                accessibilityLabel={field.label}
                accessibilityDescribedBy={field.describedBy}
              />
            )}
          </Field>
        </View>
      </Card>

      <Card
        title="Date Range Picker"
        subtitle="Two-month side-by-side calendar with quick range presets"
      >
        <Field label="Audit Window" help="Choose start and end dates or pick a preset.">
          {(field) => (
            <DatePicker
              range
              value={auditRange()}
              onChange={({ value }) => auditRange.set(value)}
              presets={RANGE_PRESETS}
              cleanable
              accessibilityLabel={field.label}
              accessibilityDescribedBy={field.describedBy}
            />
          )}
        </Field>
      </Card>
    </View>
  );
}

/** TimePicker: keyboard segment time field. */
export function TimePickerPage() {
  const cutoffTime = signal("16:30:00");
  const openTime = signal("09:00");

  return (
    <View class="gap-6">
      <Card
        title="TimePicker"
        subtitle="Native segment keyboard editing (arrows, digits, Tab) with minute or second precision"
      >
        <View class="flex-row flex-wrap gap-6">
          <Field label="Cutoff Time (HH:MM:SS)" help="Second precision (24h).">
            {(field) => (
              <TimePicker
                value={cutoffTime()}
                precision="second"
                onChange={({ value }) => cutoffTime.set(value)}
                accessibilityLabel={field.label}
                accessibilityDescribedBy={field.describedBy}
              />
            )}
          </Field>
          <Field label="Market Open (HH:MM)" help="Minute precision.">
            {(field) => (
              <TimePicker
                value={openTime()}
                precision="minute"
                onChange={({ value }) => openTime.set(value)}
                accessibilityLabel={field.label}
                accessibilityDescribedBy={field.describedBy}
              />
            )}
          </Field>
          <Field label="Disabled">
            {(field) => (
              <TimePicker defaultValue="12:00" disabled accessibilityLabel={field.label} />
            )}
          </Field>
        </View>
      </Card>
    </View>
  );
}

/** Slider: single value and dual-thumb range sliders. */
export function SliderPage() {
  const zoomLevel = signal<SliderValue>(100);
  const priceBand = signal<SliderValue>([20, 75]);

  return (
    <View class="gap-6">
      <Card
        title="Single & Range Sliders"
        subtitle="1:1 UI-thread pointer tracking with Sail brand fill and live tabular readout"
      >
        <View class="gap-6">
          <View class="flex-row gap-6">
            <Slider
              label="Interface Zoom"
              unit="%"
              min={50}
              max={200}
              step={5}
              value={zoomLevel()}
              onChange={({ value }) => zoomLevel.set(value)}
              class="flex-1"
            />
            <Slider
              label="Allocation Band"
              unit="%"
              min={0}
              max={100}
              step={5}
              value={priceBand()}
              onChange={({ value }) => priceBand.set(value)}
              class="flex-1"
            />
          </View>
          <Slider
            label="Disabled Limit"
            unit="%"
            value={40}
            disabled
            class="w-72"
          />
        </View>
      </Card>
    </View>
  );
}
