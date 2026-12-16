import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AttentionBox,
  Avatar,
  Button,
  Checkbox,
  Dropdown,
  IconButton,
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
  Edit,
  Globe,
  Guest,
  Key,
  Link,
  Locked,
  MoveArrowLeft,
  MoveArrowRight,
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

/** Main / account-wide — building. */
const MainAssetIcon: AccessIcon = props => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M2.99634 4C2.99634 3.0335 3.77984 2.25 4.74634 2.25H15.2539C16.2204 2.25 17.0039 3.0335 17.0039 4V16C17.0039 16.0848 16.9979 16.1683 16.9862 16.25H18.246C18.6602 16.25 18.996 16.5857 18.996 17C18.996 17.4142 18.6602 17.75 18.246 17.75H15.2539H4.74634H1.75391C1.33969 17.75 1.00391 17.4142 1.00391 17C1.00391 16.5857 1.33969 16.25 1.75391 16.25H3.01406C3.00238 16.1683 2.99634 16.0848 2.99634 16V4ZM4.74634 16.25H7.01435C7.00264 16.1682 6.99658 16.0846 6.99658 15.9997V12.7539C6.99658 11.7874 7.78009 11.0039 8.74658 11.0039H11.254C12.2204 11.0039 13.004 11.7874 13.004 12.7539V15.9997C13.004 16.0846 12.9979 16.1682 12.9862 16.25H15.2539C15.392 16.25 15.5039 16.138 15.5039 16V4C15.5039 3.86192 15.392 3.75 15.2539 3.75H4.74634C4.60827 3.75 4.49634 3.86192 4.49634 4V16C4.49634 16.138 4.60827 16.25 4.74634 16.25ZM8.74658 12.5039C8.60851 12.5039 8.49658 12.6158 8.49658 12.7539V15.9997C8.49658 16.1377 8.60851 16.2497 8.74658 16.2497H11.254C11.392 16.2497 11.504 16.1377 11.504 15.9997V12.7539C11.504 12.6158 11.392 12.5039 11.254 12.5039H8.74658ZM9.00006 6C9.00006 6.55228 8.55235 7 8.00006 7C7.44778 7 7.00006 6.55228 7.00006 6C7.00006 5.44771 7.44778 5 8.00006 5C8.55235 5 9.00006 5.44771 9.00006 6ZM8.00006 10C8.55235 10 9.00006 9.55228 9.00006 9C9.00006 8.44771 8.55235 8 8.00006 8C7.44778 8 7.00006 8.44771 7.00006 9C7.00006 9.55228 7.44778 10 8.00006 10ZM13.0001 6C13.0001 6.55228 12.5523 7 12.0001 7C11.4478 7 11.0001 6.55228 11.0001 6C11.0001 5.44771 11.4478 5 12.0001 5C12.5523 5 13.0001 5.44771 13.0001 6ZM12.0001 10C12.5523 10 13.0001 9.55228 13.0001 9C13.0001 8.44771 12.5523 8 12.0001 8C11.4478 8 11.0001 8.44771 11.0001 9C11.0001 9.55228 11.4478 10 12.0001 10Z"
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

const PRIVACY_MENU_OPTIONS: PrivacyMenuOption[] = [
  {
    value: "private",
    label: "Specific people",
    description: "Only people with access can find and view",
    Icon: Locked,
  },
  {
    value: "main",
    label: "Anyone in the account",
    description: "Anyone in the account with the link can view",
    Icon: MainAssetIcon,
  },
  {
    value: "shareable",
    label: "Anyone with the link",
    description: "Anyone on the internet with the link can view",
    Icon: Globe,
  },
];

function privacyOptionFor(type: AssetPrivacyType): PrivacyMenuOption {
  return (
    PRIVACY_MENU_OPTIONS.find(option => option.value === type) ?? PRIVACY_MENU_OPTIONS[0]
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

function roleOptionFor(role: PersonRole, workspaceRolesOnly: boolean): RoleMenuOption {
  const normalized = normalizePersonRole(role, workspaceRolesOnly);
  const options = workspaceRolesOnly ? WORKSPACE_ROLE_MENU_OPTIONS : ROLE_MENU_OPTIONS;
  if (normalized === "owner") {
    return (
      WORKSPACE_ROLE_MENU_OPTIONS.find(option => option.value === "owner") ?? {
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

function RoleDropdown({
  role,
  onChange,
  onEditPermissions,
  ariaLabel,
  workspaceRolesOnly = false,
}: {
  role: PersonRole;
  onChange: (role: PersonRole) => void;
  onEditPermissions: () => void;
  ariaLabel: string;
  workspaceRolesOnly?: boolean;
}) {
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
        value={roleOptionFor(role, workspaceRolesOnly)}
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
}: {
  role: GeneralAccessRole;
  onChange: (role: GeneralAccessRole) => void;
  onEditPermissions: () => void;
  readOnly?: boolean;
}) {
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
        value={generalAccessOptionFor(role)}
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
}: {
  value: AssetPrivacyType;
  onChange: (value: AssetPrivacyType) => void;
  readOnly?: boolean;
}) {
  return (
    <div className={styles.privacyDropdownWrap}>
      <Dropdown
        className={styles.privacyDropdown}
        size="medium"
        clearable={false}
        readOnly={readOnly}
        options={PRIVACY_MENU_OPTIONS}
        maxMenuHeight={280}
        menuWrapperClassName={cx(styles.privacyMenu, "invite-share-role-menu")}
        optionRenderer={(option: PrivacyMenuOption) => <PrivacyOptionContent option={option} />}
        valueRenderer={(option: PrivacyMenuOption) => <PrivacyValueContent option={option} />}
        value={privacyOptionFor(value)}
        onChange={(option: PrivacyMenuOption) => {
          if (!option?.value) return;
          onChange(option.value);
        }}
        aria-label="General access"
      />
    </div>
  );
}

function ParticipantsAttentionBanner({ onShare }: { onShare: () => void }) {
  return (
    <AttentionBox
      className={styles.attentionBanner}
      compact
      icon={false}
      text="3 participants don't have access yet"
      link={{
        text: "Share with participants",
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
  externalLinkEntry = "copy-menu",
  attentionBoxPlacement = "off",
  screenHeight = 720,
  showEnvironment = true,
  className,
}: InviteShareModalProps) {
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
  const workspaceRolesOnly = useCase === "workspace";
  const [people, setPeople] = useState<Person[]>(() =>
    peopleForVariant(listVariant, screenHeight, workspaceRolesOnly, accessExtras, tabsOn)
  );
  const [agents, setAgents] = useState<Agent[]>(() => agentsForVariant(listVariant));
  const [modalScreen, setModalScreen] = useState<"main" | "external-link">("main");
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
      ? "Suggested agents for you"
      : "Agents with access"
    : "People with access";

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
        title="Create external link"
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
      aria-label="Copy link"
    >
      Copy link
    </SplitButton>
  ) : (
    <Button
      kind="tertiary"
      size="small"
      leftIcon={Link}
      onClick={() => showToast("Link copied")}
      className={styles.copyLinkButton}
    >
      Copy link
    </Button>
  );

  const footerCopyLinkControl = externalLinkInCopyMenu ? (
    <SplitButton
      kind="tertiary"
      size="medium"
      onClick={() => showToast("Link copied")}
      secondaryDialogContent={copyLinkMenu}
      secondaryDialogClassName="invite-share-copy-menu"
      shouldCloseOnClickInsideDialog
      aria-label="Copy link"
    >
      Copy link
    </SplitButton>
  ) : (
    <Button kind="tertiary" size="medium" onClick={() => showToast("Link copied")}>
      Copy link
    </Button>
  );

  const isExternalLinkScreen = modalScreen === "external-link";
  const showAttentionTop =
    !isExternalLinkScreen && attentionBoxPlacement === "top";
  const showAttentionFooter =
    !isExternalLinkScreen && attentionBoxPlacement === "footer";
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
      aria-label={`Share this ${areaLabel}`}
      style={{ height: modalHeight }}
    >
      {isExternalLinkScreen ? (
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
              <h2 className={styles.title}>{`Share this ${areaLabel}`}</h2>
            </div>
            <div className={styles.headerActions}>
              <IconButton icon={CloseSmall} size="small" kind="tertiary" aria-label="Close" />
            </div>
          </div>

          <div className={styles.body}>
            <div className={styles.externalLinkScreen} ref={externalLinkBodyRef}>
              <div className={styles.externalLinkIntro}>
                <p className={styles.sectionTitle}>Create external link</p>
                <div className={styles.externalLinkAccessRow}>
                  <p className={styles.externalLinkHint}>
                    Anyone with the link can view this {areaLabel}.
                  </p>
                  <GeneralAccessRoleDropdown
                    role="viewer"
                    onChange={() => undefined}
                    onEditPermissions={() => undefined}
                    readOnly
                  />
                </div>
              </div>

              <div className={styles.externalLinkSection}>
                <p className={styles.externalLinkSectionTitle}>What’s shared</p>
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
                <p className={styles.externalLinkSectionTitle}>Expiration</p>
                <div className={styles.expiryDropdownWrap}>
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
                    placeholder="Enter a password"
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
                Cancel
              </Button>
              <Button
                kind="primary"
                size="medium"
                disabled={!canCreateExternalLink}
                onClick={createExternalLink}
              >
                Create link
              </Button>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className={styles.header}>
            <h2 className={styles.title}>{`Share this ${areaLabel}`}</h2>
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
                  <Tab>People</Tab>
                  <Tab>Agents</Tab>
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
                  placeholder="Adding agents is not available"
                  size="medium"
                  disabled
                  inputAriaLabel="Adding agents is not available"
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
                  placeholder="Search by name, team, or email address"
                  size="medium"
                  inputAriaLabel="Search by name, team, or email address"
                />
              )}

              {isSearching && (
                <div className={styles.searchDropdown} role="listbox" aria-label="People">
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
                            {`Request to invite ${requestInviteLabel} to the account`}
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
                      <div className={styles.personRow} key={person.id}>
                        <PersonAvatar person={person} />
                        <div className={styles.personInfo}>
                          <div className={styles.personName}>{person.name}</div>
                          <div className={styles.personTitle}>{person.title}</div>
                        </div>
                        {person.isRequested ? (
                          <span className={styles.requestedTag}>Requested</span>
                        ) : (
                          <RoleDropdown
                            role={person.role}
                            onChange={role => updatePersonRole(person.id, role)}
                            onEditPermissions={() => showToast("Edit permissions")}
                            ariaLabel={`Role for ${person.name}`}
                            workspaceRolesOnly={workspaceRolesOnly}
                          />
                        )}
                      </div>
                    ))}

                  {showingAgentsTab &&
                    !isEmptyState &&
                    agents.map(agent => (
                      <div className={styles.agentRow} key={agent.id}>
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
                    <p className={styles.sectionTitle}>General access</p>
                    <div className={styles.generalAccessRow}>
                      <GeneralAccessPrivacyDropdown
                        value={privacyType}
                        onChange={updatePrivacyType}
                        readOnly={privacyReadOnly}
                      />
                      {(generalAccessRoleMode === "readonly" ||
                        generalAccessRoleMode === "editable") && (
                        <GeneralAccessRoleDropdown
                          role={generalAccessRole}
                          onChange={setGeneralAccessRole}
                          onEditPermissions={() => showToast("Edit permissions")}
                          readOnly={generalAccessRoleMode === "readonly"}
                        />
                      )}
                    </div>
                  </>
                )}

                {externalLinkInFooterRow && (
                  <button
                    type="button"
                    className={styles.externalLinkRow}
                    onClick={openExternalLinkScreen}
                  >
                    <div className={styles.publicLinkText}>
                      <span className={styles.publicLinkTitle}>External link</span>
                      <span className={styles.publicLinkDescription}>
                        {createdLinks.length > 0
                          ? `${createdLinks.length} link${createdLinks.length === 1 ? "" : "s"} · view only`
                          : "Create an external link for view only access"}
                      </span>
                    </div>
                    <MoveArrowRight className={styles.directoryChevron} />
                  </button>
                )}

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
                      <span className={styles.directoryTitle}>Add to agent directory</span>
                      <span className={styles.directoryDescription}>
                        Everyone in your org will be able to find and use Ethan.
                      </span>
                    </div>
                    <MoveArrowRight className={styles.directoryChevron} />
                  </button>
                )}
              </div>
            )}

            {!copyLinkInHeader ? (
              <div className={styles.footerActions}>
                {footerCopyLinkControl}
                <Button kind="primary" size="medium">
                  Done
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

  if (!showEnvironment) {
    return <div className={cx(styles.backdropBare, className)}>{modal}</div>;
  }

  return (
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
