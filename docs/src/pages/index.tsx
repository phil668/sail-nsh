import type { ComponentId } from "../store";
import { ColorTokensPage, IconPage, TypographyPage } from "./FoundationsPages";
import { ButtonPage, DividerPage, LinkPage } from "./GeneralPages";
import {
  CheckboxPage,
  CheckTagPage,
  DatePickerPage,
  FieldFormPage,
  InputNumberPage,
  InputPage,
  RadioPage,
  SearchPage,
  SelectPage,
  SliderPage,
  SwitchPage,
  TextareaPage,
  TimePickerPage,
} from "./FormPages";
import {
  BreadcrumbPage,
  MenuPage,
  PaginationPage,
  SegmentedControlPage,
  StepsPage,
  TabsPage,
} from "./NavigationPages";
import {
  AvatarPage,
  BadgePage,
  CardPage,
  CollapsePage,
  DataTablePage,
  DescriptionsPage,
  EmptyPage,
  StatisticPage,
  TagPage,
} from "./DataDisplayPages";
import {
  AlertPage,
  DialogPage,
  DrawerPage,
  LoadingPage,
  PopconfirmPage,
  PopoverPage,
  ProgressPage,
  ResultPage,
  SkeletonPage,
  ToastPage,
  TooltipPage,
} from "./FeedbackPages";
import {
  CommandPalettePage,
  ContextMenuPage,
  ShortcutInputPage,
  SplitPanePage,
  ToolbarPage,
  TreePage,
} from "./DesktopKitPages";
import {
  ActionSheetPage,
  CellPage,
  GridPage,
  NavBarPage,
  NoticeBarPage,
  PickerPage,
  PopupPage,
  StepperPage,
  TabBarPage,
  VirtualListPage,
} from "./MobileKitPages";

/** Renders the dedicated showcase page for an individual component id. */
export function renderComponentPage(id: ComponentId) {
  switch (id) {
    // Foundations
    case "color-tokens":
      return <ColorTokensPage />;
    case "typography":
      return <TypographyPage />;
    case "icon":
      return <IconPage />;

    // General
    case "button":
      return <ButtonPage />;
    case "link":
      return <LinkPage />;
    case "divider":
      return <DividerPage />;

    // Form & Input
    case "field":
      return <FieldFormPage />;
    case "input":
      return <InputPage />;
    case "textarea":
      return <TextareaPage />;
    case "input-number":
      return <InputNumberPage />;
    case "search":
      return <SearchPage />;
    case "select":
      return <SelectPage />;
    case "checkbox":
      return <CheckboxPage />;
    case "radio":
      return <RadioPage />;
    case "switch":
      return <SwitchPage />;
    case "check-tag":
      return <CheckTagPage />;
    case "date-picker":
      return <DatePickerPage />;
    case "time-picker":
      return <TimePickerPage />;
    case "slider":
      return <SliderPage />;

    // Navigation
    case "tabs":
      return <TabsPage />;
    case "segmented-control":
      return <SegmentedControlPage />;
    case "breadcrumb":
      return <BreadcrumbPage />;
    case "menu":
      return <MenuPage />;
    case "pagination":
      return <PaginationPage />;
    case "steps":
      return <StepsPage />;

    // Data Display
    case "card":
      return <CardPage />;
    case "tag":
      return <TagPage />;
    case "badge":
      return <BadgePage />;
    case "avatar":
      return <AvatarPage />;
    case "data-table":
      return <DataTablePage />;
    case "collapse":
      return <CollapsePage />;
    case "statistic":
      return <StatisticPage />;
    case "descriptions":
      return <DescriptionsPage />;
    case "empty":
      return <EmptyPage />;

    // Feedback & Overlays
    case "alert":
      return <AlertPage />;
    case "dialog":
      return <DialogPage />;
    case "drawer":
      return <DrawerPage />;
    case "popover":
      return <PopoverPage />;
    case "popconfirm":
      return <PopconfirmPage />;
    case "tooltip":
      return <TooltipPage />;
    case "toast":
      return <ToastPage />;
    case "progress":
      return <ProgressPage />;
    case "loading":
      return <LoadingPage />;
    case "skeleton":
      return <SkeletonPage />;
    case "result":
      return <ResultPage />;

    // Desktop Kit
    case "command-palette":
      return <CommandPalettePage />;
    case "toolbar":
      return <ToolbarPage />;
    case "split-pane":
      return <SplitPanePage />;
    case "tree":
      return <TreePage />;
    case "context-menu":
      return <ContextMenuPage />;
    case "shortcut-input":
      return <ShortcutInputPage />;

    // Mobile Kit
    case "nav-bar":
      return <NavBarPage />;
    case "tab-bar":
      return <TabBarPage />;
    case "cell":
      return <CellPage />;
    case "popup":
      return <PopupPage />;
    case "action-sheet":
      return <ActionSheetPage />;
    case "notice-bar":
      return <NoticeBarPage />;
    case "picker":
      return <PickerPage />;
    case "stepper":
      return <StepperPage />;
    case "virtual-list":
      return <VirtualListPage />;
    case "grid":
      return <GridPage />;
  }
}
