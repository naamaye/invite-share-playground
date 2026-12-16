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

type PlaygroundState = {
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

const DEFAULT_STATE: PlaygroundState = {
  useCase: "workspace",
  ...variantsForUseCase("workspace"),
  listVariant: "max-no-scroll",
  assetPrivacyType: "private",
  copyLinkPosition: "footer",
  externalLinkEntry: "copy-menu",
  attentionBoxPlacement: "off",
  screenHeight: 720,
  showScreenBackground: false,
  viewMode: "live",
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
  const assetPrivacyRaw = params.get("assetPrivacyType");
  const copyLinkRaw = params.get("copyLinkPosition");
  const externalLinkEntryRaw = params.get("externalLinkEntry");
  const attentionBoxRaw = params.get("attentionBoxPlacement");
  const screenRaw = params.get("screenHeight");
  const screenHeight = screenRaw ? Number(screenRaw) : DEFAULT_STATE.screenHeight;
  const viewModeRaw = params.get("viewMode");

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
    viewMode:
      viewModeRaw && VIEW_VALUES.has(viewModeRaw)
        ? (viewModeRaw as ViewMode)
        : DEFAULT_STATE.viewMode,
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

  const applyUseCaseDefaults = (nextUseCase: ShareUseCase) => {
    patch({
      useCase: nextUseCase,
      ...variantsForUseCase(nextUseCase),
    });
  };

  const resetVariants = () => {
    patch(variantsForUseCase(state.useCase));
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
                label="External link"
                checked={state.showPublicLink}
                onChange={value => patch({ showPublicLink: value })}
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
        </div>
      </div>

      <div className={styles.workspace}>
        {state.viewMode === "compare" ? (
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
            />
          </div>
        )}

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
      </div>
    </div>
  );
}
