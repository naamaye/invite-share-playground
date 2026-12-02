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
import { CloseSmall, Download, Edit, Locked, MoveArrowRight, Team } from "@vibe/icons";
import cx from "classnames";
import styles from "./InviteShareModal.module.scss";
import agentDirectoryAvatar from "./assets/agent-avatar-1.png";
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

/** Max people shown in the no-scroll list, by screen height + footer density. */
function maxPeopleForNoScroll(screenHeight: ScreenHeight, denseFooter: boolean): number {
  if (screenHeight <= 720) {
    return denseFooter ? 2 : 3;
  }
  if (screenHeight < 900) {
    return denseFooter ? 3 : 4;
  }
  return denseFooter ? 4 : 5;
}

function peopleForVariant(
  listVariant: InviteShareModalProps["listVariant"],
  screenHeight: ScreenHeight,
  denseFooter: boolean
): Person[] {
  if (listVariant === "with-scroll") {
    return PEOPLE_WITH_SCROLL;
  }
  if (listVariant === "empty") {
    return PEOPLE_EMPTY;
  }
  return PEOPLE_MAX_NO_SCROLL.slice(0, maxPeopleForNoScroll(screenHeight, denseFooter));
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

const ROLE_MENU_GROUPS = [
  { options: ROLE_MENU_OPTIONS },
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

function roleOptionFor(role: PersonRole): RoleMenuOption {
  const normalized = role === "default-editor" ? "editor" : role;
  if (normalized === "owner") {
    return {
      value: "owner",
      label: "Owner",
      description: "Manage the board and edit everything.",
    };
  }
  return (
    ROLE_MENU_OPTIONS.find(option => option.value === normalized) ??
    ROLE_MENU_OPTIONS.find(option => option.value === "editor")!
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
}: {
  role: PersonRole;
  onChange: (role: PersonRole) => void;
  onEditPermissions: () => void;
  ariaLabel: string;
}) {
  return (
    <div className={styles.roleDropdownWrap}>
      <Dropdown
        className={styles.roleDropdown}
        size="medium"
        clearable={false}
        options={ROLE_MENU_GROUPS}
        withGroupDivider
        maxMenuHeight={220}
        menuWrapperClassName={cx(styles.roleMenu, "invite-share-role-menu")}
        optionRenderer={(option: RoleMenuOption) => <RoleOptionContent option={option} />}
        valueRenderer={(option: RoleMenuOption) => option.label}
        value={roleOptionFor(role)}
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
  const denseFooter =
    access.showPublicLink || access.showAddToDirectory || access.showExport;
  const hasAccessFooter =
    access.showGeneralAccess ||
    access.showPublicLink ||
    access.showAddToDirectory ||
    access.showExport;

  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [people, setPeople] = useState<Person[]>(() =>
    peopleForVariant(listVariant, screenHeight, denseFooter)
  );
  const [agents, setAgents] = useState<Agent[]>(() => agentsForVariant(listVariant));
  const [publicLinkOn, setPublicLinkOn] = useState(false);
  const [generalAccessRole, setGeneralAccessRole] = useState<GeneralAccessRole>("editor");
  const [toast, setToast] = useState<string | null>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const showTabs = tabsMode === "with-tabs";
  const modalHeight = Math.min(Math.round(screenHeight * 0.8), 700);
  const isSearching = search.trim().length > 0 && isSearchFocused;
  const isEmptyState = listVariant === "empty";
  const showingAgentsTab = showTabs && activeTab === 1;
  const areaLabel = shareAreaLabel(useCase as ShareUseCase);
  const listSectionTitle = showingAgentsTab
    ? isEmptyState
      ? "Suggested agents for you"
      : "Agents with access"
    : "People with access";

  useEffect(() => {
    setPeople(peopleForVariant(listVariant, screenHeight, denseFooter));
    setAgents(agentsForVariant(listVariant));
  }, [listVariant, screenHeight, denseFooter]);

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
          role: "editor",
        },
      ];
    });
    setSearch("");
    setIsSearchFocused(false);
    showToast(`Invited ${candidate.name}`);
  };

  const updatePersonRole = (id: string, role: PersonRole) => {
    setPeople(current => current.map(person => (person.id === id ? { ...person, role } : person)));
  };

  const updateAgentRole = (id: string, role: PersonRole) => {
    setAgents(current => current.map(agent => (agent.id === id ? { ...agent, role } : agent)));
  };

  const onSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isSearching || searchResults.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex(index => (index + 1) % searchResults.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex(index => (index - 1 + searchResults.length) % searchResults.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = searchResults[highlightedIndex];
      if (selected) invitePerson(selected);
    } else if (event.key === "Escape") {
      setIsSearchFocused(false);
    }
  };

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
                {searchResults.length === 0 ? (
                  <div className={styles.emptyState}>No people found</div>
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
                    <RoleDropdown
                      role={person.role}
                      onChange={role => updatePersonRole(person.id, role)}
                      onEditPermissions={() => showToast("Edit permissions")}
                      ariaLabel={`Role for ${person.name}`}
                    />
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
                  <Avatar
                    type="icon"
                    icon={Locked}
                    size="medium"
                    square
                    customBackgroundColor="#F6F7FB"
                    className={styles.generalAccessAvatar}
                    aria-label="Restricted access"
                    withoutTooltip
                  />
                  <span className={styles.generalAccessLabel}>
                    {`Only invited people and admins can access this ${areaLabel}`}
                  </span>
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
                    className={styles.directoryAgentAvatar}
                    src={agentDirectoryAvatar}
                    alt=""
                    width={36}
                    height={36}
                  />
                  <span className={styles.directoryOrgAvatar}>
                    <Team />
                  </span>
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

        <div className={styles.footerActions}>
          <Button kind="tertiary" size="medium" onClick={() => showToast("Link copied")}>
            Copy link
          </Button>
          <Button kind="primary" size="medium">
            Done
          </Button>
        </div>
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
