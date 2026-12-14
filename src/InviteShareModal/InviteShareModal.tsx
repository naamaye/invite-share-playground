import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Avatar,
  Button,
  Dropdown,
  IconButton,
  Search,
  Tab,
  TabList,
  TabsContext,
  Toggle,
} from "@vibe/core";
import { CloseSmall, Download, Edit, Guest, Link, Locked, MoveArrowRight } from "@vibe/icons";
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

/** Main asset — account / workspace building. */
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

/** Shareable asset — share network nodes. */
const ShareableAssetIcon: AccessIcon = props => (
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
      d="M14.4492 1.96875C13.5303 1.96875 12.6503 2.33703 12.0024 2.99045C11.3549 3.64365 10.9922 4.52822 10.9922 5.44922C10.9922 5.82872 11.0538 6.20203 11.1715 6.55553L7.93392 8.51488C7.91376 8.49348 7.8933 8.47231 7.87255 8.45138C7.22474 7.79796 6.34474 7.42969 5.42578 7.42969C4.50682 7.42969 3.62682 7.79796 2.97901 8.45138C2.33142 9.10459 1.96875 9.98915 1.96875 10.9102C1.96875 11.8312 2.33142 12.7157 2.97901 13.3689C3.62682 14.0223 4.50682 14.3906 5.42578 14.3906C6.34474 14.3906 7.22474 14.0223 7.87255 13.3689C8.02518 13.215 8.16198 13.0482 8.28193 12.8711L11.0384 13.9836C11.0078 14.1699 10.9922 14.3596 10.9922 14.5508C10.9922 15.4718 11.3549 16.3564 12.0024 17.0096C12.6503 17.663 13.5303 18.0312 14.4492 18.0312C15.3682 18.0312 16.2482 17.663 16.896 17.0096C17.5436 16.3564 17.9062 15.4718 17.9062 14.5508C17.9062 13.6298 17.5436 12.7452 16.896 12.092C16.2482 11.4386 15.3682 11.0703 14.4492 11.0703C13.5303 11.0703 12.6503 11.4386 12.0024 12.092C11.8498 12.246 11.713 12.4128 11.5931 12.5899L8.8366 11.4774C8.86718 11.291 8.88281 11.1014 8.88281 10.9102C8.88281 10.5302 8.8211 10.1565 8.70313 9.80267L11.9402 7.84359C11.9607 7.8653 11.9814 7.88677 12.0024 7.90799C12.6503 8.56141 13.5303 8.92969 14.4492 8.92969C15.3682 8.92969 16.2482 8.56141 16.896 7.90799C17.5436 7.25479 17.9062 6.37022 17.9062 5.44922C17.9062 4.52822 17.5436 3.64365 16.896 2.99045C16.2482 2.33703 15.3682 1.96875 14.4492 1.96875ZM7.25663 11.6098C7.33922 11.3885 7.38281 11.1517 7.38281 10.9102C7.38281 10.5769 7.29985 10.2528 7.14598 9.96578C7.12923 9.94394 7.11351 9.92096 7.09893 9.89687C7.08236 9.8695 7.06776 9.8415 7.05507 9.81302C6.98326 9.70381 6.90042 9.60136 6.80733 9.50746C6.43981 9.13676 5.94272 8.92969 5.42578 8.92969C4.90884 8.92969 4.41175 9.13676 4.04423 9.50746C3.67649 9.87839 3.46875 10.3828 3.46875 10.9102C3.46875 11.4375 3.67649 11.9419 4.04423 12.3128C4.41175 12.6836 4.90884 12.8906 5.42578 12.8906C5.94272 12.8906 6.43981 12.6836 6.80733 12.3128C6.98733 12.1313 7.12899 11.9177 7.22673 11.6852C7.2315 11.671 7.23672 11.6568 7.2424 11.6428C7.24691 11.6316 7.25166 11.6206 7.25663 11.6098ZM12.6184 13.8509C12.6234 13.8402 12.6281 13.8293 12.6326 13.8182C12.6382 13.8042 12.6434 13.7901 12.6482 13.776C12.7459 13.5433 12.8876 13.3297 13.0677 13.1481C13.4352 12.7774 13.9323 12.5703 14.4492 12.5703C14.9662 12.5703 15.4632 12.7774 15.8308 13.1481C16.1985 13.519 16.4062 14.0235 16.4062 14.5508C16.4062 15.0781 16.1985 15.5826 15.8308 15.9535C15.4632 16.3242 14.9662 16.5312 14.4492 16.5312C13.9323 16.5312 13.4352 16.3242 13.0677 15.9535C12.6999 15.5826 12.4922 15.0781 12.4922 14.5508C12.4922 14.3091 12.5358 14.0723 12.6184 13.8509ZM12.7736 6.46257C12.7877 6.48583 12.8004 6.50954 12.8116 6.53361C12.8853 6.6476 12.971 6.75437 13.0677 6.85191C13.4352 7.22262 13.9323 7.42969 14.4492 7.42969C14.9662 7.42969 15.4632 7.22262 15.8308 6.85191C16.1985 6.48099 16.4062 5.97655 16.4062 5.44922C16.4062 4.92189 16.1985 4.41745 15.8308 4.04653C15.4632 3.67582 14.9662 3.46875 14.4492 3.46875C13.9323 3.46875 13.4352 3.67582 13.0677 4.04653C12.6999 4.41745 12.4922 4.92189 12.4922 5.44922C12.4922 5.78705 12.5775 6.11549 12.7354 6.40544C12.7489 6.42372 12.7616 6.44277 12.7736 6.46257Z"
      fillRule="evenodd"
      clipRule="evenodd"
      fill="currentColor"
    />
  </svg>
);

function generalAccessCopy(
  assetPrivacyType: AssetPrivacyType,
  areaLabel: string
): { icon: AccessIcon | typeof Locked; label: string; ariaLabel: string } {
  if (assetPrivacyType === "main") {
    return {
      icon: MainAssetIcon,
      label: `Everyone in the account can access this ${areaLabel}`,
      ariaLabel: "Account-wide access",
    };
  }
  if (assetPrivacyType === "shareable") {
    return {
      icon: ShareableAssetIcon,
      label: `Invited people, including guests outside your account, can access this ${areaLabel}`,
      ariaLabel: "Shareable access with guests",
    };
  }
  return {
    icon: Locked,
    label: `Only invited people and admins can access this ${areaLabel}`,
    ariaLabel: "Restricted access",
  };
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
 * (public link / directory / export), then −1 when tabs are on.
 */
function maxPeopleForNoScroll(
  screenHeight: ScreenHeight,
  accessExtras: number,
  tabsOn: boolean
): number {
  const base = screenHeight <= 720 ? 4 : screenHeight <= 800 ? 5 : 6;
  const extras = Math.min(3, Math.max(0, accessExtras));
  const tabsPenalty = tabsOn ? 1 : 0;
  return Math.max(0, base - extras - tabsPenalty);
}

function countAccessExtras(access: {
  showPublicLink: boolean;
  showAddToDirectory: boolean;
  showExport: boolean;
}): number {
  return [access.showPublicLink, access.showAddToDirectory, access.showExport].filter(Boolean)
    .length;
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
  showExport,
}: Pick<
  InviteShareModalProps,
  | "accessFooter"
  | "showGeneralAccess"
  | "showPublicLink"
  | "showAddToDirectory"
  | "showExport"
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
    showExport: showExport ?? false,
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

/** Workspace share surface only exposes Owner + Contributor. */
const WORKSPACE_ROLE_MENU_OPTIONS: RoleMenuOption[] = ROLE_OPTIONS.filter(
  option => option.value === "owner" || option.value === "contributor"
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
  if (workspaceRolesOnly && role !== "owner" && role !== "contributor") {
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
      <span className={styles.roleOptionLabel}>{option.label}</span>
      {option.description && (
        <span className={styles.roleOptionDescription}>{option.description}</span>
      )}
    </div>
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
        valueRenderer={(option: RoleMenuOption) => option.label}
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
  showExport: showExportProp,
  tabsMode = "no-tabs",
  listVariant = "max-no-scroll",
  generalAccessRoleMode = "none",
  assetPrivacyType = "private",
  copyLinkPosition = "footer",
  screenHeight = 720,
  showEnvironment = true,
  className,
}: InviteShareModalProps) {
  const access = resolveAccessToggles({
    accessFooter,
    showGeneralAccess: showGeneralAccessProp,
    showPublicLink: showPublicLinkProp,
    showAddToDirectory: showAddToDirectoryProp,
    showExport: showExportProp,
  });
  const hasAccessFooter =
    access.showGeneralAccess ||
    access.showPublicLink ||
    access.showAddToDirectory ||
    access.showExport;
  const accessExtras = countAccessExtras(access);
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
  const [publicLinkOn, setPublicLinkOn] = useState(false);
  const [generalAccessRole, setGeneralAccessRole] = useState<GeneralAccessRole>("editor");
  const [toast, setToast] = useState<string | null>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const showTabs = tabsOn;
  const modalHeight = Math.min(Math.round(screenHeight * 0.8), 700);
  const isSearching = search.trim().length > 0 && isSearchFocused;
  const isEmptyState = listVariant === "empty";
  const showingAgentsTab = showTabs && activeTab === 1;
  const areaLabel = shareAreaLabel(useCase as ShareUseCase);
  const accessCopy = generalAccessCopy(assetPrivacyType, areaLabel);
  const AccessIcon = accessCopy.icon;
  const copyLinkInHeader = copyLinkPosition === "header";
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
  }, [tabsMode]);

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

  const copyLinkButton = (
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

  const modal = (
    <div
      className={styles.modal}
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Share this ${areaLabel}`}
      style={{ height: modalHeight }}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>{`Share this ${areaLabel}`}</h2>
        <div className={styles.headerActions}>
          {copyLinkInHeader ? copyLinkButton : null}
          <IconButton icon={CloseSmall} size="small" kind="tertiary" aria-label="Close" />
        </div>
      </div>

      <div className={styles.body}>
        {showTabs && (
          <TabsContext activeTabId={activeTab}>
            <TabList className={styles.tabs} activeTabId={activeTab} onTabChange={setActiveTab}>
              <Tab>People</Tab>
              <Tab>Agents</Tab>
            </TabList>
          </TabsContext>
        )}

        <div className={styles.searchWrap} ref={searchWrapRef}>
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
            <div
              className={cx(styles.peopleList, {
                [styles.peopleListScroll]: listVariant === "with-scroll",
              })}
            >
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
        className={cx(styles.footer, {
          [styles.footerWithScroll]: listVariant === "with-scroll",
        })}
      >
        {hasAccessFooter && (
          <div className={styles.footerAccess}>
            {access.showGeneralAccess && (
              <>
                <p className={styles.sectionTitle}>General access</p>
                <div className={styles.generalAccessRow}>
                  <span
                    className={styles.generalAccessIcon}
                    role="img"
                    aria-label={accessCopy.ariaLabel}
                  >
                    <AccessIcon />
                  </span>
                  <span className={styles.generalAccessLabel}>{accessCopy.label}</span>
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

            {access.showPublicLink && (
              <div className={styles.publicLinkRow}>
                <div className={styles.publicLinkText}>
                  <span className={styles.publicLinkTitle}>Public link</span>
                  <span className={styles.publicLinkDescription}>
                    Create a public link for view only access
                  </span>
                </div>
                <Toggle
                  isSelected={publicLinkOn}
                  onChange={value => setPublicLinkOn(value)}
                  areLabelsHidden
                  aria-label="Public link"
                />
              </div>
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

            {access.showExport && (
              <div className={styles.exportRow}>
                <div className={styles.publicLinkText}>
                  <span className={styles.publicLinkTitle}>Sharing for outside of monday?</span>
                  <span className={styles.publicLinkDescription}>
                    Export the meeting as a file anyone can open
                  </span>
                </div>
                <Button
                  kind="secondary"
                  size="medium"
                  leftIcon={Download}
                  onClick={() => showToast("Export started")}
                >
                  Export
                </Button>
              </div>
            )}
          </div>
        )}

        {!copyLinkInHeader ? (
          <div className={styles.footerActions}>
            <Button kind="tertiary" size="medium" onClick={() => showToast("Link copied")}>
              Copy link
            </Button>
            <Button kind="primary" size="medium">
              Done
            </Button>
          </div>
        ) : null}
      </div>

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
