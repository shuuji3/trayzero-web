# trayzero-web

Read-only web viewer for the newest Trayzero backup JSON data. Created just for an experiment. Built with React, TypeScript, Vite+, TanStack Router, and Material UI.

## Screenshots

<img width="1897" height="848" alt="screenshot of overview page" src="https://github.com/user-attachments/assets/99415e91-c908-42ee-aca4-ee3c8cab2126" />
<img width="1480" height="488" alt="screenshot of projects page" src="https://github.com/user-attachments/assets/cab4edce-5dd2-4135-966b-f94151de332d" />
<img width="1891" height="579" alt="screenshot of schedule page" src="https://github.com/user-attachments/assets/0550af0c-aba2-4cd9-8155-075659f76fba" />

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

Nothing is copied or written to `data/`, and the app never edits item, project, or context records. The export that is loaded is shown on the overview and in the sidebar footer. An export loaded in the browser takes precedence over the bundled one.

## Loading another export

A json export can also be loaded in the browser:

- **Load JSON** in the desktop header, or the upload icon in the mobile app bar, opens a file picker.
- Dropping a `.json` file anywhere on the page loads it.

The file must be a Trayzero export with the same shape as the files in `data/` and no larger than 20 MB. It is kept in `localStorage`, so it survives reloads until **Use bundled export** is pressed in the overview data source card. Invalid files show an error and leave the current data in place. Loading an export never writes to `data/` or to Trayzero.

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
