# Changelog

All notable changes to `draconer-mcp-server` are documented in this file.

## [Unreleased]
### Fixed
- Install steps now use this repository or the direct HTTP endpoint. The bridge is not published on npm.
- Catalog count is 24,000+ personalized gifts everywhere outside this changelog.

## [1.5.3] - 2026-12-22
### Added
- Non-root `USER node` Docker runtime with writable `/home/node/.npm` and OCI container labels for Glama Security Grade A.
- Automated `node:test` test suite (`test/bridge.test.mjs`), GitHub CodeQL workflow (`.github/workflows/codeql.yml`), Dependabot config (`.github/dependabot.yml`), `CONTRIBUTING.md`, `.github/ISSUE_TEMPLATE/bug_report.md`, and `package-lock.json`.
- `## Configuration` environment-variable reference table in `README.md`.
### Changed
- Synced docs and manifests with Draconer's live `v1.5.3` Streamable HTTP MCP server (`18` tools, `12` prompts, `30` resources, `8` URI templates, `completion/complete` autocomplete, and `24,400+` clean indexed SKUs from `27,000+` studio designs).

## [1.5.2] - 2026-12-22
### Changed
- Hardened STDIO bridge (`src/index.mjs`) for Glama `mcp-proxy` & strict JSON-RPC hosts: added `EPIPE` exit guard, graceful `SIGINT`/`SIGTERM` `AbortController` teardown, zero-stall local fast-ack on `notifications/initialized`, silent `Content-Length:`/`Content-Type:` framing tolerance, and 1x fast retry on transient 5xx/network blips.
- Switched `Dockerfile` to `node:22-slim` with `CMD ["node", "src/index.mjs"]` for full Glama `mcp-proxy` deployability.
- Added `"mcpName": "com.draconer/ucp-mcp"` to `package.json` and trimmed `server.json` description to 98 chars (`<= 100` Official MCP Registry `2025-12-11` schema) with light/dark icons & repo ID.

## [1.5.1] - 2026-12-21
### Changed
- Synced catalog metadata to **27,000+ total studio designs** (`24,100+` clean indexed SKUs), `1,152` programmatic gift hubs (`891` active), `225` editorial/static pages, `25` CC-BY-4.0 open benchmark datasets, `70` product pillar shards, and dynamic `Pages 1..N` full-catalog pagination.
- Updated benchmark starter pricing in docs to live Dec 2026 catalog pricing (`$18.99` ornaments / `$15.19` at 4+ -20%, `$25.45` coffee mugs, `$31.45` acrylic plaques & tumblers).
- Added GitHub Actions CI smoke verification (`node --check src/index.mjs` + `--version` + `--help`).

## [1.5.0] - 2026-12-17
### Added
- Initial public release of the zero-dependency STDIO-to-Streamable-HTTP MCP bridge (`draconer-mcp-server`) connecting Claude Desktop, Claude Code, Cursor, VS Code, Cline, and Windsurf to `https://draconer.com/api/ucp/mcp` (18 read-only tools, 8 prompts, 6 URI templates, 0 auth required).
- Non-root Alpine `Dockerfile` and `glama.json` for Glama container inspection.
