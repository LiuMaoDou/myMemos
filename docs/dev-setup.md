# Development Setup

## Legacy Baseline

This baseline records the dependency state used to restore the migrated
Obsidian-L-Memos build before upgrading the plugin identity or Obsidian API.

- Node.js: v25.6.1
- npm: 11.9.0
- obsidian: 0.16.3
- obsidian-daily-notes-interface: 0.9.4
- react: 17.0.2
- react-dom: 17.0.2
- react-popper: 2.3.0
- typescript: 4.9.5
- vite: 3.2.11

## npm Migration Notes

- The source project included `yarn.lock`, but Yarn/Corepack is not available in
  the current local environment.
- The old lockfile referenced expired `registry.npm.taobao.org` and
  `registry.nlark.com` tarball URLs, so the project now uses npm with
  `package-lock.json`.
- `.npmrc` sets `legacy-peer-deps=true` because the legacy Vite/SVGR dependency
  tree has peer dependency ranges that modern npm rejects strictly.
- `obsidian-daily-notes-interface` is pinned to `0.9.4` for this phase because
  `0.9.5` requires `obsidian >= 1.0.0`, while the legacy baseline uses
  `obsidian@0.16.3`.

## Baseline Verification

```bash
npm install
npm run build
```
