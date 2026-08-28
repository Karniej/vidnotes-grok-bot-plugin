# Security and privacy

## Credential handling

The plugin declares only `VIDNOTES_API_KEY`. Cursor or Grok Bot substitutes the value at runtime. The repository, manifest, and `mcp.json` contain only `${VIDNOTES_API_KEY}`.

Use an account-scoped VidNotes platform key with the `vnp_` prefix. Never commit a real key, paste one into a prompt, or include one in issue comments, logs, screenshots, or test fixtures. If a key is exposed, revoke it and create a replacement in VidNotes.

## Network behavior

The MCP connection uses HTTPS at `https://mcp.vidnotes.app/mcp` and sends the key in the `Authorization: Bearer` header. Source URLs or transcript text are sent to VidNotes only when the user invokes a VidNotes tool. The plugin has no local shell, filesystem, browser, cookie, email, or repository permissions.

## Reporting

Report plugin or documentation issues at [github.com/Karniej/vidnotes-grok-bot-plugin/issues](https://github.com/Karniej/vidnotes-grok-bot-plugin/issues). Do not include credentials or private transcript content in a report. For account or data requests, contact [Silpho support](mailto:contact@silpho.com).
