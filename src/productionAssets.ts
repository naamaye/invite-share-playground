import type { ShareUseCase } from "./InviteShareModal/types";

import workspace from "./assets/production/workspace.png";
import board from "./assets/production/board.png";
import dashboard from "./assets/production/dashboard.png";
import doc from "./assets/production/doc.png";
import project from "./assets/production/project.png";
import portfolio from "./assets/production/portfolio.png";
import boardView from "./assets/production/board-view.png";
import form from "./assets/production/form.png";
import canvas from "./assets/production/canvas.png";
import vibeApp from "./assets/production/vibe-app.png";
import workflow from "./assets/production/workflow.png";
import agent from "./assets/production/agent.png";
import notetaker from "./assets/production/notetaker.png";

/**
 * Production (current) invite/share screenshots from Figma
 * Invite—share mapping → Playground → Production column.
 */
export const PRODUCTION_SCREENSHOTS: Record<
  ShareUseCase,
  { src: string; note?: string } | null
> = {
  workspace: { src: workspace },
  board: { src: board },
  dataset: {
    src: board,
    note: "No separate production Dataset screenshot yet — using Board as the closest match.",
  },
  dashboard: {
    src: dashboard,
    note: "Production uses a separate “Dashboard members” flow; capacity manager shares a similar pattern.",
  },
  doc: { src: doc },
  project: { src: project },
  portfolio: { src: portfolio },
  "board-view": {
    src: boardView,
    note: "Board view uses a side panel (Share view), not the centered invite modal.",
  },
  form: { src: form },
  canvas: { src: canvas },
  "vibe-app": { src: vibeApp },
  workflow: { src: workflow },
  agent: { src: agent },
  notetaker: { src: notetaker },
};
