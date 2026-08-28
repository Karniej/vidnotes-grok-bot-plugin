#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const pluginDir = path.join(root, "plugins", "vidnotes-grok-bot");
const failures = [];

async function readJson(relativePath) {
  try {
    return JSON.parse(await readFile(path.join(root, relativePath), "utf8"));
  } catch (error) {
    failures.push(`${relativePath}: ${error.message}`);
    return null;
  }
}

async function readText(relativePath) {
  try {
    return await readFile(path.join(root, relativePath), "utf8");
  } catch (error) {
    failures.push(`${relativePath}: ${error.message}`);
    return "";
  }
}

const marketplace = await readJson(".cursor-plugin/marketplace.json");
const manifest = await readJson("plugins/vidnotes-grok-bot/.cursor-plugin/plugin.json");
const mcp = await readJson("plugins/vidnotes-grok-bot/mcp.json");

if (marketplace) {
  if (marketplace.plugins?.length !== 1) failures.push("marketplace must contain exactly one plugin");
  if (marketplace.plugins?.[0]?.source !== "./plugins/vidnotes-grok-bot") failures.push("marketplace source is incorrect");
}

if (manifest) {
  if (manifest.name !== "vidnotes-grok-bot") failures.push("plugin name is incorrect");
  const schema = manifest.variables;
  if (schema?.type !== "object") failures.push("variables schema must be an object schema");
  if (!schema?.properties?.VIDNOTES_API_KEY) failures.push("VIDNOTES_API_KEY is not declared");
  if (!schema?.required?.includes("VIDNOTES_API_KEY")) failures.push("VIDNOTES_API_KEY must be required");
  if (manifest.repository !== "https://github.com/Karniej/vidnotes-grok-bot-plugin") failures.push("repository URL is incorrect");
}

if (mcp) {
  const server = mcp.mcpServers?.vidnotes;
  if (!server || server.type !== "http") failures.push("vidnotes MCP server must use HTTP transport");
  if (server?.url !== "https://mcp.vidnotes.app/mcp") failures.push("vidnotes MCP endpoint is incorrect");
  if (server?.headers?.Authorization !== "Bearer ${VIDNOTES_API_KEY}") failures.push("Authorization must use the declared variable");
}

const requiredFiles = [
  "plugins/vidnotes-grok-bot/README.md",
  "plugins/vidnotes-grok-bot/SECURITY.md",
  "plugins/vidnotes-grok-bot/CHANGELOG.md",
  "plugins/vidnotes-grok-bot/LICENSE",
  "plugins/vidnotes-grok-bot/assets/logo.svg",
  "plugins/vidnotes-grok-bot/skills/vidnotes-workflows/SKILL.md",
];
for (const relativePath of requiredFiles) await readText(relativePath);

const allText = await Promise.all([
  readText(".cursor-plugin/marketplace.json"),
  readText("plugins/vidnotes-grok-bot/.cursor-plugin/plugin.json"),
  readText("plugins/vidnotes-grok-bot/mcp.json"),
]);
const secretPattern = /(gh[pousr]_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|xox[baprs]-[A-Za-z0-9-]{20,}|AIza[0-9A-Za-z_-]{20,}|Bearer\s+(?!\$\{)[A-Za-z0-9._~-]{12,})/;
if (allText.some((text) => secretPattern.test(text))) failures.push("manifest/config contains possible credential material");

if (failures.length) {
  console.error("Plugin validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Plugin validation passed.");
console.log(`- endpoint: https://mcp.vidnotes.app/mcp`);
console.log(`- variable: VIDNOTES_API_KEY (placeholder only)`);
console.log(`- required docs: ${requiredFiles.length}`);
