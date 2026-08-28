# VidNotes for Grok Bot

This Cursor plugin connects Cursor and Grok Bot to the hosted VidNotes MCP server. It provides video transcription, summaries, chapters, study outputs, questions about a source, comparisons, saved notes, usage checks, and job polling through the VidNotes MCP tools.

The package follows the official [Cursor plugin template](https://github.com/cursor/plugin-template) and uses the Cursor plugin manifest at `.cursor-plugin/plugin.json`.

## Setup

1. Create or sign in to a VidNotes account at [vidnotes.app](https://vidnotes.app).
2. Create an account-scoped VidNotes platform key with the `vnp_` prefix through the VidNotes account flow. The key is shown once. Store it in a password manager or the secure plugin configuration, not in a repository or chat.
3. Install this plugin from its public repository in Cursor, then open the plugin configuration and set `VIDNOTES_API_KEY` to that key. For Grok Bot, use the equivalent secure connector-variable configuration.
4. Ask the agent to call `vidnotes_doctor` with `noApi: true` to check local connector configuration. A live API check requires a configured key.

The connector sends the key only as an HTTPS `Authorization: Bearer` header to `https://mcp.vidnotes.app/mcp`. `mcp.json` contains a variable placeholder, never a key value.

## What the server can do

- Transcribe and summarize a public YouTube URL, a VidNotes project, or supplied transcript text.
- Generate chapters, study guides, FAQs, glossaries, timelines, structured notes, action items, flashcards, and quizzes.
- Ask questions about one source and compare two to ten sources.
- Create and search account-scoped notes.
- Start and monitor playlist transcription jobs when the account has the required Notes Pro entitlement.
- Check usage and poll asynchronous jobs.

For long videos, use asynchronous jobs and poll them rather than extending a request timeout. For playlists, list the entries first and get confirmation before starting a transcription job.

## Permissions and privacy

This plugin has one user-configurable secret, `VIDNOTES_API_KEY`. It does not request local file, shell, browser, repository, email, calendar, or cookie access. It does not include `VIDNOTES_AUTH_TOKEN`, production credentials, or any other secret.

When a user asks for processing, the selected URL or transcript is sent to VidNotes over HTTPS. VidNotes returns the requested transcript or analysis to the connected agent. The agent may include that result in its conversation context. Account-scoped operations, saved notes, quotas, and Notes Pro checks remain subject to the VidNotes account and server controls.

Rotate or revoke the key through the VidNotes account controls if it is exposed. Do not paste it into issues, pull requests, logs, screenshots, prompts, or source files.

## Interim installation before marketplace review

Marketplace review is manual. Until this plugin is approved, use the repository as a custom connector or local plugin in Cursor/Grok Bot and configure `VIDNOTES_API_KEY` through the product's secure connector settings. The [Cursor plugin marketplace](https://cursor.com/marketplace) and [cursor.directory](https://cursor.directory) are separate catalogs. This repository is submitted to the Cursor marketplace only; it is not a cursor.directory submission.

## Development and validation

From the repository root:

```bash
node scripts/validate-template.mjs
node scripts/validate-plugin.mjs
```

The first command validates the official template marketplace structure. The second checks the plugin manifest, variable references, HTTPS endpoint, required documentation, and obvious secret material. Neither command contacts the VidNotes API or needs credentials.

## Source references

- [Cursor plugins reference](https://cursor.com/docs/reference/plugins)
- [Official Cursor plugin template](https://github.com/cursor/plugin-template)
- [VidNotes hosted MCP documentation](https://github.com/Karniej/VidNotes/blob/docs/hosted-mcp-default/packages/mcp-server/README.md)
- [VidNotes](https://vidnotes.app)

## License

MIT. See [LICENSE](LICENSE).
