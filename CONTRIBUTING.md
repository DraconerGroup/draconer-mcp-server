# Contributing to `draconer-mcp-server`

Thank you for your interest in improving the official zero-dependency MCP STDIO bridge for Draconer Personalized Gifts!

## Local Development

Requires **Node.js 18+** (zero external npm dependencies):

```bash
node --check src/index.mjs
npm test
npm pack --dry-run
```

## Guidelines

- Keep the bridge strictly zero-dependency (`dependencies: {}`) and read-only.
- Never log PII or secrets to stdout (use `stderr` for diagnostics; `stdout` is reserved exclusively for JSON-RPC 2.0 frames).
- Update `CHANGELOG.md`, `package.json`, `server.json`, and `src/index.mjs` together when bumping versions.
- For security issues, please follow [SECURITY.md](SECURITY.md) instead of opening a public issue.
