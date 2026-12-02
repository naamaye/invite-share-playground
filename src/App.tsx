import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Button, ButtonGroup, Toggle } from "@vibe/core";
import InviteShareModal from "./InviteShareModal";
import {
  GeneralAccessRoleMode,
  ListVariant,
  SCREEN_HEIGHT_OPTIONS,
  SHARE_USE_CASE_OPTIONS,
  ScreenHeight,
  ShareUseCase,
  TabsMode,
  variantsForUseCase,
} from "./InviteShareModal/types";
import styles from "./playground.module.scss";

type PlaygroundState = {
  useCase: ShareUseCase;
  showGeneralAccess: boolean;
  showPublicLink: boolean;
  showAddToDirectory: boolean;
  showExport: boolean;
  tabsMode: TabsMode;
  listVariant: ListVariant;
  generalAccessRoleMode: GeneralAccessRoleMode;
  screenHeight: ScreenHeight;
  showScreenBackground: boolean;
};

const USE_CASE_VALUES = new Set(SHARE_USE_CASE_OPTIONS.map(o => o.value));
const TABS_VALUES = new Set(["no-tabs", "with-tabs"]);
const LIST_VALUES = new Set(["max-no-scroll", "with-scroll", "empty"]);
const ROLE_VALUES = new Set(["none", "readonly", "editable"]);
const SCREEN_VALUES = new Set([720, 800, 900, 1080]);

const DEFAULT_STATE: PlaygroundState = {
  useCase: "workspace",
  ...variantsForUseCase("workspace"),
  listVariant: "max-no-scroll",
  screenHeight: 720,
  showScreenBackground: true,
};

function parseBool(value: string | null, fallback: boolean): boolean {
  if (value === null) return fallback;
  return value === "1" || value === "true";
}

function readStateFromUrl(): PlaygroundState {
  const params = new URLSearchParams(window.location.search);
  const useCaseRaw = params.get("useCase");
  const useCase =
    useCaseRaw && USE_CASE_VALUES.has(useCaseRaw as ShareUseCase)
      ? (useCaseRaw as ShareUseCase)
      : DEFAULT_STATE.useCase;

  const defaults = variantsForUseCase(useCase);
  const tabsModeRaw = params.get("tabsMode");
  const listVariantRaw = params.get("listVariant");
  const roleRaw = params.get("generalAccessRoleMode");
  const screenRaw = params.get("screenHeight");
  const screenHeight = screenRaw ? Number(screenRaw) : DEFAULT_STATE.screenHeight;

  return {
    useCase,
    showGeneralAccess: parseBool(params.get("showGeneralAccess"), defaults.showGeneralAccess),
    showPublicLink: parseBool(params.get("showPublicLink"), defaults.showPublicLink),
    showAddToDirectory: parseBool(params.get("showAddToDirectory"), defaults.showAddToDirectory),
    showExport: parseBool(params.get("showExport"), defaults.showExport),
    tabsMode:
      tabsModeRaw && TABS_VALUES.has(tabsModeRaw)
        ? (tabsModeRaw as TabsMode)
        : defaults.tabsMode,
    listVariant:
      listVariantRaw && LIST_VALUES.has(listVariantRaw)
        ? (listVariantRaw as ListVariant)
        : DEFAULT_STATE.listVariant,
    generalAccessRoleMode:
      roleRaw && ROLE_VALUES.has(roleRaw)
        ? (roleRaw as GeneralAccessRoleMode)
        : defaults.generalAccessRoleMode,
    screenHeight: SCREEN_VALUES.has(screenHeight)
      ? (screenHeight as ScreenHeight)
      : DEFAULT_STATE.screenHeight,
    showScreenBackground: parseBool(
      params.get("showScreenBackground"),
      DEFAULT_STATE.showScreenBackground
    ),
  };
}

function stateToSearchParams(state: PlaygroundState): URLSearchParams {
  const params = new URLSearchParams();
  params.set("useCase", state.useCase);
  params.set("showGeneralAccess", String(state.showGeneralAccess));
  params.set("showPublicLink", String(state.showPublicLink));
  params.set("showAddToDirectory", String(state.showAddToDirectory));
  params.set("showExport", String(state.showExport));
  params.set("tabsMode", state.tabsMode);
  params.set("listVariant", state.listVariant);
  params.set("generalAccessRoleMode", state.generalAccessRoleMode);
  params.set("screenHeight", String(state.screenHeight));
  params.set("showScreenBackground", String(state.showScreenBackground));
  return params;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const input = document.createElement("textarea");
      input.value = text;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(input);
      return ok;
    } catch {
      return false;
    }
  }
}

const USE_CASE_OPTIONS = SHARE_USE_CASE_OPTIONS.map(option => ({
  value: option.value,
  text: option.label,
  tooltipContent: `Share this ${option.areaLabel}`,
}));

const TABS_OPTIONS = [
  { value: "no-tabs", text: "Off", tooltipContent: "People list only" },
  { value: "with-tabs", text: "On", tooltipContent: "People / Agents tabs" },
];

const LIST_OPTIONS = [
  { value: "max-no-scroll", text: "No scroll", tooltipContent: "Longest list that still fits" },
  {
    value: "with-scroll",
    text: "Scroll",
    tooltipContent: "List overflows and scrolls inside the modal",
  },
  {
    value: "empty",
    text: "Empty",
    tooltipContent: "Only you on People; suggested agents on Agents",
  },
];

const GENERAL_ACCESS_ROLE_OPTIONS = [
  { value: "none", text: "None", tooltipContent: "No role control on general access" },
  { value: "readonly", text: "Readonly", tooltipContent: "Role badge, not editable" },
  { value: "editable", text: "Editable", tooltipContent: "Role dropdown, editable" },
];

const SCREEN_OPTIONS = SCREEN_HEIGHT_OPTIONS.map(option => ({
  value: String(option.value),
  text: String(option.value),
  tooltipContent: `${option.value}px · ${option.note}`,
}));

const AccessToggle = ({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) => (
  <label className={styles.accessToggle}>
    <span className={styles.accessToggleLabel}>{label}</span>
    <Toggle
      size="small"
      isSelected={checked}
      onChange={onChange}
      areLabelsHidden
      aria-label={label}
    />
  </label>
);

export default function App() {
  const [state, setState] = useState<PlaygroundState>(() => readStateFromUrl());
  const [linkCopied, setLinkCopied] = useState(false);

  const patch = useCallback((partial: Partial<PlaygroundState>) => {
    setState(current => ({ ...current, ...partial }));
  }, []);

  useEffect(() => {
    const params = stateToSearchParams(state);
    const next = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, "", next);
  }, [state]);

  const applyUseCaseDefaults = (nextUseCase: ShareUseCase) => {
    patch({
      useCase: nextUseCase,
      ...variantsForUseCase(nextUseCase),
    });
  };

  const resetVariants = () => {
    patch(variantsForUseCase(state.useCase));
  };

  const shareUrl = useMemo(() => {
    const url = new URL(window.location.href);
    url.search = stateToSearchParams(state).toString();
    return url.toString();
  }, [state]);

  const copyShareableLink = async () => {
    const ok = await copyText(shareUrl);
    if (!ok) return;
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.controls}>
        <div className={styles.controlsRow}>
          <div className={styles.control}>
            <span className={styles.controlLabel}>Access</span>
            <div className={styles.accessToggles}>
              <AccessToggle
                label="General"
                checked={state.showGeneralAccess}
                onChange={value => patch({ showGeneralAccess: value })}
              />
              <AccessToggle
                label="Public link"
                checked={state.showPublicLink}
                onChange={value => patch({ showPublicLink: value })}
              />
              <AccessToggle
                label="Directory"
                checked={state.showAddToDirectory}
                onChange={value => patch({ showAddToDirectory: value })}
              />
              <AccessToggle
                label="Export"
                checked={state.showExport}
                onChange={value => patch({ showExport: value })}
              />
            </div>
          </div>
          <div className={styles.control}>
            <span className={styles.controlLabel}>Tabs</span>
            <ButtonGroup
              value={state.tabsMode}
              options={TABS_OPTIONS}
              onSelect={value => patch({ tabsMode: value as TabsMode })}
              groupAriaLabel="Tabs variant"
              size="xs"
              kind="secondary"
            />
          </div>
          <div className={styles.control}>
            <span className={styles.controlLabel}>Access role</span>
            <ButtonGroup
              value={state.generalAccessRoleMode}
              options={GENERAL_ACCESS_ROLE_OPTIONS}
              onSelect={value =>
                patch({ generalAccessRoleMode: value as GeneralAccessRoleMode })
              }
              groupAriaLabel="General access role variant"
              size="xs"
              kind="secondary"
            />
          </div>
          <div className={styles.control}>
            <span className={styles.controlLabel}>List</span>
            <ButtonGroup
              value={state.listVariant}
              options={LIST_OPTIONS}
              onSelect={value => patch({ listVariant: value as ListVariant })}
              groupAriaLabel="List scroll variant"
              size="xs"
              kind="secondary"
            />
          </div>
          <div className={styles.control}>
            <span className={styles.controlLabel}>Screen</span>
            <ButtonGroup
              value={String(state.screenHeight)}
              options={SCREEN_OPTIONS}
              onSelect={value => patch({ screenHeight: Number(value) as ScreenHeight })}
              groupAriaLabel="Customer screen height"
              size="xs"
              kind="secondary"
            />
          </div>
        </div>
      </div>

      <div className={styles.workspace}>
        <div className={styles.stage}>
          <InviteShareModal
            useCase={state.useCase}
            showGeneralAccess={state.showGeneralAccess}
            showPublicLink={state.showPublicLink}
            showAddToDirectory={state.showAddToDirectory}
            showExport={state.showExport}
            tabsMode={state.tabsMode}
            listVariant={state.listVariant}
            generalAccessRoleMode={state.generalAccessRoleMode}
            screenHeight={state.screenHeight}
            showEnvironment={state.showScreenBackground}
          />
        </div>

        <aside
          className={styles.useCaseRail}
          aria-label="Share use case"
          style={state.showScreenBackground ? { height: state.screenHeight } : undefined}
        >
          <div className={styles.useCaseRailHeader}>
            <span className={styles.controlLabel}>Use case</span>
            <Button
              kind="tertiary"
              size="small"
              className={styles.resetButton}
              onClick={resetVariants}
            >
              Reset variants
            </Button>
            <Button
              kind="secondary"
              size="small"
              className={styles.shareButton}
              onClick={copyShareableLink}
            >
              {linkCopied ? "Link copied" : "Copy shareable link"}
            </Button>
            <AccessToggle
              label="Screen background"
              checked={state.showScreenBackground}
              onChange={value => patch({ showScreenBackground: value })}
            />
          </div>
          <div className={styles.useCaseList} role="listbox" aria-label="Share use case">
            {USE_CASE_OPTIONS.map(option => {
              const selected = option.value === state.useCase;
              return (
                <Button
                  key={option.value}
                  kind={selected ? "secondary" : "tertiary"}
                  size="small"
                  className={styles.useCaseOption}
                  aria-pressed={selected}
                  onClick={() => applyUseCaseDefaults(option.value as ShareUseCase)}
                >
                  {option.text}
                </Button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
