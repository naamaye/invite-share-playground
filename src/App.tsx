import React, { useCallback, useEffect, useState } from "react";
import { Button, ButtonGroup, Toggle } from "@vibe/core";
import InviteShareModal from "./InviteShareModal";
import {
  AttentionBoxPlacement,
  AssetPrivacyType,
  CopyLinkPosition,
  ExternalLinkEntry,
  GeneralAccessRoleMode,
  ListVariant,
  SCREEN_HEIGHT_OPTIONS,
  SHARE_USE_CASE_OPTIONS,
  ScreenHeight,
  ShareUseCase,
  TabsMode,
  variantsForUseCase,
} from "./InviteShareModal/types";
import { PRODUCTION_SCREENSHOTS } from "./productionAssets";
import styles from "./playground.module.scss";

type ViewMode = "live" | "compare";
type PlaygroundMode = "use-cases" | "v1" | "v2";

const DESIGN_VERSION_MODES = new Set<PlaygroundMode>(["v1", "v2"]);

function isDesignVersionMode(mode: PlaygroundMode): boolean {
  return DESIGN_VERSION_MODES.has(mode);
}

type PlaygroundState = {
  playgroundMode: PlaygroundMode;
  useCase: ShareUseCase;
  showGeneralAccess: boolean;
  showPublicLink: boolean;
  showAddToDirectory: boolean;
  showExport: boolean;
  tabsMode: TabsMode;
  listVariant: ListVariant;
  generalAccessRoleMode: GeneralAccessRoleMode;
  assetPrivacyType: AssetPrivacyType;
  copyLinkPosition: CopyLinkPosition;
  externalLinkEntry: ExternalLinkEntry;
  attentionBoxPlacement: AttentionBoxPlacement;
  screenHeight: ScreenHeight;
  showScreenBackground: boolean;
  viewMode: ViewMode;
};

const USE_CASE_VALUES = new Set(SHARE_USE_CASE_OPTIONS.map(o => o.value));
const TABS_VALUES = new Set(["no-tabs", "with-tabs"]);
const LIST_VALUES = new Set(["max-no-scroll", "with-scroll", "empty"]);
const ROLE_VALUES = new Set(["none", "readonly", "editable"]);
const ASSET_PRIVACY_VALUES = new Set(["main", "private", "shareable"]);
const COPY_LINK_VALUES = new Set(["footer", "header"]);
const EXTERNAL_LINK_ENTRY_VALUES = new Set(["footer-row", "copy-menu"]);
const ATTENTION_BOX_VALUES = new Set(["off", "top", "footer"]);
const SCREEN_VALUES = new Set([720, 800, 900, 1080]);
const VIEW_VALUES = new Set(["live", "compare"]);
const PLAYGROUND_MODE_VALUES = new Set(["use-cases", "v1", "v2", "variants"]);

/** Shared defaults for V1 / V2 design playgrounds. */
const DESIGN_VERSION_DEFAULTS: Omit<
  PlaygroundState,
  "playgroundMode" | "useCase" | "screenHeight" | "showScreenBackground" | "viewMode"
> = {
  showGeneralAccess: true,
  showPublicLink: false,
  showAddToDirectory: false,
  showExport: false,
  tabsMode: "no-tabs",
  listVariant: "max-no-scroll",
  generalAccessRoleMode: "editable",
  assetPrivacyType: "private",
  copyLinkPosition: "header",
  externalLinkEntry: "footer-row",
  attentionBoxPlacement: "off",
};

const DEFAULT_STATE: PlaygroundState = {
  playgroundMode: "use-cases",
  useCase: "workspace",
  ...variantsForUseCase("workspace"),
  listVariant: "max-no-scroll",
  assetPrivacyType: "private",
  copyLinkPosition: "footer",
  externalLinkEntry: "footer-row",
  attentionBoxPlacement: "off",
  screenHeight: 720,
  showScreenBackground: false,
  viewMode: "live",
};

/** Map legacy `variants` URL value to V1. */
function normalizePlaygroundMode(raw: string | null): PlaygroundMode {
  if (raw === "variants") return "v1";
  if (raw === "use-cases" || raw === "v1" || raw === "v2") return raw;
  return DEFAULT_STATE.playgroundMode;
}

function parseBool(value: string | null, fallback: boolean): boolean {
  if (value === null) return fallback;
  return value === "1" || value === "true";
}

function readStateFromUrl(): PlaygroundState {
  const params = new URLSearchParams(window.location.search);
  const playgroundMode = normalizePlaygroundMode(params.get("playgroundMode"));

  const useCaseRaw = params.get("useCase");
  const useCase =
    isDesignVersionMode(playgroundMode)
      ? "workspace"
      : useCaseRaw && USE_CASE_VALUES.has(useCaseRaw as ShareUseCase)
        ? (useCaseRaw as ShareUseCase)
        : DEFAULT_STATE.useCase;

  const defaults = isDesignVersionMode(playgroundMode)
    ? DESIGN_VERSION_DEFAULTS
    : variantsForUseCase(useCase);
  const tabsModeRaw = params.get("tabsMode");
  const listVariantRaw = params.get("listVariant");
  const roleRaw = params.get("generalAccessRoleMode");
  const assetPrivacyRaw = params.get("assetPrivacyType");
  const copyLinkRaw = params.get("copyLinkPosition");
  const externalLinkEntryRaw = params.get("externalLinkEntry");
  const attentionBoxRaw = params.get("attentionBoxPlacement");
  const screenRaw = params.get("screenHeight");
  const screenHeight = screenRaw ? Number(screenRaw) : DEFAULT_STATE.screenHeight;
  const viewModeRaw = params.get("viewMode");

  return {
    playgroundMode,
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
    assetPrivacyType:
      assetPrivacyRaw && ASSET_PRIVACY_VALUES.has(assetPrivacyRaw)
        ? (assetPrivacyRaw as AssetPrivacyType)
        : DEFAULT_STATE.assetPrivacyType,
    copyLinkPosition:
      copyLinkRaw && COPY_LINK_VALUES.has(copyLinkRaw)
        ? (copyLinkRaw as CopyLinkPosition)
        : DEFAULT_STATE.copyLinkPosition,
    externalLinkEntry:
      externalLinkEntryRaw && EXTERNAL_LINK_ENTRY_VALUES.has(externalLinkEntryRaw)
        ? (externalLinkEntryRaw as ExternalLinkEntry)
        : isDesignVersionMode(playgroundMode)
          ? DESIGN_VERSION_DEFAULTS.externalLinkEntry
          : DEFAULT_STATE.externalLinkEntry,
    attentionBoxPlacement:
      attentionBoxRaw && ATTENTION_BOX_VALUES.has(attentionBoxRaw)
        ? (attentionBoxRaw as AttentionBoxPlacement)
        : DEFAULT_STATE.attentionBoxPlacement,
    screenHeight: SCREEN_VALUES.has(screenHeight)
      ? (screenHeight as ScreenHeight)
      : DEFAULT_STATE.screenHeight,
    showScreenBackground: parseBool(
      params.get("showScreenBackground"),
      DEFAULT_STATE.showScreenBackground
    ),
    viewMode: isDesignVersionMode(playgroundMode)
      ? "live"
      : viewModeRaw && VIEW_VALUES.has(viewModeRaw)
        ? (viewModeRaw as ViewMode)
        : DEFAULT_STATE.viewMode,
  };
}

function stateToSearchParams(state: PlaygroundState): URLSearchParams {
  const params = new URLSearchParams();
  params.set("playgroundMode", state.playgroundMode);
  params.set("useCase", state.useCase);
  params.set("showGeneralAccess", String(state.showGeneralAccess));
  params.set("showPublicLink", String(state.showPublicLink));
  params.set("showAddToDirectory", String(state.showAddToDirectory));
  params.set("showExport", String(state.showExport));
  params.set("tabsMode", state.tabsMode);
  params.set("listVariant", state.listVariant);
  params.set("generalAccessRoleMode", state.generalAccessRoleMode);
  params.set("assetPrivacyType", state.assetPrivacyType);
  params.set("copyLinkPosition", state.copyLinkPosition);
  params.set("externalLinkEntry", state.externalLinkEntry);
  params.set("attentionBoxPlacement", state.attentionBoxPlacement);
  params.set("screenHeight", String(state.screenHeight));
  params.set("showScreenBackground", String(state.showScreenBackground));
  params.set("viewMode", state.viewMode);
  return params;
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

const ASSET_PRIVACY_OPTIONS = [
  { value: "main", text: "Main", tooltipContent: "Open to the whole account" },
  { value: "private", text: "Private", tooltipContent: "Only invited people" },
  {
    value: "shareable",
    text: "Shareable",
    tooltipContent: "Can include guests from outside the account",
  },
];

const COPY_LINK_OPTIONS = [
  { value: "footer", text: "Footer", tooltipContent: "Copy link in the modal footer (default)" },
  {
    value: "header",
    text: "Header",
    tooltipContent: "Copy link in the top-right next to close",
  },
];

const EXTERNAL_LINK_ENTRY_OPTIONS = [
  {
    value: "footer-row",
    text: "Footer row",
    tooltipContent: "External link as a row under General access",
  },
  {
    value: "copy-menu",
    text: "Copy menu",
    tooltipContent: "External link under the Copy link dropdown",
  },
];

const ATTENTION_BOX_OPTIONS = [
  { value: "off", text: "Off", tooltipContent: "No participants attention banner" },
  {
    value: "top",
    text: "Top",
    tooltipContent: "Under the title, above search",
  },
  {
    value: "footer",
    text: "Footer",
    tooltipContent: "At the very bottom of the modal, under Done",
  },
];

const SCREEN_OPTIONS = SCREEN_HEIGHT_OPTIONS.map(option => ({
  value: String(option.value),
  text: String(option.value),
  tooltipContent: `${option.value}px · ${option.note}`,
}));

const VIEW_OPTIONS = [
  { value: "live", text: "Live", tooltipContent: "Interactive new design only" },
  {
    value: "compare",
    text: "Compare",
    tooltipContent: "Production original side by side with the new design",
  },
];

const PLAYGROUND_MODE_OPTIONS = [
  {
    value: "use-cases",
    text: "Use cases",
    tooltipContent: "Pick a share surface and its default variants",
  },
  {
    value: "v1",
    text: "V1",
    tooltipContent: "Design playground V1 — menu controls, no use-case rail",
  },
  {
    value: "v2",
    text: "V2",
    tooltipContent: "Design playground V2 — identical to V1 for now",
  },
];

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

  const patch = useCallback((partial: Partial<PlaygroundState>) => {
    setState(current => ({ ...current, ...partial }));
  }, []);

  useEffect(() => {
    const params = stateToSearchParams(state);
    const next = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, "", next);
  }, [state]);

  const isDesignVersion = isDesignVersionMode(state.playgroundMode);

  const applyUseCaseDefaults = (nextUseCase: ShareUseCase) => {
    patch({
      useCase: nextUseCase,
      ...variantsForUseCase(nextUseCase),
    });
  };

  const resetVariants = () => {
    if (isDesignVersion) {
      patch({ ...DESIGN_VERSION_DEFAULTS });
      return;
    }
    patch(variantsForUseCase(state.useCase));
  };

  const setPlaygroundMode = (mode: PlaygroundMode) => {
    if (isDesignVersionMode(mode)) {
      patch({
        playgroundMode: mode,
        useCase: "workspace",
        viewMode: "live",
        ...DESIGN_VERSION_DEFAULTS,
      });
      return;
    }
    patch({
      playgroundMode: "use-cases",
      useCase: "workspace",
      ...variantsForUseCase("workspace"),
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.controls}>
        <div className={styles.controlsRow}>
          <div className={styles.control}>
            <span className={styles.controlLabel}>Mode</span>
            <ButtonGroup
              value={state.playgroundMode}
              options={PLAYGROUND_MODE_OPTIONS}
              onSelect={value => setPlaygroundMode(value as PlaygroundMode)}
              groupAriaLabel="Playground mode"
              size="xs"
              kind="secondary"
            />
          </div>
          {isDesignVersion ? (
            <div className={styles.control}>
              <span className={styles.controlLabel}>Sandbox</span>
              <Button kind="tertiary" size="small" onClick={resetVariants}>
                Reset
              </Button>
            </div>
          ) : null}
          <div className={styles.control}>
            <span className={styles.controlLabel}>Access</span>
            <div className={styles.accessToggles}>
              <AccessToggle
                label="General"
                checked={state.showGeneralAccess}
                onChange={value => patch({ showGeneralAccess: value })}
              />
              <AccessToggle
                label="External link"
                checked={state.showPublicLink}
                onChange={value =>
                  patch({
                    showPublicLink: value,
                    ...(value ? { externalLinkEntry: "footer-row" as const } : {}),
                  })
                }
              />
              <AccessToggle
                label="Directory"
                checked={state.showAddToDirectory}
                onChange={value => patch({ showAddToDirectory: value })}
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
            <span className={styles.controlLabel}>Asset type</span>
            <ButtonGroup
              value={state.assetPrivacyType}
              options={ASSET_PRIVACY_OPTIONS}
              onSelect={value => patch({ assetPrivacyType: value as AssetPrivacyType })}
              groupAriaLabel="Asset privacy type"
              size="xs"
              kind="secondary"
            />
          </div>
          <div className={styles.control}>
            <span className={styles.controlLabel}>Copy link</span>
            <ButtonGroup
              value={state.copyLinkPosition}
              options={COPY_LINK_OPTIONS}
              onSelect={value => patch({ copyLinkPosition: value as CopyLinkPosition })}
              groupAriaLabel="Copy link position"
              size="xs"
              kind="secondary"
            />
          </div>
          <div className={styles.control}>
            <span className={styles.controlLabel}>External link entry</span>
            <ButtonGroup
              value={state.externalLinkEntry}
              options={EXTERNAL_LINK_ENTRY_OPTIONS}
              onSelect={value => patch({ externalLinkEntry: value as ExternalLinkEntry })}
              groupAriaLabel="External link entry point"
              size="xs"
              kind="secondary"
            />
          </div>
          <div className={styles.control}>
            <span className={styles.controlLabel}>Attention box</span>
            <ButtonGroup
              value={state.attentionBoxPlacement}
              options={ATTENTION_BOX_OPTIONS}
              onSelect={value =>
                patch({ attentionBoxPlacement: value as AttentionBoxPlacement })
              }
              groupAriaLabel="Attention box placement"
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
          {!isDesignVersion ? (
            <div className={styles.control}>
              <span className={styles.controlLabel}>View</span>
              <ButtonGroup
                value={state.viewMode}
                options={VIEW_OPTIONS}
                onSelect={value => patch({ viewMode: value as ViewMode })}
                groupAriaLabel="Playground view mode"
                size="xs"
                kind="secondary"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div
        className={`${styles.workspace} ${isDesignVersion ? styles.workspaceVariants : ""}`}
      >
        {state.viewMode === "compare" && !isDesignVersion ? (
          <div className={styles.compareStage}>
            <div className={styles.compareColumn}>
              <div className={styles.compareHeader}>
                <p className={styles.compareTitle}>Production</p>
                <p className={styles.compareSubtitle}>
                  Current invite / share for{" "}
                  {SHARE_USE_CASE_OPTIONS.find(o => o.value === state.useCase)?.label ??
                    state.useCase}
                </p>
              </div>
              <div className={styles.comparePanel}>
                {PRODUCTION_SCREENSHOTS[state.useCase] ? (
                  <img
                    className={styles.productionImage}
                    src={PRODUCTION_SCREENSHOTS[state.useCase]!.src}
                    alt={`Production ${state.useCase} invite modal`}
                  />
                ) : (
                  <p className={styles.productionEmpty}>
                    No production screenshot mapped for this use case yet.
                  </p>
                )}
              </div>
              {PRODUCTION_SCREENSHOTS[state.useCase]?.note ? (
                <p className={styles.compareSubtitle}>
                  {PRODUCTION_SCREENSHOTS[state.useCase]!.note}
                </p>
              ) : null}
            </div>

            <div className={styles.compareColumn}>
              <div className={styles.compareHeader}>
                <p className={styles.compareTitle}>New design</p>
                <p className={styles.compareSubtitle}>Live playground prototype</p>
              </div>
              <div className={`${styles.comparePanel} ${styles.comparePanelLive}`}>
                <InviteShareModal
                  useCase={state.useCase}
                  showGeneralAccess={state.showGeneralAccess}
                  showPublicLink={state.showPublicLink}
                  showAddToDirectory={state.showAddToDirectory}
                  tabsMode={state.tabsMode}
                  listVariant={state.listVariant}
                  generalAccessRoleMode={state.generalAccessRoleMode}
                  assetPrivacyType={state.assetPrivacyType}
                  onAssetPrivacyTypeChange={value => patch({ assetPrivacyType: value })}
                  copyLinkPosition={state.copyLinkPosition}
                  externalLinkEntry={state.externalLinkEntry}
                  attentionBoxPlacement={state.attentionBoxPlacement}
                  screenHeight={state.screenHeight}
                  showEnvironment={state.showScreenBackground}
                  selectionControl="dropdown"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.stage}>
            <InviteShareModal
              useCase={state.useCase}
              showGeneralAccess={state.showGeneralAccess}
              showPublicLink={state.showPublicLink}
              showAddToDirectory={state.showAddToDirectory}
              tabsMode={state.tabsMode}
              listVariant={state.listVariant}
              generalAccessRoleMode={state.generalAccessRoleMode}
              assetPrivacyType={state.assetPrivacyType}
              onAssetPrivacyTypeChange={value => patch({ assetPrivacyType: value })}
              copyLinkPosition={state.copyLinkPosition}
              externalLinkEntry={state.externalLinkEntry}
              attentionBoxPlacement={state.attentionBoxPlacement}
              screenHeight={state.screenHeight}
              showEnvironment={state.showScreenBackground}
              selectionControl={isDesignVersion ? "menu" : "dropdown"}
              designVersion={
                state.playgroundMode === "v1" || state.playgroundMode === "v2"
                  ? state.playgroundMode
                  : undefined
              }
            />
          </div>
        )}

        {!isDesignVersion ? (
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
        ) : (
          <aside
            className={styles.variantsHint}
            aria-label={`${state.playgroundMode.toUpperCase()} playground`}
          >
            <p className={styles.variantsHintTitle}>
              {state.playgroundMode.toUpperCase()} playground
            </p>
            <p className={styles.variantsHintBody}>
              Flip the controls above to explore layouts. Use cases are hidden here.
              {state.playgroundMode === "v2" ? " Same starting point as V1." : ""}
            </p>
            <AccessToggle
              label="Screen background"
              checked={state.showScreenBackground}
              onChange={value => patch({ showScreenBackground: value })}
            />
          </aside>
        )}
      </div>
    </div>
  );
}
