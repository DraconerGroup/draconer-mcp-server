import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const entryPath = path.join(rootDir, "src", "index.mjs");
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
const srv = JSON.parse(fs.readFileSync(path.join(rootDir, "server.json"), "utf8"));

test("CLI --version matches package.json and server.json", () => {
  const out = execFileSync(process.execPath, [entryPath, "--version"], { encoding: "utf8" }).trim();
  assert.equal(out, `draconer-mcp-server ${pkg.version}`);
  assert.equal(srv.version, pkg.version);
  assert.equal(srv.packages[0].version, pkg.version);
});

test("CLI --help documents env vars and default remote endpoint", () => {
  const out = execFileSync(process.execPath, [entryPath, "--help"], { encoding: "utf8" });
  assert.match(out, /DRACONER_MCP_URL/);
  assert.match(out, /DRACONER_AGENT_SOURCE/);
  assert.match(out, /DRACONER_MCP_TIMEOUT_MS/);
  assert.match(out, /https:\/\/draconer\.com\/api\/ucp\/mcp/);
});

test("package has zero runtime dependencies and valid mcpName", () => {
  assert.deepEqual(pkg.dependencies, {});
  assert.equal(pkg.mcpName, "com.draconer/ucp-mcp");
});

test("Dockerfile runs as non-root node user", () => {
  const dockerfile = fs.readFileSync(path.join(rootDir, "Dockerfile"), "utf8");
  assert.match(dockerfile, /^\s*USER\s+node\s*$/m);
  assert.match(dockerfile, /org\.opencontainers\.image\.source/);
});
