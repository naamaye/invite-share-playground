import type { ShareCopy } from "./shareCopy";

export type PersonRole =
  | "default-editor"
  | "owner"
  | "editor"
  | "contributor"
  | "assigned-contributor"
  | "viewer";

export type GeneralAccessRole =
  | "editor"
  | "contributor"
  | "assigned-contributor"
  | "viewer";

export type AvatarColor =
  | "done-green"
  | "grass_green"
  | "bright-blue"
  | "purple"
  | "dark_indigo"
  | "teal"
  | "stuck-red"
  | "egg_yolk"
  | "lipstick";

/**
 * Top-level share surface / product area (Figma Invite—share mapping use cases).
 * Sits above Access / Tabs / Role / List / Screen toggles in the playground.
 */
export type ShareUseCase =
  | "workspace"
  | "board"
  | "dataset"
  | "dashboard"
  | "doc"
  | "project"
  | "portfolio"
  | "board-view"
  | "form"
  | "canvas"
  | "vibe-app"
  | "workflow"
  | "agent"
  | "notetaker";

/** @deprecated Prefer showGeneralAccess / showPublicLink toggles. */
export type AccessFooterMode = "general-only" | "general-and-public-link";
export type TabsMode = "no-tabs" | "with-tabs";
export type ListVariant = "max-no-scroll" | "with-scroll" | "empty";
/** General access row: no role control, readonly role badge, or editable role dropdown. */
export type GeneralAccessRoleMode = "none" | "readonly" | "editable";
/**
 * Asset privacy type for General access copy/options:
 * - main: open to the whole account
 * - private: only invited people
 * - shareable: can include guests from outside the account
 */
export type AssetPrivacyType = "main" | "private" | "shareable";
/** Where the Copy link control sits in the modal. */
export type CopyLinkPosition = "footer" | "header";
/** Where External link is entered from when enabled. */
export type ExternalLinkEntry = "footer-row" | "copy-menu";
/** Participants attention banner placement (flow still being explored). */
export type AttentionBoxPlacement = "off" | "top" | "footer";

/** Independent footer access extras (playground toggles). */
export type AccessFooterToggles = {
  showGeneralAccess: boolean;
  showPublicLink: boolean;
  showAddToDirectory: boolean;
  showExport: boolean;
};

/** Customer screen heights chosen from BigBrain browser-height distribution. */
export type ScreenHeight = 720 | 800 | 900 | 1080;

export interface Person {
  id: string;
  name: string;
  title: string;
  initials: string;
  avatarColor: AvatarColor;
  photoUrl?: string;
  role: PersonRole;
  isYou?: boolean;
  /** Guest / outside the account — shows External label in Variants. */
  isExternal?: boolean;
  /** Pending admin approval after “Request to invite”. */
  isRequested?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  ownerName: string;
  role: PersonRole;
  avatarUrl: string;
}

export interface SuggestedAgent {
  id: string;
  name: string;
  description: string;
  avatarUrl: string;
}

export interface SearchablePerson {
  id: string;
  name: string;
  title: string;
  initials: string;
  avatarColor: AvatarColor;
  photoUrl?: string;
}

export interface InviteShareModalProps {
  /** Which surface is being shared (drives title + access copy). */
  useCase?: ShareUseCase;
  /**
   * @deprecated Use showGeneralAccess / showPublicLink instead.
   * Still honored when the new toggles are omitted.
   */
  accessFooter?: AccessFooterMode;
  /** Show the General access row. */
  showGeneralAccess?: boolean;
  /** Enable external link (opens a nested create screen). */
  showPublicLink?: boolean;
  /**
   * Where External link is entered from when enabled:
   * - footer-row: row under General access (previous pattern)
   * - copy-menu: item under the Copy link split button
   */
  externalLinkEntry?: ExternalLinkEntry;
  /** Show the Add to agent directory card. */
  showAddToDirectory?: boolean;
  /**
   * @deprecated Export row removed from the prototype (Claude review).
   * Kept optional so old URLs don’t break.
   */
  showExport?: boolean;
  /** Show People / Agents tabs under search. */
  tabsMode?: TabsMode;
  /**
   * People/agents list:
   * - max-no-scroll: capped list that fits without scrolling
   * - with-scroll: long list that scrolls
   * - empty: only "(you)" on People; suggested agents on Agents
   */
  listVariant?: ListVariant;
  /**
   * General access role control:
   * - none: no role UI
   * - readonly: role label badge, not editable
   * - editable: Vibe Dropdown to change role
   */
  generalAccessRoleMode?: GeneralAccessRoleMode;
  /**
   * Asset privacy type — drives the General access privacy dropdown.
   * Defaults to private (“Specific people”).
   */
  assetPrivacyType?: AssetPrivacyType;
  /** Called when the in-modal General access privacy dropdown changes. */
  onAssetPrivacyTypeChange?: (value: AssetPrivacyType) => void;
  /** Place Copy link in the footer (default) or top-right header. */
  copyLinkPosition?: CopyLinkPosition;
  /**
   * Participants attention banner:
   * - off: hidden
   * - top: under the title, above search
   * - footer: at the very bottom of the modal, under Done
   */
  attentionBoxPlacement?: AttentionBoxPlacement;
  /**
   * Simulated browser viewport height in px.
   * Modal height is always 80% of this value.
   */
  screenHeight?: ScreenHeight;
  /** When false, only render the modal (playground supplies the viewport frame). */
  showEnvironment?: boolean;
  /**
   * How role / privacy / expiry pickers render:
   * - dropdown: Vibe Dropdown (use-cases mode default)
   * - menu: MenuButton + menu with chevron (V1 / V2 playground)
   */
  selectionControl?: "dropdown" | "menu";
  /**
   * Design playground version. V2 uses a list-row General access that opens
   * a nested Share settings screen. Ignored in use-cases mode.
   */
  designVersion?: "v1" | "v2";
  /** Partial copy overrides for UX writing review (V1 / V2 playground). */
  copy?: Partial<ShareCopy>;
  className?: string;
}

export const ROLE_OPTIONS: {
  value: PersonRole;
  label: string;
  description: string;
}[] = [
  {
    value: "owner",
    label: "Owner",
    description: "Manage the board and edit everything.",
  },
  {
    value: "editor",
    label: "Editor",
    description: "View and edit everything on this board.",
  },
  {
    value: "contributor",
    label: "Contributor",
    description: "Can create and edit items.",
  },
  {
    value: "assigned-contributor",
    label: "Assigned contributor",
    description: "Only edit items assigned to them.",
  },
  {
    value: "viewer",
    label: "Viewer",
    description: "Only view the board and add updates.",
  },
];

export const GENERAL_ACCESS_OPTIONS: {
  value: GeneralAccessRole;
  label: string;
  description: string;
}[] = [
  {
    value: "editor",
    label: "Editor",
    description: "View and edit everything on this board.",
  },
  {
    value: "contributor",
    label: "Contributor",
    description: "Can create and edit items.",
  },
  {
    value: "assigned-contributor",
    label: "Assigned contributor",
    description: "Only edit items assigned to them.",
  },
  {
    value: "viewer",
    label: "Viewer",
    description: "Only view the board and add updates.",
  },
];

export const EDIT_PERMISSIONS_OPTION = {
  value: "edit-permissions" as const,
  label: "Edit permissions",
};

export function roleLabel(role: PersonRole): string {
  return ROLE_OPTIONS.find(option => option.value === role)?.label ?? role;
}

export const SCREEN_HEIGHT_OPTIONS: {
  value: ScreenHeight;
  label: string;
  note: string;
}[] = [
  { value: 720, label: "720", note: "Figma baseline · ~700px bucket" },
  { value: 800, label: "800", note: "Common laptop height" },
  { value: 900, label: "900", note: "Most common customer height" },
  { value: 1080, label: "1080", note: "Large desktop displays" },
];

export const SHARE_USE_CASE_OPTIONS: {
  value: ShareUseCase;
  label: string;
  /** Phrase used in “Share this …” and general-access copy. */
  areaLabel: string;
}[] = [
  { value: "workspace", label: "Workspace", areaLabel: "workspace" },
  { value: "board", label: "Board", areaLabel: "board" },
  { value: "dataset", label: "Dataset", areaLabel: "dataset" },
  { value: "dashboard", label: "Dashboard", areaLabel: "dashboard" },
  { value: "doc", label: "Doc", areaLabel: "doc" },
  { value: "project", label: "Project", areaLabel: "project" },
  { value: "portfolio", label: "Portfolio", areaLabel: "portfolio" },
  { value: "board-view", label: "Board view", areaLabel: "board view" },
  { value: "form", label: "Form", areaLabel: "form" },
  { value: "canvas", label: "Canvas", areaLabel: "canvas" },
  { value: "vibe-app", label: "Vibe App", areaLabel: "Vibe App" },
  { value: "workflow", label: "Workflow", areaLabel: "workflow" },
  { value: "agent", label: "Agent", areaLabel: "agent" },
  { value: "notetaker", label: "NoteTaker", areaLabel: "meeting" },
];

export const ASSET_PRIVACY_TYPE_OPTIONS: {
  value: AssetPrivacyType;
  label: string;
}[] = [
  { value: "main", label: "Main" },
  { value: "private", label: "Private" },
  { value: "shareable", label: "Shareable" },
];

export const COPY_LINK_POSITION_OPTIONS: {
  value: CopyLinkPosition;
  label: string;
}[] = [
  { value: "footer", label: "Footer" },
  { value: "header", label: "Header" },
];

export const EXTERNAL_LINK_ENTRY_OPTIONS: {
  value: ExternalLinkEntry;
  label: string;
}[] = [
  { value: "footer-row", label: "Footer row" },
  { value: "copy-menu", label: "Copy link menu" },
];

export const ATTENTION_BOX_PLACEMENT_OPTIONS: {
  value: AttentionBoxPlacement;
  label: string;
}[] = [
  { value: "off", label: "Off" },
  { value: "top", label: "Top" },
  { value: "footer", label: "Footer" },
];

export function shareAreaLabel(useCase: ShareUseCase): string {
  return (
    SHARE_USE_CASE_OPTIONS.find(option => option.value === useCase)?.areaLabel ?? "board"
  );
}

/** Canonical Access / Tabs / Role setup per share use case (playground defaults + reset). */
export type ShareUseCaseVariantDefaults = AccessFooterToggles & {
  tabsMode: TabsMode;
  generalAccessRoleMode: GeneralAccessRoleMode;
};

const ACCESS_GENERAL_ONLY: AccessFooterToggles = {
  showGeneralAccess: true,
  showPublicLink: false,
  showAddToDirectory: false,
  showExport: false,
};

const ACCESS_GENERAL_AND_PUBLIC: AccessFooterToggles = {
  showGeneralAccess: true,
  showPublicLink: true,
  showAddToDirectory: false,
  showExport: false,
};

export const SHARE_USE_CASE_VARIANT_DEFAULTS: Record<
  ShareUseCase,
  ShareUseCaseVariantDefaults
> = {
  workspace: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "none",
  },
  board: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "editable",
  },
  dataset: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "editable",
  },
  dashboard: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "none",
  },
  doc: {
    ...ACCESS_GENERAL_AND_PUBLIC,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "editable",
  },
  project: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "editable",
  },
  portfolio: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "editable",
  },
  "board-view": {
    ...ACCESS_GENERAL_AND_PUBLIC,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "editable",
  },
  form: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "editable",
  },
  canvas: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "none",
  },
  "vibe-app": {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "none",
  },
  workflow: {
    ...ACCESS_GENERAL_ONLY,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "none",
  },
  agent: {
    ...ACCESS_GENERAL_ONLY,
    showAddToDirectory: true,
    tabsMode: "no-tabs",
    generalAccessRoleMode: "none",
  },
  notetaker: {
    ...ACCESS_GENERAL_AND_PUBLIC,
    tabsMode: "with-tabs",
    generalAccessRoleMode: "editable",
  },
};

export function variantsForUseCase(useCase: ShareUseCase): ShareUseCaseVariantDefaults {
  return SHARE_USE_CASE_VARIANT_DEFAULTS[useCase];
}
