# trayzero-web

Read-only web viewer for the newest Trayzero data export. Built with React, TypeScript, Vite+, TanStack Router, and Material UI.

## Usage

```sh
pnpm install
pnpm dev
```

Put one or more Trayzero backup JSON files in `data/`, then open the dev server URL. The newest export is loaded automatically.

## Data

The `trayzeroData` plugin in `vite.config.ts` exposes `virtual:trayzero-data`:

- scans `data/*.json` and picks the file with the newest timestamp in its name,
- embeds that json into the bundle at dev-server start and at build time,
- watches `data/` during development and reloads the page when a newer export lands.

Nothing is copied or written to `data/`, and the app never edits item, project, or context records. The export that is loaded is shown on the overview and in the sidebar footer.

## Routes

| Route            | View                                                 |
| ---------------- | ---------------------------------------------------- |
| `/`              | overview, data source, due soon, recently completed  |
| `/inbox`         | captured items                                       |
| `/next`          | next actions grouped by context                      |
| `/projects`      | project list; `/projects/$projectId` for one project |
| `/calendar`      | dated items grouped by day                           |
| `/done`          | completed items, newest first                        |
| `/items/$itemId` | every field stored for an item                       |
| `/search?q=`     | search across titles, notes, projects, and contexts  |

## Scripts

```sh
pnpm dev      # dev server with data watching
pnpm build    # type-check, then build
pnpm preview  # serve the built app
pnpm lint     # oxlint via vite-plus
```
