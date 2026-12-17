# Security Policy

## Architecture & Read-Only Safety

`draconer-mcp-server` is a zero-dependency, strictly read-only Model Context Protocol (MCP) STDIO bridge forwarding JSON-RPC 2.0 requests exclusively to Draconer's official HTTPS endpoint (`https://draconer.com/api/ucp/mcp`).

- **Zero authentication / zero credentials:** No API keys, OAuth tokens, payment instruments, or personal data are requested or stored.
- **Strictly read-only tools:** All 18 MCP tools carry `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, and `openWorldHint: false`. Checkout and personalization preview occur only when a human user opens a `https://draconer.com/products/...` handoff URL in their browser.
- **Zero external dependencies:** Uses only built-in Node.js 18+ `fetch` and `node:readline`, running as non-root `USER node` inside Docker.

## Reporting a Vulnerability

Please report security issues to **contact@draconer.com** (Draconer LLC, Denver, CO). We acknowledge reports within 24 hours.
