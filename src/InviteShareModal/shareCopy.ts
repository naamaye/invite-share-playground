/** Editable surface copy for UX writing review. Only non-default keys go in the share URL. */

export type ShareCopy = {
  shareTitlePrefix: string;
  shareSettingsTitle: string;
  searchPlaceholder: string;
  agentsSearchPlaceholder: string;
  peopleWithAccess: string;
  agentsWithAccess: string;
  suggestedAgents: string;
  tabPeople: string;
  tabAgents: string;
  copyLink: string;
  done: string;
  cancel: string;
  save: string;
  createLink: string;
  generalAccess: string;
  externalLink: string;
  externalLinkEmpty: string;
  createExternalLink: string;
  externalLinkHint: string;
  whatsShared: string;
  expiration: string;
  requirePassword: string;
  passwordPlaceholder: string;
  addToDirectory: string;
  addToDirectoryDescription: string;
  attentionText: string;
  attentionLink: string;
  whoCanAccess: string;
  whatCanTheyDo: string;
  discoverableViaSearch: string;
  viewersCanExport: string;
  accessLevelViewHint: string;
  accessLevelEditHint: string;
  externalBadge: string;
  requested: string;
  accountAccessLabel: string;
  privacySpecificPeople: string;
  privacySpecificPeopleDesc: string;
  privacyAnyoneInAccount: string;
  privacyAnyoneInAccountDesc: string;
  privacyAnyoneWithLink: string;
  privacyAnyoneWithLinkDesc: string;
  gaGroupCanView: string;
  gaGroupCanContribute: string;
  gaGroupCanEdit: string;
  v2HintPrivate: string;
  v2HintAccount: string;
  v2HintShareable: string;
  roleViewer: string;
  roleEditor: string;
  roleContributor: string;
  roleAssignedContributor: string;
  roleOwner: string;
  editPermissions: string;
  requestToInvite: string;
};

export const DEFAULT_SHARE_COPY: ShareCopy = {
  shareTitlePrefix: "Share this",
  shareSettingsTitle: "Share settings",
  searchPlaceholder: "Search by name, team, or email address",
  agentsSearchPlaceholder: "Adding agents is not available",
  peopleWithAccess: "People with access",
  agentsWithAccess: "Agents with access",
  suggestedAgents: "Suggested agents for you",
  tabPeople: "People",
  tabAgents: "Agents",
  copyLink: "Copy link",
  done: "Done",
  cancel: "Cancel",
  save: "Save",
  createLink: "Create link",
  generalAccess: "General access",
  externalLink: "External link",
  externalLinkEmpty: "Create an external link for view only access",
  createExternalLink: "Create external link",
  externalLinkHint: "Anyone with the link can view this {area}.",
  whatsShared: "What’s shared",
  expiration: "Expiration",
  requirePassword: "Require password",
  passwordPlaceholder: "Enter a password",
  addToDirectory: "Add to agent directory",
  addToDirectoryDescription: "Everyone in your org will be able to find and use Ethan.",
  attentionText: "3 participants don't have access yet",
  attentionLink: "Share with participants",
  whoCanAccess: "Who can access",
  whatCanTheyDo: "What can they do",
  discoverableViaSearch: "Discoverable via search",
  viewersCanExport: "Viewers can copy, save, and export from this file",
  accessLevelViewHint: "Can view and comment on this file.",
  accessLevelEditHint: "Can edit everything on this file.",
  externalBadge: "External",
  requested: "Requested",
  accountAccessLabel: "monday.com Ltd.",
  privacySpecificPeople: "Specific people",
  privacySpecificPeopleDesc: "Only people with access can find and view",
  privacyAnyoneInAccount: "Anyone in the account",
  privacyAnyoneInAccountDesc: "Anyone in the account with the link can view",
  privacyAnyoneWithLink: "Anyone with the link",
  privacyAnyoneWithLinkDesc: "Anyone on the internet with the link can view",
  gaGroupCanView: "Anyone in this group with the link can view",
  gaGroupCanContribute: "Anyone in this group with the link can contribute",
  gaGroupCanEdit: "Anyone in this group with the link can edit",
  v2HintPrivate: "Only people with access can find and view.",
  v2HintAccount: "Org members can access this file via search, the file browser, or a link.",
  v2HintShareable: "Anyone on the internet with the link can open this file.",
  roleViewer: "Viewer",
  roleEditor: "Editor",
  roleContributor: "Contributor",
  roleAssignedContributor: "Assigned contributor",
  roleOwner: "Owner",
  editPermissions: "Edit permissions",
  requestToInvite: "Request to invite {name} to the account",
};

export type ShareCopyOverrides = Partial<ShareCopy>;

export const SHARE_COPY_FIELDS: { key: keyof ShareCopy; label: string; multiline?: boolean }[] = [
  { key: "shareTitlePrefix", label: "Modal title prefix" },
  { key: "shareSettingsTitle", label: "Share settings title" },
  { key: "searchPlaceholder", label: "Search placeholder" },
  { key: "peopleWithAccess", label: "People list title" },
  { key: "agentsWithAccess", label: "Agents list title" },
  { key: "suggestedAgents", label: "Suggested agents title" },
  { key: "tabPeople", label: "People tab" },
  { key: "tabAgents", label: "Agents tab" },
  { key: "copyLink", label: "Copy link" },
  { key: "done", label: "Done" },
  { key: "cancel", label: "Cancel" },
  { key: "save", label: "Save" },
  { key: "generalAccess", label: "General access" },
  { key: "externalLink", label: "External link" },
  { key: "externalLinkEmpty", label: "External link empty", multiline: true },
  { key: "createExternalLink", label: "Create external link title" },
  { key: "externalLinkHint", label: "External link hint ({area})", multiline: true },
  { key: "createLink", label: "Create link" },
  { key: "whatsShared", label: "What’s shared" },
  { key: "expiration", label: "Expiration" },
  { key: "addToDirectory", label: "Add to directory" },
  { key: "addToDirectoryDescription", label: "Add to directory description", multiline: true },
  { key: "attentionText", label: "Attention box text", multiline: true },
  { key: "attentionLink", label: "Attention box link" },
  { key: "whoCanAccess", label: "Who can access" },
  { key: "whatCanTheyDo", label: "What can they do" },
  { key: "discoverableViaSearch", label: "Discoverable via search" },
  { key: "viewersCanExport", label: "Viewers can export", multiline: true },
  { key: "accessLevelViewHint", label: "Viewer access hint", multiline: true },
  { key: "accessLevelEditHint", label: "Editor access hint", multiline: true },
  { key: "privacySpecificPeople", label: "Privacy: Specific people" },
  { key: "privacySpecificPeopleDesc", label: "…description", multiline: true },
  { key: "privacyAnyoneInAccount", label: "Privacy: Anyone in account" },
  { key: "privacyAnyoneInAccountDesc", label: "…description", multiline: true },
  { key: "privacyAnyoneWithLink", label: "Privacy: Anyone with link" },
  { key: "privacyAnyoneWithLinkDesc", label: "…description", multiline: true },
  { key: "accountAccessLabel", label: "Account access label" },
  { key: "gaGroupCanView", label: "GA group can view", multiline: true },
  { key: "gaGroupCanEdit", label: "GA group can edit", multiline: true },
  { key: "v2HintPrivate", label: "V2 hint: private", multiline: true },
  { key: "v2HintAccount", label: "V2 hint: account", multiline: true },
  { key: "v2HintShareable", label: "V2 hint: shareable", multiline: true },
  { key: "roleViewer", label: "Role: Viewer" },
  { key: "roleEditor", label: "Role: Editor" },
  { key: "roleContributor", label: "Role: Contributor" },
  { key: "roleOwner", label: "Role: Owner" },
  { key: "editPermissions", label: "Edit permissions" },
  { key: "externalBadge", label: "External badge" },
  { key: "requested", label: "Requested tag" },
  { key: "requestToInvite", label: "Request to invite ({name})", multiline: true },
];

export function mergeShareCopy(overrides?: ShareCopyOverrides | null): ShareCopy {
  if (!overrides) return DEFAULT_SHARE_COPY;
  return { ...DEFAULT_SHARE_COPY, ...overrides };
}

/** Keep only keys that differ from defaults (smaller share URLs). */
export function diffShareCopy(overrides: ShareCopyOverrides): ShareCopyOverrides {
  const diff: ShareCopyOverrides = {};
  (Object.keys(overrides) as (keyof ShareCopy)[]).forEach(key => {
    const value = overrides[key];
    if (value !== undefined && value !== DEFAULT_SHARE_COPY[key]) {
      diff[key] = value;
    }
  });
  return diff;
}

export function shareTitle(copy: ShareCopy, areaLabel: string): string {
  return `${copy.shareTitlePrefix} ${areaLabel}`;
}

export function fillTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? `{${key}}`);
}

function toBase64Url(value: string): string {
  return btoa(unescape(encodeURIComponent(value)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64Url(value: string): string {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
  return decodeURIComponent(escape(atob(padded + pad)));
}

export function encodeShareParam(value: unknown): string | null {
  try {
    const json = JSON.stringify(value);
    if (!json || json === "{}" || json === '""' || json === "null") return null;
    return toBase64Url(json);
  } catch {
    return null;
  }
}

export function decodeShareParam<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(fromBase64Url(raw)) as T;
  } catch {
    return null;
  }
}
