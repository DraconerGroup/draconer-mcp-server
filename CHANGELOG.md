# Changelog

All notable changes to `draconer-mcp-server` are documented in this file.

## [1.5.1] - 2026-12-21
### Changed
- Synced catalog metadata to **27,000+ total studio designs** (`24,100+` clean indexed SKUs), `1,152` programmatic gift hubs (`891` active), `225` editorial/static pages, `25` CC-BY-4.0 open benchmark datasets, `70` product pillar shards, and dynamic `Pages 1..N` full-catalog pagination.
- Updated benchmark starter pricing in docs to live Dec 2026 catalog pricing (`$18.99` ornaments / `$15.19` at 4+ -20%, `$25.45` coffee mugs, `$31.45` acrylic plaques & tumblers).
- Added GitHub Actions CI smoke verification (`node --check src/index.mjs` + `--version` + `--help`).

## [1.5.0] - 2026-12-17
### Added
- Initial public release of the zero-dependency STDIO-to-Streamable-HTTP MCP bridge (`draconer-mcp-server`) connecting Claude Desktop, Claude Code, Cursor, VS Code, Cline, and Windsurf to `https://draconer.com/api/ucp/mcp` (18 read-only tools, 8 prompts, 6 URI templates, 0 auth required).
- Non-root Alpine `Dockerfile` and `glama.json` for Glama container inspection.
