# myMemos

myMemos is a lightweight memo and daily capture plugin for Obsidian. It is
based on the Obsidian-L-Memos codebase and uses Obsidian Daily Notes as the
local-first storage layer.

## Development Status

This project is under active secondary development. The first goal is to make
it compatible with current Obsidian 1.13.x, then add project-based memo
workflows and optional AI-assisted organization.

## Repository

https://github.com/LiuMaoDou/myMemos

## How It Works

- Memos are stored in Obsidian Daily Notes.
- New memos are inserted below the configured heading, `# Journal` by default.
- Query and delete helper files live beside the daily notes.
- The plugin keeps the existing local-first architecture from Obsidian-L-Memos.

## Manual Installation

After building the plugin, copy these files into
`{{obsidian_vault}}/.obsidian/plugins/mymemos`:

- `main.js`
- `manifest.json`
- `styles.css`

Then enable `myMemos` from Obsidian community plugins.

## License

This project keeps the original MIT license notice. The fork modifies the plugin
identity and development roadmap while preserving license requirements.
