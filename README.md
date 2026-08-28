# VidNotes Grok Bot plugin

A public, template-based Cursor plugin repository for the [VidNotes](https://vidnotes.app) hosted MCP server.

The plugin lives at `plugins/vidnotes-grok-bot/`. It connects Cursor and Grok Bot to VidNotes over HTTPS and keeps the API key in the host product's secure variable configuration.

## Repository layout

- `.cursor-plugin/marketplace.json`: single-entry marketplace manifest.
- `plugins/vidnotes-grok-bot/.cursor-plugin/plugin.json`: plugin manifest and variable schema.
- `plugins/vidnotes-grok-bot/mcp.json`: hosted HTTPS MCP connector.
- `plugins/vidnotes-grok-bot/skills/`: agent workflow guidance.
- `plugins/vidnotes-grok-bot/README.md`: setup, capabilities, and privacy details.
- `scripts/validate-template.mjs`: validation inherited from the official Cursor plugin template.
- `scripts/validate-plugin.mjs`: package-specific validation.

## Validate

```bash
node scripts/validate-template.mjs
node scripts/validate-plugin.mjs
```

No credentials are required for validation. Marketplace review is manual. Until approval, use the repository as a custom connector or local plugin. This submission targets the Cursor marketplace, not cursor.directory.

## Origin

This repository started from the official [Cursor plugin template](https://github.com/cursor/plugin-template), commit `46216072ac5750f782f95bb325b4d12b7c3ae9c9`.

## License

MIT. See [LICENSE](LICENSE).
