# Latest Obsidian Adaptation Notes

## Target

- Obsidian Desktop: 1.13.x
- Obsidian Mobile: 1.13.x
- Plugin minAppVersion: 1.13.1

## Dependency Upgrade

- obsidian: 1.13.1
- typescript: 6.0.3
- vite: 8.1.0
- @vitejs/plugin-react: 6.0.3
- vite-plugin-svgr: 5.2.0
- react: keep 17.0.2 for this phase
- react-dom: keep 17.0.2 for this phase

## Build Tooling Notes

- `obsidian` is now a dev dependency because it is used as the Obsidian plugin
  API type package and is externalized from the final bundle.
- The legacy `@honkhonk/vite-plugin-svgr` plugin was replaced with
  `vite-plugin-svgr` and configured to keep the existing `?component` SVG import
  suffix.
- Vite still outputs `main.js` and `styles.css` to the plugin root for manual
  Obsidian installation.

## Known Compatibility Notes

- Settings panel changed in Obsidian 1.13.x.
- Community plugins should prepare clearer setting names and descriptions.
- The myMemos settings tab is grouped into Basic Capture, Display and
  Behavior, Storage and Files, Advanced, Mobile, and Sharing sections.
- CodeMirror upgraded in Obsidian 1.13.x; this plugin does not directly extend
  CodeMirror in MVP.

## Current Verification

```bash
npm run build
```

Status: passes with Vite 8.1.0.

```bash
npx tsc --noEmit
```

Status: not clean yet. The current source still has legacy TypeScript issues,
including Dataview type drift, asset module declarations, nullable values,
global `app` references, and older Moment typing assumptions. These are tracked
as follow-up hardening work and are not required for the current Vite build.

## Manual Obsidian Verification

Pending local UI verification:

- Open Settings -> myMemos.
- Change User name to `myMemos Test`.
- Close and reopen Settings.
- Confirm the value persists and plugin `data.json` is updated.
