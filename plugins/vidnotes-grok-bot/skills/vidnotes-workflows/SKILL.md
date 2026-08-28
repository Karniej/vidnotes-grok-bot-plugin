---
name: vidnotes-workflows
description: Use VidNotes MCP tools for video transcripts, summaries, study outputs, comparisons, and saved notes.
---

# VidNotes workflows

Use the VidNotes MCP server when the user wants to work with a public YouTube URL, a VidNotes project, or transcript text.

## Source handling

- Pass exactly one source to analysis tools: `url`, `projectId`, or `transcriptText`.
- Keep source URLs and project IDs unchanged. Do not invent a project ID.
- For long videos, prefer `asyncJob: true`, then poll with `vidnotes_get_job`.
- Use `vidnotes_get_usage` before batch or long-running work.

## Output selection

- Use `vidnotes_summarize_video` for a concise, standard, or detailed summary.
- Use the learning tools for study guides, FAQs, glossaries, timelines, structured notes, action items, flashcards, and quizzes.
- Use `vidnotes_compare_videos` for two to ten sources and report shared topics, overlap, and unique angles.
- Use `vidnotes_create_note` only when the user asks to save a completed analysis.

## Playlist guardrail

Before starting playlist transcription, call `vidnotes_list_playlist` page by page. Report accessible and unavailable entries, known duration, and estimated credits. Ask for explicit confirmation before `vidnotes_start_playlist_transcription`. Never silently treat a playlist as a single video when Notes Pro is required.

## Privacy and failures

Tell the user when a source is sent to VidNotes for processing. Surface structured MCP errors, including quota and entitlement errors, instead of retrying indefinitely or bypassing account controls. Never request, print, or store the user's API key in chat, files, commits, or tool output.
