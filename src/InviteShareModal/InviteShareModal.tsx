import React, { useEffect, useMemo, useRef, useState } from "react";
import { ShareCopyContext, useShareCopy } from "./ShareCopyContext";
import {
  fillTemplate,
  mergeShareCopy,
  shareTitle,
  type ShareCopy,
} from "./shareCopy";
import {
  AttentionBox,
  Avatar,
  Button,
  Checkbox,
  Dropdown,
  IconButton,
  Label,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  Search,
  SplitButton,
  SplitButtonMenu,
  Tab,
  TabList,
  TabsContext,
  TextField,
  Toggle,
} from "@vibe/core";
import {
  CloseSmall,
  Delete,
  DropdownChevronDown,
  DropdownChevronRight,
  Edit,
  Globe,
  Guest,
  Key,
  Link,
  Locked,
  MoveArrowLeft,
} from "@vibe/icons";
import cx from "classnames";
import styles from "./InviteShareModal.module.scss";
import directoryAvatars from "./assets/directory-avatars.png";
import AgentAvatar from "../AgentAvatar/AgentAvatar";
import {
  INITIAL_AGENTS,
  PEOPLE_EMPTY,
  PEOPLE_MAX_NO_SCROLL,
  PEOPLE_WITH_SCROLL,
  SUGGESTABLE_PEOPLE,
  SUGGESTED_AGENTS,
} from "./mockData";
import {
  Agent,
  AssetPrivacyType,
  EDIT_PERMISSIONS_OPTION,
  GENERAL_ACCESS_OPTIONS,
  GeneralAccessRole,
  InviteShareModalProps,
  Person,
  PersonRole,
  ROLE_OPTIONS,
  ScreenHeight,
  SearchablePerson,
  shareAreaLabel,
  ShareUseCase,
} from "./types";

const EMAIL_LIKE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;

type AccessIcon = React.FC<React.SVGProps<SVGSVGElement>>;

/** Accounts — from Invite/share Figma mapping (not in @vibe/icons). */
const AccountsIcon: AccessIcon = props => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M2.39707 3.1998C2.39707 2.4266 3.02387 1.7998 3.79707 1.7998H12.2031C12.9763 1.7998 13.6031 2.4266 13.6031 3.1998V12.7998C13.6031 12.8677 13.5983 12.9345 13.589 12.9998H14.5968C14.9282 12.9998 15.1968 13.2684 15.1968 13.5998C15.1968 13.9312 14.9282 14.1998 14.5968 14.1998H12.2031H3.79707H1.40313C1.07175 14.1998 0.803125 13.9312 0.803125 13.5998C0.803125 13.2684 1.07175 12.9998 1.40313 12.9998H2.41124C2.4019 12.9345 2.39707 12.8677 2.39707 12.7998V3.1998ZM3.79707 12.9998H5.61148C5.60211 12.9344 5.59726 12.8675 5.59726 12.7996V10.203C5.59726 9.42976 6.22407 8.80296 6.99726 8.80296H9.0032C9.77632 8.80296 10.4032 9.42976 10.4032 10.203V12.7996C10.4032 12.8675 10.3983 12.9344 10.389 12.9998H12.2031C12.3136 12.9998 12.4031 12.9102 12.4031 12.7998V3.1998C12.4031 3.08934 12.3136 2.9998 12.2031 2.9998H3.79707C3.68661 2.9998 3.59707 3.08934 3.59707 3.1998V12.7998C3.59707 12.9102 3.68661 12.9998 3.79707 12.9998ZM6.99726 10.003C6.88681 10.003 6.79726 10.0925 6.79726 10.203V12.7996C6.79726 12.91 6.88681 12.9996 6.99726 12.9996H9.0032C9.1136 12.9996 9.2032 12.91 9.2032 12.7996V10.203C9.2032 10.0925 9.1136 10.003 9.0032 10.003H6.99726ZM7.20005 4.7998C7.20005 5.24163 6.84188 5.5998 6.40005 5.5998C5.95822 5.5998 5.60005 5.24163 5.60005 4.7998C5.60005 4.35797 5.95822 3.9998 6.40005 3.9998C6.84188 3.9998 7.20005 4.35797 7.20005 4.7998ZM6.40005 7.9998C6.84188 7.9998 7.20005 7.64163 7.20005 7.1998C7.20005 6.75797 6.84188 6.3998 6.40005 6.3998C5.95822 6.3998 5.60005 6.75797 5.60005 7.1998C5.60005 7.64163 5.95822 7.9998 6.40005 7.9998ZM10.4001 4.7998C10.4001 5.24163 10.0418 5.5998 9.60008 5.5998C9.15824 5.5998 8.80008 5.24163 8.80008 4.7998C8.80008 4.35797 9.15824 3.9998 9.60008 3.9998C10.0418 3.9998 10.4001 4.35797 10.4001 4.7998ZM9.60008 7.9998C10.0418 7.9998 10.4001 7.64163 10.4001 7.1998C10.4001 6.75797 10.0418 6.3998 9.60008 6.3998C9.15824 6.3998 8.80008 6.75797 8.80008 7.1998C8.80008 7.64163 9.15824 7.9998 9.60008 7.9998Z"
      fillRule="evenodd"
      clipRule="evenodd"
      fill="currentColor"
    />
  </svg>
);

type PrivacyMenuOption = {
  value: AssetPrivacyType;
  label: string;
  description: string;
  Icon: AccessIcon | typeof Locked | typeof Globe;
};

function privacyMenuOptions(copy: ShareCopy): PrivacyMenuOption[] {
  return [
    {
      value: "private",
      label: copy.privacySpecificPeople,
      description: copy.privacySpecificPeopleDesc,
      Icon: Locked,
    },
    {
      value: "main",
      label: copy.privacyAnyoneInAccount,
      description: copy.privacyAnyoneInAccountDesc,
      Icon: AccountsIcon,
    },
    {
      value: "shareable",
      label: copy.privacyAnyoneWithLink,
      description: copy.privacyAnyoneWithLinkDesc,
      Icon: Globe,
    },
  ];
}

function privacyOptionFor(type: AssetPrivacyType, copy: ShareCopy): PrivacyMenuOption {
  const options = privacyMenuOptions(copy);
  return options.find(option => option.value === type) ?? options[0];
}

function generalAccessEntityDescription(
  privacy: AssetPrivacyType,
  role: GeneralAccessRole,
  copy: ShareCopy
): string {
  if (privacy === "main") {
    if (role === "viewer") return copy.gaGroupCanView;
    if (role === "contributor" || role === "assigned-contributor") {
      return copy.gaGroupCanContribute;
    }
    return copy.gaGroupCanEdit;
  }
  return privacyOptionFor(privacy, copy).description;
}

function privacyTriggerLabel(privacy: AssetPrivacyType, copy: ShareCopy): string {
  if (privacy === "main") return copy.accountAccessLabel;
  return privacyOptionFor(privacy, copy).label;
}

function v2GeneralAccessHint(privacy: AssetPrivacyType, copy: ShareCopy): string {
  if (privacy === "main") return copy.v2HintAccount;
  if (privacy === "shareable") return copy.v2HintShareable;
  return copy.v2HintPrivate;
}

function v2AccessLevelFromRole(role: GeneralAccessRole): "view" | "edit" {
  return role === "viewer" ? "view" : "edit";
}

function v2RoleFromAccessLevel(level: "view" | "edit"): GeneralAccessRole {
  return level === "view" ? "viewer" : "editor";
}

type AccessLevelOption = { value: "view" | "edit"; label: string };

function v2AccessLevelOptions(copy: ShareCopy): AccessLevelOption[] {
  return [
    { value: "view", label: copy.roleViewer },
    { value: "edit", label: copy.roleEditor },
  ];
}

function accessLevelOptionFor(level: "view" | "edit", copy: ShareCopy): AccessLevelOption {
  const options = v2AccessLevelOptions(copy);
  return options.find(option => option.value === level) ?? options[1];
}

function personRoleLabel(copy: ShareCopy, role: string): string {
  switch (role) {
    case "owner":
      return copy.roleOwner;
    case "editor":
    case "default-editor":
      return copy.roleEditor;
    case "contributor":
      return copy.roleContributor;
    case "assigned-contributor":
      return copy.roleAssignedContributor;
    case "viewer":
      return copy.roleViewer;
    default:
      return role;
  }
}

/** Figma Invite/share mapping — medium square icon avatar per privacy option. */
function PrivacyAccessAvatar({ privacy }: { privacy: AssetPrivacyType }) {
  const copy = useShareCopy();
  const { Icon, label } = privacyOptionFor(privacy, copy);
  return (
    <div className={styles.privacyAccessAvatar} aria-hidden title={label}>
      <Icon className={styles.privacyAccessAvatarIcon} />
    </div>
  );
}

function GeneralAccessPrivacyMenu({
  value,
  onChange,
  trigger,
}: {
  value: AssetPrivacyType;
  onChange: (value: AssetPrivacyType) => void;
  trigger: React.ComponentProps<typeof MenuButton>["triggerElement"];
}) {
  const shareCopy = useShareCopy();
  return (
    <MenuButton
      className={styles.privacyMenuButton}
      closeMenuOnItemClick
      dialogClassName="invite-share-role-menu"
      dialogPosition="bottom-start"
      zIndex={1000}
      aria-label={shareCopy.generalAccess}
      triggerElement={trigger}
    >
      <Menu id="general-access-privacy-menu" size="medium">
        {privacyMenuOptions(shareCopy).map(option => (
          <MenuItem
            key={option.value}
            title={option.label}
            // Vibe SubIcon typing is stricter than our AccessIcon / Locked / Globe mix.
            icon={option.Icon as never}
            selected={option.value === value}
            onClick={() => onChange(option.value)}
          />
        ))}
      </Menu>
    </MenuButton>
  );
}

function initialsFromQuery(query: string): string {
  const trimmed = query.trim();
  if (EMAIL_LIKE.test(trimmed)) {
    return trimmed.slice(0, 2).toUpperCase();
  }
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return trimmed.slice(0, 2).toUpperCase() || "?";
}

function PersonAvatar({
  person,
  size = "medium",
}: {
  person: Pick<Person, "initials" | "avatarColor" | "photoUrl" | "name">;
  size?: "small" | "medium";
}) {
  if (person.photoUrl) {
    return (
      <Avatar
        size={size}
        type="img"
        src={person.photoUrl}
        aria-label={person.name}
        withoutTooltip
      />
    );
  }

  return (
    <Avatar
      size={size}
      type="text"
      text={person.initials}
      backgroundColor={person.avatarColor}
      aria-label={person.name}
      withoutTooltip
    />
  );
}

/**
 * Max people in the no-scroll list.
 * Base by screen height, then −1 per access footer extra
 * (external link footer row / directory), then −1 when tabs are on.
 */
function maxPeopleForNoScroll(
  screenHeight: ScreenHeight,
  accessExtras: number,
  tabsOn: boolean
): number {
  const base = screenHeight <= 720 ? 5 : screenHeight <= 800 ? 6 : 7;
  const extras = Math.min(3, Math.max(0, accessExtras));
  const tabsPenalty = tabsOn ? 1 : 0;
  return Math.max(0, base - extras - tabsPenalty);
}

function countAccessExtras(access: {
  showPublicLinkRow: boolean;
  showAddToDirectory: boolean;
}): number {
  return [access.showPublicLinkRow, access.showAddToDirectory].filter(Boolean).length;
}

type ShareContentKey = "transcript" | "summary" | "actionItems" | "videoAudio";

type ExpiryPreset = "1" | "7" | "30" | "90" | "365" | "never" | "custom";

type CreatedExternalLink = {
  id: string;
  url: string;
  createdLabel: string;
  expiresLabel: string;
  hasPassword: boolean;
  shareSummary: string;
};

type ExpiryMenuOption = {
  value: ExpiryPreset;
  label: string;
};

const SHARE_CONTENT_OPTIONS: { key: ShareContentKey; label: string }[] = [
  { key: "transcript", label: "Transcript" },
  { key: "summary", label: "Summary" },
  { key: "actionItems", label: "Action items" },
  { key: "videoAudio", label: "Video / audio" },
];

const EXPIRY_OPTIONS: ExpiryMenuOption[] = [
  { value: "1", label: "1 day" },
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
  { value: "365", label: "1 year" },
  { value: "never", label: "Never expires" },
  { value: "custom", label: "Custom date" },
];

const DEFAULT_SHARE_CONTENT: Record<ShareContentKey, boolean> = {
  transcript: true,
  summary: true,
  actionItems: true,
  videoAudio: false,
};

function expiryLabelFor(preset: ExpiryPreset, customDate: string): string {
  if (preset === "custom") {
    return customDate.trim() ? `Expires ${customDate}` : "Custom expiry";
  }
  if (preset === "never") return "Never expires";
  if (preset === "365") return "Expires in 1 year";
  if (preset === "1") return "Expires in 1 day";
  return `Expires in ${preset} days`;
}

function shareSummaryFor(content: Record<ShareContentKey, boolean>): string {
  const labels = SHARE_CONTENT_OPTIONS.filter(option => content[option.key]).map(
    option => option.label
  );
  return labels.length ? labels.join(" · ") : "Nothing selected";
}

function peopleForVariant(
  listVariant: InviteShareModalProps["listVariant"],
  screenHeight: ScreenHeight,
  workspaceRolesOnly: boolean,
  accessExtras: number,
  tabsOn: boolean
): Person[] {
  const source =
    listVariant === "with-scroll"
      ? PEOPLE_WITH_SCROLL
      : listVariant === "empty"
        ? PEOPLE_EMPTY
        : PEOPLE_MAX_NO_SCROLL.slice(0, maxPeopleForNoScroll(screenHeight, accessExtras, tabsOn));

  if (!workspaceRolesOnly) {
    return source;
  }

  return source.map(person => ({
    ...person,
    role: normalizePersonRole(person.role, true),
  }));
}

function resolveAccessToggles({
  accessFooter,
  showGeneralAccess,
  showPublicLink,
  showAddToDirectory,
}: Pick<
  InviteShareModalProps,
  "accessFooter" | "showGeneralAccess" | "showPublicLink" | "showAddToDirectory"
>) {
  const fromLegacy =
    accessFooter === "general-and-public-link"
      ? { showGeneralAccess: true, showPublicLink: true }
      : accessFooter === "general-only"
        ? { showGeneralAccess: true, showPublicLink: false }
        : {};

  return {
    showGeneralAccess: showGeneralAccess ?? fromLegacy.showGeneralAccess ?? true,
    showPublicLink: showPublicLink ?? fromLegacy.showPublicLink ?? false,
    showAddToDirectory: showAddToDirectory ?? false,
  };
}

function agentsForVariant(listVariant: InviteShareModalProps["listVariant"]): Agent[] {
  if (listVariant === "empty") {
    return [];
  }
  if (listVariant === "with-scroll") {
    return INITIAL_AGENTS;
  }
  return INITIAL_AGENTS.slice(0, 3);
}

type RoleMenuOption = {
  value: string;
  label: string;
  description?: string;
};

const EDIT_PERMISSIONS_VALUE = EDIT_PERMISSIONS_OPTION.value;

const ROLE_MENU_OPTIONS: RoleMenuOption[] = ROLE_OPTIONS.filter(
  option => option.value !== "owner"
).map(option => ({
  value: option.value,
  label: option.label,
  description: option.description,
}));

/** Variants mode — includes Owner in the people role menu. */
const VARIANT_ROLE_MENU_OPTIONS: RoleMenuOption[] = ROLE_OPTIONS.map(option => ({
  value: option.value,
  label: option.label,
  description: option.description,
}));

/** Workspace share surface exposes Owner + Contributor + Viewer. */
const WORKSPACE_ROLE_MENU_OPTIONS: RoleMenuOption[] = ROLE_OPTIONS.filter(
  option =>
    option.value === "owner" ||
    option.value === "contributor" ||
    option.value === "viewer"
).map(option => ({
  value: option.value,
  label: option.label,
  description: option.description,
}));

const ROLE_MENU_GROUPS = [
  { options: ROLE_MENU_OPTIONS },
  { options: [{ value: EDIT_PERMISSIONS_VALUE, label: EDIT_PERMISSIONS_OPTION.label }] },
];

const WORKSPACE_ROLE_MENU_GROUPS = [
  { options: WORKSPACE_ROLE_MENU_OPTIONS },
  { options: [{ value: EDIT_PERMISSIONS_VALUE, label: EDIT_PERMISSIONS_OPTION.label }] },
];

function personRoleMenuOptions(
  workspaceRolesOnly: boolean,
  selectionControl: "dropdown" | "menu"
): RoleMenuOption[] {
  if (selectionControl === "menu") return VARIANT_ROLE_MENU_OPTIONS;
  return workspaceRolesOnly ? WORKSPACE_ROLE_MENU_OPTIONS : ROLE_MENU_OPTIONS;
}

const GENERAL_ACCESS_MENU_OPTIONS: RoleMenuOption[] = GENERAL_ACCESS_OPTIONS.map(option => ({
  value: option.value,
  label: option.label,
  description: option.description,
}));

const GENERAL_ACCESS_MENU_GROUPS = [
  { options: GENERAL_ACCESS_MENU_OPTIONS },
  { options: [{ value: EDIT_PERMISSIONS_VALUE, label: EDIT_PERMISSIONS_OPTION.label }] },
];

function normalizePersonRole(role: PersonRole, workspaceRolesOnly: boolean): PersonRole {
  if (role === "default-editor") {
    return workspaceRolesOnly ? "contributor" : "editor";
  }
  if (
    workspaceRolesOnly &&
    role !== "owner" &&
    role !== "contributor" &&
    role !== "viewer"
  ) {
    return "contributor";
  }
  return role;
}

function roleOptionFor(
  role: PersonRole,
  workspaceRolesOnly: boolean,
  selectionControl: "dropdown" | "menu" = "dropdown"
): RoleMenuOption {
  const normalized =
    selectionControl === "menu" ? role : normalizePersonRole(role, workspaceRolesOnly);
  const options = personRoleMenuOptions(workspaceRolesOnly, selectionControl);
  if (normalized === "owner") {
    return (
      options.find(option => option.value === "owner") ?? {
        value: "owner",
        label: "Owner",
        description: "Manage the board and edit everything.",
      }
    );
  }
  return (
    options.find(option => option.value === normalized) ??
    options.find(option => option.value === (workspaceRolesOnly ? "contributor" : "editor"))!
  );
}

function generalAccessOptionFor(role: GeneralAccessRole): RoleMenuOption {
  return (
    GENERAL_ACCESS_MENU_OPTIONS.find(option => option.value === role) ??
    GENERAL_ACCESS_MENU_OPTIONS.find(option => option.value === "editor")!
  );
}

/** Filled crown — OwnershipFull from the Vibe icon library. */
function OwnershipFullIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.50454 4.60798C9.66002 4.53683 9.82901 4.5 10 4.5C10.171 4.5 10.34 4.53683 10.4955 4.60798C10.651 4.67913 10.7893 4.78294 10.9011 4.91234C10.9185 4.93248 10.9347 4.95358 10.9497 4.97554L13.5554 8.78235L16.1462 6.76057C16.1826 6.73213 16.2217 6.70731 16.263 6.68647C16.4589 6.58748 16.6783 6.54427 16.8971 6.56156C17.1159 6.57885 17.3258 6.65597 17.5038 6.78449C17.6817 6.91302 17.8209 7.08799 17.9061 7.29029C17.9904 7.49034 18.0187 7.70951 17.988 7.92432L17.1332 14.8819C17.0865 15.2356 16.785 15.5 16.4282 15.5H3.57184C3.21533 15.5 2.91391 15.236 2.86689 14.8826L2.0121 7.97663C1.9813 7.76167 2.00955 7.54233 2.09388 7.34213C2.17909 7.13983 2.31829 6.96485 2.49624 6.83633C2.67419 6.70781 2.88406 6.63069 3.10289 6.6134C3.32172 6.59611 3.54109 6.63932 3.73701 6.73831C3.77579 6.7579 3.81269 6.781 3.84725 6.80732L6.44312 8.78455L9.05026 4.97554C9.06529 4.95358 9.08154 4.93248 9.09894 4.91234C9.21071 4.78294 9.34905 4.67913 9.50454 4.60798ZM10 6.10617L12.5148 9.7802C12.6067 9.91726 12.7261 10.0337 12.8655 10.1222C13.0067 10.2118 13.1652 10.2707 13.3307 10.295C13.4961 10.3193 13.6648 10.3084 13.8258 10.2632C13.9825 10.2191 14.1284 10.1435 14.2546 10.0409L16.5058 8.2841L15.8047 14.0777H4.19465L3.49344 8.32579L5.74941 10.0441C5.87469 10.145 6.01918 10.2196 6.17417 10.2632C6.33517 10.3084 6.50389 10.3193 6.66935 10.295C6.83481 10.2707 6.99329 10.2118 7.13449 10.1222C7.27388 10.0337 7.39333 9.91724 7.48527 9.78017L10 6.10617Z"
        fill="currentColor"
      />
      <path d="M3 7.5L3.5 15H16L17 7.5L13.5 9.5L10.5 5L6 9.5L3 7.5Z" fill="currentColor" />
    </svg>
  );
}

function RoleOptionContent({ option }: { option: RoleMenuOption }) {
  if (option.value === EDIT_PERMISSIONS_VALUE) {
    return (
      <div className={styles.roleOptionAction}>
        <Edit className={styles.roleOptionActionIcon} />
        <span>{option.label}</span>
      </div>
    );
  }

  return (
    <div className={styles.roleOption}>
      <span className={styles.roleOptionLabel}>
        {option.value === "owner" ? <OwnershipFullIcon className={styles.ownerCrown} /> : null}
        {option.label}
      </span>
      {option.description && (
        <span className={styles.roleOptionDescription}>{option.description}</span>
      )}
    </div>
  );
}

function RoleValueContent({ option }: { option: RoleMenuOption }) {
  return (
    <span className={styles.roleValue}>
      {option.value === "owner" ? <OwnershipFullIcon className={styles.ownerCrown} /> : null}
      {option.label}
    </span>
  );
}

/** Right chevron for V2 General access → Share settings. */
function NavChevronRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <path
        d="M12.7604 10.5582C13.0799 10.2499 13.0799 9.75007 12.7604 9.44176L8.39672 5.23123C8.0772 4.92292 7.55916 4.92292 7.23964 5.23123C6.92012 5.53954 6.92012 6.03941 7.23964 6.34772L11.0247 10L7.23964 13.6523C6.92012 13.9606 6.92012 14.4605 7.23964 14.7688C7.55916 15.0771 8.0772 15.0771 8.39672 14.7688L12.7604 10.5582Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Variants-mode menu trigger: Vibe tertiary Medium + chevron. */
function SelectionMenuTriggerButton({
  children,
  leftIcon,
  className,
  size = "small",
  ...props
}: React.ComponentProps<typeof Button> & {
  leftIcon?: React.ComponentProps<typeof Button>["leftIcon"];
}) {
  return (
    <Button
      kind="tertiary"
      size={size}
      rightIcon={DropdownChevronDown}
      leftIcon={leftIcon}
      {...props}
      className={cx(styles.selectionMenuTrigger, className)}
    >
      {children}
    </Button>
  );
}

function RoleDropdown({
  role,
  onChange,
  onEditPermissions,
  ariaLabel,
  workspaceRolesOnly = false,
  selectionControl = "dropdown",
  readOnly = false,
}: {
  role: PersonRole;
  onChange: (role: PersonRole) => void;
  onEditPermissions: () => void;
  ariaLabel: string;
  workspaceRolesOnly?: boolean;
  selectionControl?: "dropdown" | "menu";
  readOnly?: boolean;
}) {
  const shareCopy = useShareCopy();
  const currentBase = roleOptionFor(role, workspaceRolesOnly, selectionControl);
  const current = {
    ...currentBase,
    label: personRoleLabel(shareCopy, String(currentBase.value)),
  };
  const options = personRoleMenuOptions(workspaceRolesOnly, selectionControl).map(option => ({
    ...option,
    label: personRoleLabel(shareCopy, String(option.value)),
  }));

  if (selectionControl === "menu") {
    if (readOnly) {
      return (
        <div className={styles.roleDropdownWrap}>
          <span className={styles.personRoleReadonly} aria-label={ariaLabel}>
            {current.label}
          </span>
        </div>
      );
    }
    return (
      <div className={styles.roleDropdownWrap}>
        <MenuButton
          className={styles.roleMenuButton}
          closeMenuOnItemClick
          dialogClassName="invite-share-role-menu"
          dialogPosition="bottom-end"
          zIndex={1000}
          aria-label={ariaLabel}
          triggerElement={props => (
            <SelectionMenuTriggerButton {...props}>{current.label}</SelectionMenuTriggerButton>
          )}
        >
          <Menu id="person-role-menu" size="medium">
            {options.map(option => (
              <MenuItem
                key={option.value}
                title={option.label}
                selected={option.value === current.value}
                onClick={() => onChange(option.value as PersonRole)}
              />
            ))}
            <MenuDivider />
            <MenuItem
              title={shareCopy.editPermissions}
              icon={Edit}
              onClick={onEditPermissions}
            />
          </Menu>
        </MenuButton>
      </div>
    );
  }

  return (
    <div className={styles.roleDropdownWrap}>
      <Dropdown
        className={styles.roleDropdown}
        size="medium"
        clearable={false}
        options={workspaceRolesOnly ? WORKSPACE_ROLE_MENU_GROUPS : ROLE_MENU_GROUPS}
        withGroupDivider
        maxMenuHeight={220}
        menuWrapperClassName={cx(styles.roleMenu, "invite-share-role-menu")}
        optionRenderer={(option: RoleMenuOption) => <RoleOptionContent option={option} />}
        valueRenderer={(option: RoleMenuOption) => <RoleValueContent option={option} />}
        value={current}
        onChange={(option: RoleMenuOption) => {
          if (!option?.value) return;
          if (option.value === EDIT_PERMISSIONS_VALUE) {
            onEditPermissions();
            return;
          }
          onChange(option.value as PersonRole);
        }}
        aria-label={ariaLabel}
      />
    </div>
  );
}

function GeneralAccessRoleDropdown({
  role,
  onChange,
  onEditPermissions,
  readOnly = false,
  selectionControl = "dropdown",
}: {
  role: GeneralAccessRole;
  onChange: (role: GeneralAccessRole) => void;
  onEditPermissions: () => void;
  readOnly?: boolean;
  selectionControl?: "dropdown" | "menu";
}) {
  const shareCopy = useShareCopy();
  const currentBase = generalAccessOptionFor(role);
  const current = {
    ...currentBase,
    label: personRoleLabel(shareCopy, String(currentBase.value)),
  };

  if (selectionControl === "menu") {
    if (readOnly) {
      return (
        <div className={styles.roleDropdownWrap}>
          <div className={styles.roleMenuReadonly} aria-label="General access role">
            {current.label}
          </div>
        </div>
      );
    }
    return (
      <div className={styles.roleDropdownWrap}>
        <MenuButton
          className={styles.roleMenuButton}
          closeMenuOnItemClick
          dialogClassName="invite-share-role-menu"
          dialogPosition="bottom-end"
          zIndex={1000}
          aria-label="General access role"
          triggerElement={props => (
            <SelectionMenuTriggerButton {...props}>{current.label}</SelectionMenuTriggerButton>
          )}
        >
          <Menu id="general-access-role-menu" size="medium">
            {GENERAL_ACCESS_MENU_OPTIONS.map(option => (
              <MenuItem
                key={option.value}
                title={personRoleLabel(shareCopy, String(option.value))}
                selected={option.value === current.value}
                onClick={() => onChange(option.value as GeneralAccessRole)}
              />
            ))}
            <MenuDivider />
            <MenuItem
              title={shareCopy.editPermissions}
              icon={Edit}
              onClick={onEditPermissions}
            />
          </Menu>
        </MenuButton>
      </div>
    );
  }

  return (
    <div className={styles.roleDropdownWrap}>
      <Dropdown
        className={styles.roleDropdown}
        size="medium"
        clearable={false}
        readOnly={readOnly}
        options={GENERAL_ACCESS_MENU_GROUPS}
        withGroupDivider
        maxMenuHeight={220}
        menuWrapperClassName={cx(styles.roleMenu, "invite-share-role-menu")}
        optionRenderer={(option: RoleMenuOption) => <RoleOptionContent option={option} />}
        valueRenderer={(option: RoleMenuOption) => option.label}
        value={current}
        onChange={(option: RoleMenuOption) => {
          if (!option?.value) return;
          if (option.value === EDIT_PERMISSIONS_VALUE) {
            onEditPermissions();
            return;
          }
          onChange(option.value as GeneralAccessRole);
        }}
        aria-label="General access role"
      />
    </div>
  );
}

function PrivacyOptionContent({ option }: { option: PrivacyMenuOption }) {
  const Icon = option.Icon;
  return (
    <div className={styles.privacyOption}>
      <Icon className={styles.privacyOptionIcon} />
      <div className={styles.privacyOptionText}>
        <span className={styles.privacyOptionLabel}>{option.label}</span>
        <span className={styles.privacyOptionDescription}>{option.description}</span>
      </div>
    </div>
  );
}

function PrivacyValueContent({ option }: { option: PrivacyMenuOption }) {
  const Icon = option.Icon;
  return (
    <div className={styles.privacyValue}>
      <Icon className={styles.privacyValueIcon} />
      <span>{option.label}</span>
    </div>
  );
}

function GeneralAccessPrivacyDropdown({
  value,
  onChange,
  readOnly = false,
  selectionControl = "dropdown",
}: {
  value: AssetPrivacyType;
  onChange: (value: AssetPrivacyType) => void;
  readOnly?: boolean;
  selectionControl?: "dropdown" | "menu";
}) {
  const shareCopy = useShareCopy();
  const current = privacyOptionFor(value, shareCopy);

  if (selectionControl === "menu") {
    if (readOnly) {
      return (
        <div className={styles.privacyDropdownWrap}>
          <div className={styles.privacyMenuReadonly} aria-label={shareCopy.generalAccess}>
            <PrivacyValueContent option={current} />
          </div>
        </div>
      );
    }
    const CurrentIcon = current.Icon;
    return (
      <div className={styles.privacyDropdownWrap}>
        <GeneralAccessPrivacyMenu
          value={value}
          onChange={onChange}
          trigger={props => (
            <SelectionMenuTriggerButton {...props} leftIcon={CurrentIcon as never}>
              {current.label}
            </SelectionMenuTriggerButton>
          )}
        />
      </div>
    );
  }

  return (
    <div className={styles.privacyDropdownWrap}>
      <Dropdown
        className={styles.privacyDropdown}
        size="medium"
        clearable={false}
        readOnly={readOnly}
        options={privacyMenuOptions(shareCopy)}
        maxMenuHeight={280}
        menuWrapperClassName={cx(styles.privacyMenu, "invite-share-role-menu")}
        optionRenderer={(option: PrivacyMenuOption) => <PrivacyOptionContent option={option} />}
        valueRenderer={(option: PrivacyMenuOption) => <PrivacyValueContent option={option} />}
        value={current}
        onChange={(option: PrivacyMenuOption) => {
          if (!option?.value) return;
          onChange(option.value);
        }}
        aria-label={shareCopy.generalAccess}
      />
    </div>
  );
}

function ParticipantsAttentionBanner({ onShare }: { onShare: () => void }) {
  const shareCopy = useShareCopy();
  return (
    <AttentionBox
      className={styles.attentionBanner}
      compact
      icon={false}
      text={shareCopy.attentionText}
      link={{
        text: shareCopy.attentionLink,
        href: "#",
        disableNavigation: true,
        onClick: onShare,
      }}
    />
  );
}

function EnvironmentUnderlay() {
  return (
    <div className={styles.environment} aria-hidden="true">
      <div className={styles.envTopBar}>
        <div className={styles.envBrand} />
        <div className={styles.envTopPills}>
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className={styles.envBody}>
        <div className={styles.envSidebar}>
          <div className={styles.envSideItem} />
          <div className={styles.envSideItem} />
          <div className={styles.envSideItem} />
          <div className={cx(styles.envSideItem, styles.envSideItemActive)} />
          <div className={styles.envSideItem} />
        </div>
        <div className={styles.envBoard}>
          <div className={styles.envBoardHeader}>
            <div className={styles.envBoardTitle} />
            <div className={styles.envBoardActions}>
              <span />
              <span />
            </div>
          </div>
          <div className={styles.envColumns}>
            {[0, 1, 2, 3].map(col => (
              <div key={col} className={styles.envColumn}>
                <div className={styles.envColumnHead} />
                <div className={styles.envCard} />
                <div className={styles.envCard} />
                <div className={styles.envCard} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InviteShareModal({
  useCase = "workspace",
  accessFooter,
  showGeneralAccess: showGeneralAccessProp,
  showPublicLink: showPublicLinkProp,
  showAddToDirectory: showAddToDirectoryProp,
  tabsMode = "no-tabs",
  listVariant = "max-no-scroll",
  generalAccessRoleMode = "none",
  assetPrivacyType = "private",
  onAssetPrivacyTypeChange,
  copyLinkPosition = "footer",
  externalLinkEntry = "footer-row",
  attentionBoxPlacement = "off",
  screenHeight = 720,
  showEnvironment = true,
  selectionControl = "dropdown",
  designVersion,
  copy: copyOverrides,
  className,
}: InviteShareModalProps) {
  const shareCopy = useMemo(() => mergeShareCopy(copyOverrides), [copyOverrides]);
  const isV2 = designVersion === "v2";
  const access = resolveAccessToggles({
    accessFooter,
    showGeneralAccess: showGeneralAccessProp,
    showPublicLink: showPublicLinkProp,
    showAddToDirectory: showAddToDirectoryProp,
  });
  const externalLinkInCopyMenu =
    access.showPublicLink && externalLinkEntry === "copy-menu";
  const externalLinkInFooterRow =
    access.showPublicLink && externalLinkEntry === "footer-row";
  const hasAccessFooter =
    access.showGeneralAccess || externalLinkInFooterRow || access.showAddToDirectory;
  const accessExtras = countAccessExtras({
    showPublicLinkRow: externalLinkInFooterRow,
    showAddToDirectory: access.showAddToDirectory,
  });
  const tabsOn = tabsMode === "with-tabs";

  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  /* Variants menu layout uses Editor (design); use-cases keep workspace Contributor set. */
  const workspaceRolesOnly = useCase === "workspace" && selectionControl !== "menu";
  const [people, setPeople] = useState<Person[]>(() =>
    peopleForVariant(listVariant, screenHeight, workspaceRolesOnly, accessExtras, tabsOn)
  );
  const [agents, setAgents] = useState<Agent[]>(() => agentsForVariant(listVariant));
  const [modalScreen, setModalScreen] = useState<
    "main" | "external-link" | "general-access-settings"
  >("main");
  const [draftPrivacyType, setDraftPrivacyType] = useState<AssetPrivacyType>(assetPrivacyType);
  const [draftAccessLevel, setDraftAccessLevel] = useState<"view" | "edit">("edit");
  const [viewersCanExport, setViewersCanExport] = useState(true);
  const [shareContent, setShareContent] =
    useState<Record<ShareContentKey, boolean>>(DEFAULT_SHARE_CONTENT);
  const [expiryPreset, setExpiryPreset] = useState<ExpiryPreset>("30");
  const [customExpiryDate, setCustomExpiryDate] = useState("");
  const [passwordEnabled, setPasswordEnabled] = useState(false);
  const [password, setPassword] = useState("");
  const [createdLinks, setCreatedLinks] = useState<CreatedExternalLink[]>([
    {
      id: "prev-1",
      url: "https://monday.com/p/share/ntk-8f2a",
      createdLabel: "Created 12 days ago",
      expiresLabel: "Expires in 18 days",
      hasPassword: true,
      shareSummary: "Transcript · Summary · Action items",
    },
  ]);
  const [generalAccessRole, setGeneralAccessRole] = useState<GeneralAccessRole>("editor");
  const [privacyType, setPrivacyType] = useState<AssetPrivacyType>(assetPrivacyType);
  const [toast, setToast] = useState<string | null>(null);
  const [externalLinkBodyOverflows, setExternalLinkBodyOverflows] = useState(false);
  const [peopleListOverflows, setPeopleListOverflows] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const externalLinkBodyRef = useRef<HTMLDivElement>(null);
  const peopleListRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const showTabs = tabsOn;
  const modalHeight = Math.min(Math.round(screenHeight * 0.8), 700);
  const isEmptyState = listVariant === "empty";
  const showingAgentsTab = showTabs && activeTab === 1;
  const isSearching =
    !showingAgentsTab && search.trim().length > 0 && isSearchFocused;
  const areaLabel = shareAreaLabel(useCase as ShareUseCase);
  const copyLinkInHeader = copyLinkPosition === "header";
  const privacyReadOnly = generalAccessRoleMode === "readonly";
  const listSectionTitle = showingAgentsTab
    ? isEmptyState
      ? shareCopy.suggestedAgents
      : shareCopy.agentsWithAccess
    : shareCopy.peopleWithAccess;

  useEffect(() => {
    setPeople(
      peopleForVariant(listVariant, screenHeight, workspaceRolesOnly, accessExtras, tabsOn)
    );
    setAgents(agentsForVariant(listVariant));
  }, [listVariant, screenHeight, workspaceRolesOnly, accessExtras, tabsOn]);

  useEffect(() => {
    setActiveTab(0);
    setSearch("");
    setIsSearchFocused(false);
  }, [tabsMode]);

  useEffect(() => {
    setPrivacyType(assetPrivacyType);
  }, [assetPrivacyType]);

  useEffect(() => {
    if (!access.showPublicLink) {
      setModalScreen("main");
    }
  }, [access.showPublicLink]);

  useEffect(() => {
    if (modalScreen !== "external-link") {
      setExternalLinkBodyOverflows(false);
      return;
    }

    const node = externalLinkBodyRef.current;
    if (!node) return;

    const updateOverflow = () => {
      const canScrollMore =
        node.scrollHeight > node.clientHeight + 1 &&
        node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      setExternalLinkBodyOverflows(canScrollMore);
    };

    updateOverflow();
    node.addEventListener("scroll", updateOverflow, { passive: true });
    const observer = new ResizeObserver(updateOverflow);
    observer.observe(node);

    return () => {
      node.removeEventListener("scroll", updateOverflow);
      observer.disconnect();
    };
  }, [
    modalScreen,
    shareContent,
    expiryPreset,
    customExpiryDate,
    passwordEnabled,
    password,
    createdLinks,
    modalHeight,
  ]);

  useEffect(() => {
    if (modalScreen !== "main" || isSearching) {
      setPeopleListOverflows(false);
      return;
    }

    let frame = 0;
    const updateOverflow = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const node = peopleListRef.current;
        if (!node) {
          setPeopleListOverflows(false);
          return;
        }
        const canScrollMore =
          node.scrollHeight > node.clientHeight + 1 &&
          node.scrollTop + node.clientHeight < node.scrollHeight - 1;
        setPeopleListOverflows(canScrollMore);
      });
    };

    updateOverflow();
    const node = peopleListRef.current;
    node?.addEventListener("scroll", updateOverflow, { passive: true });
    const observer = new ResizeObserver(updateOverflow);
    if (node) observer.observe(node);
    if (modalRef.current) observer.observe(modalRef.current);
    if (footerRef.current) observer.observe(footerRef.current);

    return () => {
      cancelAnimationFrame(frame);
      node?.removeEventListener("scroll", updateOverflow);
      observer.disconnect();
    };
  }, [
    modalScreen,
    isSearching,
    people,
    agents,
    activeTab,
    listVariant,
    attentionBoxPlacement,
    hasAccessFooter,
    modalHeight,
    showTabs,
    copyLinkInHeader,
  ]);

  const updatePrivacyType = (next: AssetPrivacyType) => {
    setPrivacyType(next);
    onAssetPrivacyTypeChange?.(next);
  };

  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    return SUGGESTABLE_PEOPLE.filter(
      person =>
        person.name.toLowerCase().includes(query) || person.title.toLowerCase().includes(query)
    );
  }, [search]);

  const trimmedSearch = search.trim();
  const showRequestInvite = isSearching && trimmedSearch.length > 0 && searchResults.length === 0;
  const requestInviteLabel = trimmedSearch;
  const searchableOptionCount = showRequestInvite ? 1 : searchResults.length;

  useEffect(() => {
    setHighlightedIndex(0);
  }, [search]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (searchWrapRef.current && !searchWrapRef.current.contains(target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const showToast = (message: string) => setToast(message);

  const invitePerson = (candidate: SearchablePerson) => {
    setPeople(current => {
      if (current.some(person => person.id === candidate.id)) {
        return current;
      }
      return [
        ...current,
        {
          ...candidate,
          role: workspaceRolesOnly ? "contributor" : "editor",
        },
      ];
    });
    setSearch("");
    setIsSearchFocused(false);
    showToast(`Invited ${candidate.name}`);
  };

  const requestInvitePerson = (query: string) => {
    const value = query.trim();
    if (!value) return;
    const id = `request-${value.toLowerCase()}`;
    setPeople(current => {
      if (current.some(person => person.id === id || person.name.toLowerCase() === value.toLowerCase())) {
        return current;
      }
      return [
        ...current,
        {
          id,
          name: value,
          title: EMAIL_LIKE.test(value) ? value : "Pending admin approval",
          initials: initialsFromQuery(value),
          avatarColor: "bright-blue",
          role: workspaceRolesOnly ? "contributor" : "viewer",
          isRequested: true,
        },
      ];
    });
    setSearch("");
    setIsSearchFocused(false);
    showToast("Request sent to an admin");
  };

  const updatePersonRole = (id: string, role: PersonRole) => {
    setPeople(current => current.map(person => (person.id === id ? { ...person, role } : person)));
  };

  const updateAgentRole = (id: string, role: PersonRole) => {
    setAgents(current => current.map(agent => (agent.id === id ? { ...agent, role } : agent)));
  };

  const onSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isSearching || searchableOptionCount === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex(index => (index + 1) % searchableOptionCount);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex(
        index => (index - 1 + searchableOptionCount) % searchableOptionCount
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (showRequestInvite) {
        requestInvitePerson(trimmedSearch);
        return;
      }
      const selected = searchResults[highlightedIndex];
      if (selected) invitePerson(selected);
    } else if (event.key === "Escape") {
      setIsSearchFocused(false);
    }
  };

  const openExternalLinkScreen = () => setModalScreen("external-link");

  const openGeneralAccessSettings = () => {
    setDraftPrivacyType(privacyType);
    setDraftAccessLevel(v2AccessLevelFromRole(generalAccessRole));
    setModalScreen("general-access-settings");
  };

  const saveGeneralAccessSettings = () => {
    updatePrivacyType(draftPrivacyType);
    setGeneralAccessRole(v2RoleFromAccessLevel(draftAccessLevel));
    setModalScreen("main");
    showToast("Share settings saved");
  };

  const canCreateExternalLink =
    Object.values(shareContent).some(Boolean) &&
    (!passwordEnabled || password.trim().length > 0) &&
    (expiryPreset !== "custom" || customExpiryDate.trim().length > 0);

  const createExternalLink = () => {
    if (!canCreateExternalLink) return;
    const id = `link-${Date.now()}`;
    const next: CreatedExternalLink = {
      id,
      url: `https://monday.com/p/share/ntk-${id.slice(-4)}`,
      createdLabel: "Created just now",
      expiresLabel: expiryLabelFor(expiryPreset, customExpiryDate),
      hasPassword: passwordEnabled,
      shareSummary: shareSummaryFor(shareContent),
    };
    setCreatedLinks(links => [next, ...links]);
    setPassword("");
    setPasswordEnabled(false);
    showToast("External link created");
  };

  const revokeExternalLink = (id: string) => {
    setCreatedLinks(links => links.filter(link => link.id !== id));
    showToast("External link revoked");
  };

  const copyLinkMenu = (
    <SplitButtonMenu id="copy-link-menu" className="invite-share-copy-menu">
      <MenuItem
        title={shareCopy.createExternalLink}
        icon={Globe}
        onClick={openExternalLinkScreen}
      />
    </SplitButtonMenu>
  );

  const copyLinkButton = externalLinkInCopyMenu ? (
    <SplitButton
      kind="tertiary"
      size="small"
      leftIcon={Link}
      onClick={() => showToast("Link copied")}
      className={styles.copyLinkButton}
      secondaryDialogContent={copyLinkMenu}
      secondaryDialogClassName="invite-share-copy-menu"
      shouldCloseOnClickInsideDialog
      aria-label={shareCopy.copyLink}
    >
      {shareCopy.copyLink}
    </SplitButton>
  ) : (
    <Button
      kind="tertiary"
      size="small"
      leftIcon={Link}
      onClick={() => showToast("Link copied")}
      className={styles.copyLinkButton}
    >
      {shareCopy.copyLink}
    </Button>
  );

  const footerCopyLinkControl = externalLinkInCopyMenu ? (
    <SplitButton
      kind="tertiary"
      size={selectionControl === "menu" ? "small" : "medium"}
      onClick={() => showToast("Link copied")}
      secondaryDialogContent={copyLinkMenu}
      secondaryDialogClassName="invite-share-copy-menu"
      shouldCloseOnClickInsideDialog
      aria-label={shareCopy.copyLink}
    >
      {shareCopy.copyLink}
    </SplitButton>
  ) : (
    <Button
      kind="tertiary"
      size={selectionControl === "menu" ? "small" : "medium"}
      onClick={() => showToast("Link copied")}
    >
      {shareCopy.copyLink}
    </Button>
  );

  const isExternalLinkScreen = modalScreen === "external-link";
  const isGeneralAccessSettingsScreen = modalScreen === "general-access-settings";
  const showAttentionTop =
    !isExternalLinkScreen &&
    !isGeneralAccessSettingsScreen &&
    attentionBoxPlacement === "top";
  const showAttentionFooter =
    !isExternalLinkScreen &&
    !isGeneralAccessSettingsScreen &&
    attentionBoxPlacement === "footer";
  const attentionBanner = (
    <ParticipantsAttentionBanner
      onShare={() => showToast("Shared with participants")}
    />
  );

  const modal = (
    <div
      className={styles.modal}
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={shareTitle(shareCopy, areaLabel)}
      style={{ height: modalHeight }}
    >
      {isGeneralAccessSettingsScreen ? (
        <>
          <div
            className={cx(styles.header, {
              [styles.headerMenu]: selectionControl === "menu",
            })}
          >
            <div className={styles.headerLeading}>
              <IconButton
                icon={MoveArrowLeft}
                size="small"
                kind="tertiary"
                aria-label="Back"
                onClick={() => setModalScreen("main")}
              />
              <h2 className={styles.title}>{shareCopy.shareSettingsTitle}</h2>
            </div>
            <div className={styles.headerActions}>
              <IconButton icon={CloseSmall} size="small" kind="tertiary" aria-label="Close" />
            </div>
          </div>

          <div className={styles.body}>
            <div className={styles.shareSettingsScreen}>
              <div className={styles.shareSettingsSection}>
                <p className={styles.shareSettingsTitle}>{shareCopy.whoCanAccess}</p>
                <Dropdown
                  className={styles.shareSettingsDropdown}
                  size="medium"
                  clearable={false}
                  options={privacyMenuOptions(shareCopy)}
                  maxMenuHeight={280}
                  menuWrapperClassName={cx(styles.privacyMenu, "invite-share-role-menu")}
                  optionRenderer={(option: PrivacyMenuOption) => (
                    <PrivacyOptionContent option={option} />
                  )}
                  valueRenderer={(option: PrivacyMenuOption) => (
                    <PrivacyValueContent option={option} />
                  )}
                  value={privacyOptionFor(draftPrivacyType, shareCopy)}
                  onChange={(option: PrivacyMenuOption) => {
                    if (!option?.value) return;
                    setDraftPrivacyType(option.value);
                  }}
                  aria-label={shareCopy.whoCanAccess}
                />
                <p className={styles.shareSettingsHint}>
                  {v2GeneralAccessHint(draftPrivacyType, shareCopy)}
                </p>
              </div>

              <div className={styles.shareSettingsSection}>
                <p className={styles.shareSettingsSubtitle}>{shareCopy.whatCanTheyDo}</p>
                <Dropdown
                  className={styles.shareSettingsDropdown}
                  size="medium"
                  clearable={false}
                  options={v2AccessLevelOptions(shareCopy)}
                  maxMenuHeight={220}
                  menuWrapperClassName={cx(styles.roleMenu, "invite-share-role-menu")}
                  valueRenderer={(option: AccessLevelOption) => option.label}
                  value={accessLevelOptionFor(draftAccessLevel, shareCopy)}
                  onChange={(option: AccessLevelOption) => {
                    if (!option?.value) return;
                    setDraftAccessLevel(option.value);
                  }}
                  aria-label={shareCopy.whatCanTheyDo}
                />
                <p className={styles.shareSettingsHint}>
                  {draftAccessLevel === "view"
                    ? shareCopy.accessLevelViewHint
                    : shareCopy.accessLevelEditHint}
                </p>
              </div>

              <div className={styles.shareSettingsDivider} />

              <div className={styles.shareSettingsSection}>
                <p className={styles.shareSettingsTitle}>Advanced</p>
                <Checkbox
                  className={styles.shareSettingsCheckbox}
                  label={shareCopy.discoverableViaSearch}
                  checked
                  disabled
                />
                <div className={styles.shareSettingsCheckboxBlock}>
                  <Checkbox
                    className={styles.shareSettingsCheckbox}
                    label={shareCopy.viewersCanExport}
                    checked={viewersCanExport}
                    onChange={event => setViewersCanExport(event.target.checked)}
                  />
                  <p className={styles.shareSettingsHint}>
                    This setting applies to anyone in the file with can view access
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.footer}>
            <div className={styles.shareSettingsFooter}>
              <Button kind="secondary" size="medium" onClick={() => setModalScreen("main")}>
                {shareCopy.cancel}
              </Button>
              <Button kind="primary" size="medium" onClick={saveGeneralAccessSettings}>
                {shareCopy.save}
              </Button>
            </div>
          </div>
        </>
      ) : isExternalLinkScreen ? (
        <>
          <div className={styles.header}>
            <div className={styles.headerLeading}>
              <IconButton
                icon={MoveArrowLeft}
                size="small"
                kind="tertiary"
                aria-label="Back"
                onClick={() => setModalScreen("main")}
              />
              <h2 className={styles.title}>{shareTitle(shareCopy, areaLabel)}</h2>
            </div>
            <div className={styles.headerActions}>
              <IconButton icon={CloseSmall} size="small" kind="tertiary" aria-label="Close" />
            </div>
          </div>

          <div className={styles.body}>
            <div className={styles.externalLinkScreen} ref={externalLinkBodyRef}>
              <div className={styles.externalLinkIntro}>
                <p className={styles.sectionTitle}>{shareCopy.createExternalLink}</p>
                <div className={styles.externalLinkAccessRow}>
                  <p className={styles.externalLinkHint}>
                    {fillTemplate(shareCopy.externalLinkHint, { area: areaLabel })}
                  </p>
                  <GeneralAccessRoleDropdown
                    role="viewer"
                    onChange={() => undefined}
                    onEditPermissions={() => undefined}
                    readOnly
                    selectionControl={selectionControl}
                  />
                </div>
              </div>

              <div className={styles.externalLinkSection}>
                <p className={styles.externalLinkSectionTitle}>{shareCopy.whatsShared}</p>
                <div className={styles.externalLinkCheckboxList}>
                  {SHARE_CONTENT_OPTIONS.map(option => (
                    <Checkbox
                      key={option.key}
                      id={`share-content-${option.key}`}
                      label={option.label}
                      checked={shareContent[option.key]}
                      onChange={() =>
                        setShareContent(current => ({
                          ...current,
                          [option.key]: !current[option.key],
                        }))
                      }
                    />
                  ))}
                </div>
              </div>

              <div className={styles.externalLinkSection}>
                <p className={styles.externalLinkSectionTitle}>{shareCopy.expiration}</p>
                <div className={styles.expiryDropdownWrap}>
                  {selectionControl === "menu" ? (
                    <MenuButton
                      className={styles.expiryMenuButton}
                      closeMenuOnItemClick
                      dialogClassName="invite-share-role-menu"
                      dialogPosition="bottom-start"
                      zIndex={1000}
                      aria-label="Link expiration"
                      triggerElement={props => (
                        <SelectionMenuTriggerButton {...props}>
                          {EXPIRY_OPTIONS.find(option => option.value === expiryPreset)?.label ??
                            "Expiration"}
                        </SelectionMenuTriggerButton>
                      )}
                    >
                      <Menu id="link-expiration-menu" size="medium">
                        {EXPIRY_OPTIONS.map(option => (
                          <MenuItem
                            key={option.value}
                            title={option.label}
                            selected={option.value === expiryPreset}
                            onClick={() => setExpiryPreset(option.value)}
                          />
                        ))}
                      </Menu>
                    </MenuButton>
                  ) : (
                    <Dropdown
                      className={styles.expiryDropdown}
                      size="medium"
                      clearable={false}
                      searchable={false}
                      options={EXPIRY_OPTIONS}
                      maxMenuHeight={260}
                      menuWrapperClassName={cx(styles.expiryMenu, "invite-share-role-menu")}
                      valueRenderer={(option: ExpiryMenuOption) => option.label}
                      optionRenderer={(option: ExpiryMenuOption) => option.label}
                      value={EXPIRY_OPTIONS.find(option => option.value === expiryPreset)}
                      onChange={(option: ExpiryMenuOption | null) => {
                        if (!option?.value) return;
                        setExpiryPreset(option.value);
                      }}
                      aria-label="Link expiration"
                    />
                  )}
                </div>
                {expiryPreset === "custom" ? (
                  <TextField
                    className={styles.externalLinkField}
                    title="Custom expiry date"
                    placeholder="YYYY-MM-DD"
                    value={customExpiryDate}
                    onChange={setCustomExpiryDate}
                    size="medium"
                  />
                ) : null}
              </div>

              <div className={styles.externalLinkSection}>
                <div className={styles.externalLinkToggleRow}>
                  <div className={styles.publicLinkText}>
                    <span className={styles.publicLinkTitle}>Password</span>
                    <span className={styles.publicLinkDescription}>
                      Require a password to open the link
                    </span>
                  </div>
                  <Toggle
                    isSelected={passwordEnabled}
                    onChange={value => {
                      setPasswordEnabled(value);
                      if (!value) setPassword("");
                    }}
                    areLabelsHidden
                    aria-label="Require password"
                  />
                </div>
                {passwordEnabled ? (
                  <TextField
                    className={styles.externalLinkField}
                    title="Password"
                    placeholder={shareCopy.passwordPlaceholder}
                    type="password"
                    value={password}
                    onChange={setPassword}
                    size="medium"
                    icon={Key}
                  />
                ) : null}
              </div>

              {createdLinks.length > 0 ? (
                <div className={styles.externalLinkSection}>
                  <p className={styles.externalLinkSectionTitle}>Previous links</p>
                  <div className={styles.previousLinksList}>
                    {createdLinks.map(link => (
                      <div key={link.id} className={styles.previousLinkRow}>
                        <div className={styles.previousLinkText}>
                          <div className={styles.previousLinkUrl} title={link.url}>
                            {link.url}
                          </div>
                          <div className={styles.previousLinkMeta}>
                            {link.createdLabel} · {link.expiresLabel}
                            {link.hasPassword ? " · Password" : ""}
                          </div>
                          <div className={styles.previousLinkMeta}>{link.shareSummary}</div>
                        </div>
                        <div className={styles.previousLinkActions}>
                          <IconButton
                            icon={Link}
                            size="small"
                            kind="tertiary"
                            aria-label="Copy external link"
                            onClick={() => showToast("External link copied")}
                          />
                          <IconButton
                            icon={Delete}
                            size="small"
                            kind="tertiary"
                            aria-label="Revoke external link"
                            onClick={() => revokeExternalLink(link.id)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div
            className={cx(styles.footer, {
              [styles.footerWithScroll]: externalLinkBodyOverflows,
            })}
          >
            <div className={styles.footerActionsEnd}>
              <Button
                kind="tertiary"
                size="medium"
                onClick={() => setModalScreen("main")}
              >
                {shareCopy.cancel}
              </Button>
              <Button
                kind="primary"
                size="medium"
                disabled={!canCreateExternalLink}
                onClick={createExternalLink}
              >
                {shareCopy.createLink}
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            className={cx(styles.header, {
              [styles.headerMenu]: selectionControl === "menu",
              [styles.headerMenuWithTabs]: selectionControl === "menu" && showTabs,
            })}
          >
            <h2 className={styles.title}>{shareTitle(shareCopy, areaLabel)}</h2>
            <div className={styles.headerActions}>
              {copyLinkInHeader ? copyLinkButton : null}
              <IconButton icon={CloseSmall} size="small" kind="tertiary" aria-label="Close" />
            </div>
          </div>

          <div className={styles.body}>
            {showAttentionTop ? attentionBanner : null}

            {showTabs && (
              <TabsContext activeTabId={activeTab}>
                <TabList className={styles.tabs} activeTabId={activeTab} onTabChange={setActiveTab}>
                  <Tab>{shareCopy.tabPeople}</Tab>
                  <Tab>{shareCopy.tabAgents}</Tab>
                </TabList>
              </TabsContext>
            )}

            <div className={styles.searchWrap} ref={searchWrapRef}>
              {showingAgentsTab ? (
                <Search
                  className={styles.searchField}
                  value=""
                  debounceRate={0}
                  onChange={() => undefined}
                  placeholder={shareCopy.agentsSearchPlaceholder}
                  size="medium"
                  disabled
                  inputAriaLabel={shareCopy.agentsSearchPlaceholder}
                />
              ) : (
                <Search
                  className={styles.searchField}
                  value={search}
                  debounceRate={0}
                  onChange={value => {
                    setSearch(value);
                    setIsSearchFocused(true);
                  }}
                  onFocus={() => setIsSearchFocused(true)}
                  onKeyDown={onSearchKeyDown}
                  placeholder={shareCopy.searchPlaceholder}
                  size="medium"
                  inputAriaLabel={shareCopy.searchPlaceholder}
                />
              )}

              {isSearching && (
                <div
                  className={cx(styles.searchDropdown, {
                    [styles.searchDropdownMenu]: selectionControl === "menu",
                  })}
                  role="listbox"
                  aria-label="People"
                >
                  <div className={styles.searchSectionTitle}>People</div>
                  <div className={styles.searchResults}>
                    {showRequestInvite ? (
                      <button
                        type="button"
                        role="option"
                        aria-selected={highlightedIndex === 0}
                        className={cx(styles.searchResult, styles.requestInviteResult, {
                          [styles.highlighted]: highlightedIndex === 0,
                        })}
                        onMouseEnter={() => setHighlightedIndex(0)}
                        onClick={() => requestInvitePerson(trimmedSearch)}
                      >
                        <Avatar
                          size="small"
                          type="icon"
                          icon={Guest}
                          customBackgroundColor="#F6F7FB"
                          aria-label="Request invite"
                          withoutTooltip
                        />
                        <div className={styles.searchResultText}>
                          <span className={styles.searchResultName}>
                            {fillTemplate(shareCopy.requestToInvite, {
                              name: requestInviteLabel,
                            })}
                          </span>
                        </div>
                      </button>
                    ) : (
                      searchResults.map((person, index) => (
                        <button
                          key={person.id}
                          type="button"
                          role="option"
                          aria-selected={index === highlightedIndex}
                          className={cx(styles.searchResult, {
                            [styles.highlighted]: index === highlightedIndex,
                          })}
                          onMouseEnter={() => setHighlightedIndex(index)}
                          onClick={() => invitePerson(person)}
                        >
                          <PersonAvatar person={person} size="small" />
                          <div className={styles.searchResultText}>
                            <span className={styles.searchResultName}>{person.name}</span>
                            <span className={styles.searchResultTitle}>({person.title})</span>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {!isSearching && (
              <div className={styles.listSection}>
                <p className={styles.sectionTitle}>{listSectionTitle}</p>
                <div ref={peopleListRef} className={styles.peopleList}>
                  {(!showTabs || activeTab === 0) &&
                    people.map(person => (
                      <div
                        className={cx(styles.personRow, {
                          [styles.personRowMenu]: selectionControl === "menu",
                        })}
                        key={person.id}
                      >
                        <PersonAvatar person={person} />
                        <div className={styles.personInfo}>
                          <div className={styles.personNameRow}>
                            <div className={styles.personName}>{person.name}</div>
                            {selectionControl === "menu" && person.isExternal ? (
                              <Label
                                className={styles.externalLabel}
                                text={shareCopy.externalBadge}
                                kind="fill"
                                color="primary"
                                size="small"
                              />
                            ) : null}
                          </div>
                          <div className={styles.personTitle}>{person.title}</div>
                        </div>
                        {person.isRequested ? (
                          <span className={styles.requestedTag}>{shareCopy.requested}</span>
                        ) : (
                          <RoleDropdown
                            role={person.role}
                            onChange={role => updatePersonRole(person.id, role)}
                            onEditPermissions={() => showToast("Edit permissions")}
                            ariaLabel={`Role for ${person.name}`}
                            workspaceRolesOnly={workspaceRolesOnly}
                            selectionControl={selectionControl}
                          />
                        )}
                      </div>
                    ))}

                  {showingAgentsTab &&
                    !isEmptyState &&
                    agents.map(agent => (
                      <div
                        className={cx(styles.agentRow, {
                          [styles.personRowMenu]: selectionControl === "menu",
                        })}
                        key={agent.id}
                      >
                        <AgentAvatar
                          size="medium"
                          src={agent.avatarUrl}
                          aria-label={agent.name}
                          withoutTooltip
                        />
                        <div className={styles.personInfo}>
                          <div className={styles.personName}>{agent.name}</div>
                          <div className={styles.agentMeta}>
                            <span className={styles.agentOwner}>{agent.ownerName}</span>
                          </div>
                        </div>
                        <RoleDropdown
                          role={agent.role}
                          onChange={role => updateAgentRole(agent.id, role)}
                          onEditPermissions={() => showToast("Edit permissions")}
                          ariaLabel={`Role for ${agent.name}`}
                          workspaceRolesOnly={workspaceRolesOnly}
                          selectionControl={selectionControl}
                        />
                      </div>
                    ))}

                  {showingAgentsTab &&
                    isEmptyState &&
                    SUGGESTED_AGENTS.map(agent => (
                      <button
                        key={agent.id}
                        type="button"
                        className={cx(styles.agentRow, styles.suggestedAgentRow)}
                        onClick={() => showToast(`Suggested ${agent.name}`)}
                      >
                        <AgentAvatar
                          size="medium"
                          src={agent.avatarUrl}
                          aria-label={agent.name}
                          withoutTooltip
                        />
                        <div className={styles.personInfo}>
                          <div className={styles.personName}>{agent.name}</div>
                          <div className={styles.agentOwner}>{agent.description}</div>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>

          <div
            ref={footerRef}
            className={cx(styles.footer, {
              [styles.footerWithScroll]: peopleListOverflows,
            })}
          >
            {hasAccessFooter && (
              <div className={styles.footerAccess}>
                {access.showGeneralAccess && (
                  <>
                    <p className={styles.sectionTitle}>{shareCopy.generalAccess}</p>
                    {isV2 ? (
                      <div
                        className={cx(
                          styles.generalAccessNavRow,
                          styles.generalAccessRow,
                          styles.generalAccessRowMenu,
                          styles.generalAccessRowEntity
                        )}
                      >
                        <button
                          type="button"
                          className={styles.generalAccessNavMain}
                          onClick={openGeneralAccessSettings}
                          aria-label="Open share settings"
                        >
                          <div className={styles.generalAccessEntity}>
                            <PrivacyAccessAvatar privacy={privacyType} />
                            <div className={styles.generalAccessEntityText}>
                              <span className={styles.generalAccessEntityLabel}>
                                {privacyTriggerLabel(privacyType, shareCopy)}
                              </span>
                              <span className={styles.generalAccessEntityDescription}>
                                {generalAccessEntityDescription(
                                  privacyType,
                                  generalAccessRole,
                                  shareCopy
                                )}
                              </span>
                            </div>
                          </div>
                        </button>
                        {generalAccessRoleMode === "editable" ? (
                          <div className={styles.roleDropdownWrap}>
                            <SelectionMenuTriggerButton
                              className={styles.roleMenuButton}
                              rightIcon={NavChevronRight as never}
                              onClick={openGeneralAccessSettings}
                              aria-label="Open share settings"
                            >
                              {personRoleLabel(
                                shareCopy,
                                generalAccessOptionFor(generalAccessRole).value
                              )}
                            </SelectionMenuTriggerButton>
                          </div>
                        ) : generalAccessRoleMode === "readonly" ? (
                          <div className={styles.roleDropdownWrap}>
                            <div
                              className={styles.generalAccessNavRoleReadonly}
                              aria-label="General access role"
                            >
                              {personRoleLabel(
                                shareCopy,
                                generalAccessOptionFor(generalAccessRole).value
                              )}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    ) : selectionControl === "menu" ? (
                      <div
                        className={cx(
                          styles.generalAccessRow,
                          styles.generalAccessRowMenu,
                          styles.generalAccessRowEntity
                        )}
                      >
                        <div className={styles.generalAccessEntity}>
                          <PrivacyAccessAvatar privacy={privacyType} />
                          <div className={styles.generalAccessEntityText}>
                            {privacyReadOnly ? (
                              <span className={styles.generalAccessEntityLabel}>
                                {privacyTriggerLabel(privacyType, shareCopy)}
                              </span>
                            ) : (
                              <GeneralAccessPrivacyMenu
                                value={privacyType}
                                onChange={updatePrivacyType}
                                trigger={props => (
                                  <SelectionMenuTriggerButton {...props} size="xs">
                                    {privacyTriggerLabel(privacyType, shareCopy)}
                                  </SelectionMenuTriggerButton>
                                )}
                              />
                            )}
                            <span className={styles.generalAccessEntityDescription}>
                              {generalAccessEntityDescription(
                                privacyType,
                                generalAccessRole,
                                shareCopy
                              )}
                            </span>
                          </div>
                        </div>
                        {(generalAccessRoleMode === "readonly" ||
                          generalAccessRoleMode === "editable") && (
                          <GeneralAccessRoleDropdown
                            role={generalAccessRole}
                            onChange={setGeneralAccessRole}
                            onEditPermissions={() => showToast("Edit permissions")}
                            readOnly={generalAccessRoleMode === "readonly"}
                            selectionControl="menu"
                          />
                        )}
                      </div>
                    ) : (
                      <div className={styles.generalAccessRow}>
                        <GeneralAccessPrivacyDropdown
                          value={privacyType}
                          onChange={updatePrivacyType}
                          readOnly={privacyReadOnly}
                          selectionControl="dropdown"
                        />
                        {(generalAccessRoleMode === "readonly" ||
                          generalAccessRoleMode === "editable") && (
                          <GeneralAccessRoleDropdown
                            role={generalAccessRole}
                            onChange={setGeneralAccessRole}
                            onEditPermissions={() => showToast("Edit permissions")}
                            readOnly={generalAccessRoleMode === "readonly"}
                            selectionControl="dropdown"
                          />
                        )}
                      </div>
                    )}
                  </>
                )}

                {externalLinkInFooterRow &&
                  (() => {
                    const isDesignExternalLink =
                      designVersion === "v1" ||
                      designVersion === "v2" ||
                      selectionControl === "menu";
                    const externalLinkSummary =
                      createdLinks.length > 0
                        ? `${createdLinks.length} link${
                            createdLinks.length === 1 ? "" : "s"
                          } · view only`
                        : shareCopy.externalLinkEmpty;

                    if (isDesignExternalLink) {
                      return (
                        <button
                          type="button"
                          className={cx(
                            styles.generalAccessNavRow,
                            styles.generalAccessRow,
                            styles.generalAccessRowMenu,
                            styles.generalAccessRowEntity,
                            styles.externalLinkRowMenu
                          )}
                          onClick={openExternalLinkScreen}
                          aria-label={shareCopy.externalLink}
                        >
                          <div className={styles.generalAccessEntity}>
                            <div className={styles.privacyAccessAvatar} aria-hidden>
                              <Link className={styles.privacyAccessAvatarIcon} />
                            </div>
                            <div className={styles.generalAccessEntityText}>
                              <span className={styles.generalAccessEntityLabel}>
                                {shareCopy.externalLink}
                              </span>
                              <span className={styles.generalAccessEntityDescription}>
                                {externalLinkSummary}
                              </span>
                            </div>
                          </div>
                          <span className={styles.externalLinkNavChevron} aria-hidden>
                            <DropdownChevronRight />
                          </span>
                        </button>
                      );
                    }

                    return (
                      <button
                        type="button"
                        className={styles.externalLinkRow}
                        onClick={openExternalLinkScreen}
                      >
                        <div className={styles.publicLinkText}>
                          <span className={styles.publicLinkTitle}>{shareCopy.externalLink}</span>
                          <span className={styles.publicLinkDescription}>
                            {externalLinkSummary}
                          </span>
                        </div>
                        <NavChevronRight className={styles.directoryChevron} />
                      </button>
                    );
                  })()}

                {access.showAddToDirectory && (
                  <button
                    type="button"
                    className={styles.directoryCard}
                    onClick={() => showToast("Add to agent directory")}
                  >
                    <div className={styles.directoryAvatars} aria-hidden="true">
                      <img
                        className={styles.directoryAvatarsImage}
                        src={directoryAvatars}
                        alt=""
                        width={63}
                        height={44}
                      />
                    </div>
                    <div className={styles.directoryText}>
                      <span className={styles.directoryTitle}>{shareCopy.addToDirectory}</span>
                      <span className={styles.directoryDescription}>
                        {shareCopy.addToDirectoryDescription}
                      </span>
                    </div>
                    <NavChevronRight className={styles.directoryChevron} />
                  </button>
                )}
              </div>
            )}

            {!copyLinkInHeader ? (
              <div className={styles.footerActions}>
                {footerCopyLinkControl}
                <Button kind="primary" size="medium">
                  {shareCopy.done}
                </Button>
              </div>
            ) : null}

            {showAttentionFooter ? attentionBanner : null}
          </div>
        </>
      )}

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  );

  const withCopy = (node: React.ReactNode) => (
    <ShareCopyContext.Provider value={shareCopy}>{node}</ShareCopyContext.Provider>
  );

  if (!showEnvironment) {
    return withCopy(<div className={cx(styles.backdropBare, className)}>{modal}</div>);
  }

  return withCopy(
    <div
      className={cx(styles.viewport, className)}
      style={{ height: screenHeight }}
      data-screen-height={screenHeight}
    >
      <EnvironmentUnderlay />
      <div className={styles.backdrop}>{modal}</div>
    </div>
  );
}
