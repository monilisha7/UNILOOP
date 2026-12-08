# UNILOOP — VS Code Project

This is the React + TypeScript + Vite source project for UNILOOP, exported from Google AI Studio.

## Requirements
- Node.js LTS (includes npm)
- Internet connection for installing packages and loading externally hosted Google Fonts / demo product images

## Open in VS Code
1. Extract this ZIP into a new folder.
2. Open VS Code.
3. Select **File → Open Folder** and choose the extracted `UNILOOP` folder (the folder containing `package.json`).
4. Open **Terminal → New Terminal**.

## Install dependencies
In the VS Code terminal, run:

```powershell
npm.cmd install --legacy-peer-deps
```

The compatibility flag is included because the exported dependency tree may contain peer-version differences.

## Start the development server

```powershell
npm.cmd run dev
```

Open the local URL printed by Vite. This project's configured port is **3000**, normally:

http://localhost:3000/

Keep the terminal open while presenting the website. Press `Ctrl+C` in the terminal to stop the server.

## Production build check

```powershell
npm.cmd run build
```

## Project structure
- `src/` — React + TypeScript application source
- `src/components/` — shared UI components
- `src/pages/` — website pages
- `src/data/` — demo data and source data
- `src/index.css` — global styles
- `public/` — public assets and bundled static preview
- `index.html` — Vite HTML entry point
- `vite.config.ts` — Vite configuration
- `package.json` — dependencies and scripts

## Notes
- Start the project with `npm.cmd run dev`; do not open `index.html` directly.
- The VS Code Pack / source ZIP download buttons have been removed from the website interface for the teacher presentation.
- The source files remain in this ZIP for inspection in VS Code.
- This is a frontend prototype using demo/mock data in places; do not treat demo login, chat, or marketplace actions as a production backend.
- No private `.env` file or API key is included. `.env.example` is only a template.
