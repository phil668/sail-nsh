import { signal, Text, View } from "nsh";
import {
  Alert,
  Button,
  ButtonGroup,
  Card,
  confirmAction,
  Dialog,
  Divider,
  Drawer,
  Field,
  Input,
  Loading,
  Popconfirm,
  Popover,
  Progress,
  Result,
  SegmentedControl,
  Skeleton,
  SkeletonText,
  Spinner,
  toast,
  Tooltip,
  type ResultStatus,
} from "sail-nsh";

/** Alert: inline semantic status banners. */
export function AlertPage() {
  const showInfo = signal(true);

  return (
    <View class="gap-6">
      <Card
        title="Inline Alerts"
        subtitle="Semantic icon + copy + soft tinted surface for actionable status"
        extra={
          <If when={!showInfo()}>
            <Button
              size="sm"
              variant="ghost"
              label="Restore Banner"
              onPress={() => showInfo.set(true)}
            />
          </If>
        }
      >
        <View class="gap-3">
          <If when={showInfo()}>
            <Alert
              tone="info"
              title="New desktop runtime available"
              description="Update when convenient to pick up native Liquid Glass and DataTable fixes."
              closable
              onClose={() => showInfo.set(false)}
            />
          </If>
          <Alert tone="success" title="All settlement batches reconciled" />
          <Alert
            tone="warning"
            title="Certificate expires in 7 days"
            description="Rotate the signing certificate before Friday's release cut."
          />
          <Alert
            tone="danger"
            title="Connection to HK gateway interrupted"
            description="Retrying automatically; verify proxy settings if this persists."
          />
        </View>
      </Card>
    </View>
  );
}

/** Dialog: modal form dialog and native system AlertDialog confirmation. */
export function DialogPage() {
  const dialogOpen = signal(false);
  const renameDraft = signal("Sail Desktop Shell");
  const savedTitle = signal("Sail Desktop Shell");
  const alertResult = signal("No confirmation run yet");

  const handleRename = () => {
    const trimmed = renameDraft().trim();
    if (!trimmed) return;
    savedTitle.set(trimmed);
    dialogOpen.set(false);
    toast.success("Renamed workspace", `Updated title to “${trimmed}”.`);
  };

  const handleDeleteConfirm = async () => {
    const confirmed = await confirmAction({
      title: `Delete “${savedTitle()}”?`,
      description: "This removes local workspace preferences and cannot be undone.",
      confirmLabel: "Delete",
      destructive: true,
    });
    alertResult.set(confirmed ? "Confirmed deletion" : "Cancelled deletion");
    if (confirmed) {
      toast.danger("Workspace deleted");
    }
  };

  return (
    <View class="gap-6">
      <Card
        title="Modal Dialog & Native AlertDialog"
        subtitle="Use Dialog for short focused forms and confirmAction() for native destructive prompts"
      >
        <View class="gap-4">
          <View class="flex-row flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              label="Open Dialog"
              onPress={() => {
                renameDraft.set(savedTitle());
                dialogOpen.set(true);
              }}
            />
            <Button variant="danger" label="Confirm Delete…" onPress={handleDeleteConfirm} />
          </View>

          <View class="flex-row items-center gap-4 rounded-(--radius) bg-surface-subtle px-3 py-2">
            <Text class="text-xs text-text-secondary">Workspace: {savedTitle()}</Text>
            <Divider orientation="vertical" class="h-3.5" />
            <Text class="text-xs text-text-secondary">AlertDialog: {alertResult()}</Text>
          </View>
        </View>
      </Card>

      <Dialog
        open={dialogOpen()}
        onOpenChange={dialogOpen.set}
        title="Rename Workspace"
        description="Updates the title shown in the window header and application menu."
        footer={
          <>
            <Button variant="outline" label="Cancel" onPress={() => dialogOpen.set(false)} />
            <Button variant="primary" label="Rename" onPress={handleRename} />
          </>
        }
      >
        <Field label="Workspace Name" required>
          {(field) => (
            <Input
              value={renameDraft()}
              onChange={({ value }) => renameDraft.set(value)}
              onSubmit={handleRename}
              accessibilityLabel={field.label}
              returnKeyType="done"
            />
          )}
        </Field>
      </Dialog>
    </View>
  );
}

/** Drawer: trailing-edge inspector sheet. */
export function DrawerPage() {
  const drawerOpen = signal(false);
  const savedTitle = signal("Sail Desktop Shell");

  return (
    <View class="gap-6">
      <Card
        title="Trailing-Edge Drawer"
        subtitle="Supplementary Sheet panel anchored to the trailing window edge with Escape dismissal"
      >
        <View class="gap-3">
          <Button
            variant="outline"
            icon="panel-right"
            label="Open Drawer"
            onPress={() => drawerOpen.set(true)}
          />
          <Text class="text-xs text-text-secondary">Current window title: {savedTitle()}</Text>
        </View>
      </Card>

      <Drawer
        open={drawerOpen()}
        onOpenChange={drawerOpen.set}
        title="Inspector Drawer"
        subtitle="Supplementary settings panel anchored to the trailing window edge"
        footer={
          <>
            <Button variant="outline" label="Close" onPress={() => drawerOpen.set(false)} />
            <Button
              variant="primary"
              label="Apply"
              onPress={() => {
                drawerOpen.set(false);
                toast.success("Inspector settings applied");
              }}
            />
          </>
        }
      >
        <Alert
          tone="info"
          title="Keyboard friendly"
          description="Press Escape or click outside to dismiss the drawer and restore focus."
        />
        <Field label="Window Title">
          {(field) => (
            <Input
              value={savedTitle()}
              onChange={({ value }) => savedTitle.set(value)}
              accessibilityLabel={field.label}
            />
          )}
        </Field>
      </Drawer>
    </View>
  );
}

/** Popover: trigger-anchored floating panel. */
export function PopoverPage() {
  return (
    <View class="gap-6">
      <Card
        title="Anchored Popover"
        subtitle="Uses unified Sail popover surface with native anchor placement and Escape dismissal"
      >
        <Popover
          title="Quick Summary"
          trigger={<Button variant="outline" label="Open Popover" />}
        >
          <Text class="text-xs leading-5 text-text-secondary">
            Anchored to its trigger using the unified Sail popover surface and Escape dismissal.
          </Text>
          <Button
            size="sm"
            variant="secondary"
            label="Ping Toast"
            onPress={() => toast.info("Popover action triggered")}
          />
        </Popover>
      </Card>
    </View>
  );
}

/** Popconfirm: lightweight inline confirmation popover. */
export function PopconfirmPage() {
  const result = signal("No inline confirmation yet");

  return (
    <View class="gap-6">
      <Card
        title="Inline Popconfirm"
        subtitle="Confirms a local action next to its trigger without interrupting with a full modal"
      >
        <View class="flex-row items-center gap-4">
          <Popconfirm
            title="Remove cached bundle?"
            description="The next launch will rebuild bytecode locally."
            tone="danger"
            confirmLabel="Remove"
            onConfirm={() => {
              result.set("Removed cached bundle");
              toast.warning("Cache cleared");
            }}
            trigger={<Button variant="outline" label="Popconfirm" />}
          />
          <Text class="text-xs text-text-secondary">Popconfirm: {result()}</Text>
        </View>
      </Card>
    </View>
  );
}

/** Tooltip: concise hover and focus hints with shortcut badges. */
export function TooltipPage() {
  return (
    <View class="gap-6">
      <Card
        title="Tooltips & Shortcut Hints"
        subtitle="Reserve tooltips for icon-only controls, truncated labels, and keyboard shortcuts"
      >
        <View class="flex-row flex-wrap items-center gap-3">
          <Button
            variant="outline"
            label="Hover for Tooltip"
            tooltip={<Tooltip content="Native NSH Tooltip with shortcut" shortcut="⌘I" />}
          />
          <Button
            variant="ghost"
            label="Plain Hint"
            tooltip={<Tooltip content="Exports the active workspace snapshot" />}
          />
        </View>
      </Card>
    </View>
  );
}

/** Toast: stacked transient notifications across semantic tones. */
export function ToastPage() {
  return (
    <View class="gap-6">
      <Card
        title="Toast Notifications"
        subtitle="Stacked bottom-right notifications with motion tokens and optional inline retry action"
      >
        <View class="flex-row flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            label="Info Toast"
            onPress={() => toast.info("Sync started", "Fetching latest Sail tokens…")}
          />
          <Button
            variant="outline"
            label="Success Toast"
            onPress={() => toast.success("Changes published")}
          />
          <Button
            variant="outline"
            label="Warning Toast"
            onPress={() => toast.warning("Rate limit approaching")}
          />
          <Button
            variant="outline"
            label="Danger Toast"
            onPress={() =>
              toast.show({
                tone: "danger",
                title: "Upload failed",
                description: "Check network permissions.",
                actionLabel: "Retry",
                onAction: () => toast.info("Retrying upload…"),
              })
            }
          />
        </View>
      </Card>
    </View>
  );
}

/** Progress: determinate and indeterminate progress bars. */
export function ProgressPage() {
  const progressValue = signal(68);

  return (
    <View class="gap-6">
      <Card
        title="Progress Bars"
        subtitle="Smooth fill transitions with semantic tones and indeterminate pulse"
        extra={
          <Button
            size="sm"
            variant="outline"
            label="+15%"
            onPress={() =>
              progressValue.update((v) => (v >= 100 ? 20 : Math.min(100, v + 15)))
            }
          />
        }
      >
        <View class="gap-3">
          <Progress label="Bundle Verification" value={progressValue()} />
          <Progress label="Settlement Sync" value={100} tone="success" />
          <Progress label="Quota Usage" value={84} tone="warning" size="sm" />
          <Progress label="Reconnecting Gateway…" indeterminate size="sm" />
        </View>
      </Card>
    </View>
  );
}

/** Loading: region overlay wrapper and inline Spinner. */
export function LoadingPage() {
  const regionLoading = signal(false);

  return (
    <View class="gap-6">
      <Card
        title="Region Loading Overlay"
        subtitle="Preserves layout geometry and dims wrapped content under a translucent Sail surface"
        extra={
          <Button
            size="sm"
            variant="outline"
            label={regionLoading() ? "Stop Loading" : "Toggle Loading"}
            onPress={() => regionLoading.update((v) => !v)}
          />
        }
      >
        <Loading loading={regionLoading()} tip="Syncing ledger…">
          <View class="gap-2 rounded-(--radius) border border-border-subtle bg-surface-subtle p-4">
            <Text class="text-sm font-medium text-foreground">Live Ledger Snapshot</Text>
            <Text class="text-xs leading-5 text-text-secondary">
              Toggle loading above to preview the translucent Sail overlay without layout shift.
            </Text>
          </View>
        </Loading>
      </Card>

      <Card title="Standalone Spinner" subtitle="Reduced-motion-safe indicators across size tiers">
        <View class="flex-row flex-wrap items-center gap-6">
          <Spinner size="sm" label="Small heartbeat" />
          <Spinner size="md" label="Loading records…" />
          <Spinner size="lg" label="Syncing…" />
        </View>
      </Card>
    </View>
  );
}

/** Skeleton: content geometry placeholders. */
export function SkeletonPage() {
  return (
    <View class="gap-6">
      <Card
        title="Skeleton Placeholders"
        subtitle="Use only while content is genuinely loading and its shape is known"
      >
        <View class="gap-4 rounded-(--radius) border border-border-subtle bg-surface-subtle/40 p-4">
          <View class="flex-row items-center gap-3">
            <Skeleton shape="circle" class="size-10" />
            <View class="flex-1 gap-1.5">
              <Skeleton class="h-3.5 w-36" />
              <Skeleton class="h-3 w-24" />
            </View>
          </View>
          <SkeletonText lines={3} />
        </View>
      </Card>
    </View>
  );
}

/** Result: decisive full-section outcome banners. */
export function ResultPage() {
  const status = signal<ResultStatus>("success");

  const copy = () => {
    switch (status()) {
      case "success":
        return {
          title: "Settlement Batch Submitted",
          subtitle: "Reference TX-2026-1223 has been queued for clearing and audit logging.",
        };
      case "warning":
        return {
          title: "Dual-Control Approval Required",
          subtitle: "A second signer must approve this transfer before the 16:30 cutoff.",
        };
      case "error":
        return {
          title: "Clearing Gateway Rejected Batch",
          subtitle: "Check counterparty BIC formatting and resubmit when corrected.",
        };
      default:
        return {
          title: "Submission Queued",
          subtitle: "Your request is waiting for the next scheduled clearing window.",
        };
    }
  };

  return (
    <View class="gap-6">
      <Card
        title="Outcome Result"
        subtitle="Switch status below to inspect semantic emblem, copy, and action hierarchy"
        extra={
          <SegmentedControl
            size="sm"
            accessibilityLabel="Result status"
            value={status()}
            onChange={(v) => status.set(v as ResultStatus)}
            options={[
              { value: "success", label: "Success" },
              { value: "info", label: "Info" },
              { value: "warning", label: "Warning" },
              { value: "error", label: "Error" },
            ]}
          />
        }
      >
        <Result
          status={status()}
          title={copy().title}
          subtitle={copy().subtitle}
          actions={
            <ButtonGroup>
              <Button variant="outline" label="View Audit Log" />
              <Button variant="primary" label="New Settlement" />
            </ButtonGroup>
          }
        />
      </Card>
    </View>
  );
}
