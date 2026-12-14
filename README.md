# Invite / Share playground

Standalone (non-Storybook) duplicate of the Invite / Share modal playground for easy sharing.

The Storybook version still lives in `vibe-internal/packages/monday-ui-components`.

## Local

```bash
yarn
yarn dev
```

Opens at http://localhost:5175

## Share with monday

Live playground (public):

**https://naamaye.github.io/invite-share-playground/**

The URL query string updates as you change use case / variants, so you can copy the browser URL to share a specific setup.

## Compare view

Use the **View → Compare** control to see the production invite/share (from Figma) side by side with the new design for the selected use case. Production screenshots live in `src/assets/production/` and are mapped in `src/productionAssets.ts`.

## Build

```bash
yarn build
yarn preview
```
