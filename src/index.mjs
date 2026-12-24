#!/usr/bin/env node
/**
 * Draconer Personalized Gifts — Official Zero-Dependency MCP STDIO Bridge
 *
 * Forwards newline-delimited JSON-RPC 2.0 messages from local MCP clients
 * (Claude Desktop, Claude Code, Cursor, VS Code, Cline, Windsurf, Glama Inspector)
 * over STDIO to Draconer's live read-only Streamable HTTP MCP server:
 *   https://draconer.com/api/ucp/mcp
 *
 * Runtime: Node.js 18+ (built-in global `fetch`, zero external npm dependencies).
 */

import readline from "node:readline";

const PKG_VERSION = "1.5.3";
const args = process.argv.slice(2);

if (args.includes("--version") || args.includes("-v")) {
  process.stdout.write(`draconer-mcp-server ${PKG_VERSION}\n`);
  process.exit(0);
}

if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(
    [
      `draconer-mcp-server v${PKG_VERSION}`,
      "Official zero-dependency MCP STDIO-to-Streamable-HTTP bridge for Draconer Personalized Gifts.",
      "",
      "Usage:",
      "  npx -y github:DraconerGroup/draconer-mcp-server",
      "",
      "Environment Variables:",
      "  DRACONER_MCP_URL         Remote MCP endpoint (default: https://draconer.com/api/ucp/mcp)",
      "  DRACONER_AGENT_SOURCE    Optional attribution override (claude, chatgpt, copilot, perplexity, grok)",
      "  DRACONER_MCP_TIMEOUT_MS  Per-request timeout in ms (default: 25000)",
      "",
      "Docs: https://github.com/DraconerGroup/draconer-mcp-server",
    ].join("\n") + "\n"
  );
  process.exit(0);
}

const MCP_ENDPOINT =
  (process.env.DRACONER_MCP_URL || "https://draconer.com/api/ucp/mcp").trim();
const EXPLICIT_AGENT_SOURCE = (process.env.DRACONER_AGENT_SOURCE || "").trim();
let agentSource = EXPLICIT_AGENT_SOURCE || "claude";
const USER_AGENT =
  (process.env.DRACONER_MCP_UA || `MCP-Stdio-Bridge/${PKG_VERSION} (draconer-mcp-server)`).trim();
const REQUEST_TIMEOUT_MS = Number(process.env.DRACONER_MCP_TIMEOUT_MS || 25000);

let mcpSessionId = "";
let negotiatedProtocolVersion = "2025-11-25";

function writeStdoutMessage(obj) {
  if (process.stdout.destroyed || !process.stdout.writable) return;
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

process.stdout.on("error", (err) => {
  if (err && err.code === "EPIPE") {
    process.exit(0);
  }
});

const activeControllers = new Set();
const RETRYABLE_HTTP = new Set([502, 503, 504, 522]);
const LOCAL_FAST_ACK_NOTIFS = new Set([
  "notifications/initialized",
  "notifications/cancelled",
  "notifications/roots/list_changed",
]);

function logStderr(msg) {
  process.stderr.write(`[draconer-mcp-server] ${msg}\n`);
}

function inferAgentSourceFromClientName(clientName) {
  const cname = String(clientName || "").toLowerCase();
  if (!cname) return "claude";
  if (/chatgpt|openai/.test(cname)) return "chatgpt";
  if (/copilot|bing|microsoft/.test(cname)) return "copilot";
  if (/perplexity|comet/.test(cname)) return "perplexity";
  if (/grok|xai/.test(cname)) return "grok";
  return "claude";
}

/**
 * Parse either `application/json` or `text/event-stream` (SSE) MCP Streamable HTTP response body.
 */
function extractJsonRpcPayloads(rawText, contentType) {
  const trimmed = (rawText || "").trim();
  if (!trimmed) {
    return [];
  }

  const ct = (contentType || "").toLowerCase();
  if (ct.includes("text/event-stream") || trimmed.startsWith("event:") || trimmed.startsWith("data:")) {
    const payloads = [];
    let dataLines = [];

    const flushEvent = () => {
      if (dataLines.length === 0) return;
      const joined = dataLines.join("\n").trim();
      dataLines = [];
      if (!joined || joined === "[DONE]") return;
      try {
        const parsed = JSON.parse(joined);
        if (Array.isArray(parsed)) {
          for (const item of parsed) payloads.push(item);
        } else if (parsed && typeof parsed === "object") {
          payloads.push(parsed);
        }
      } catch (err) {
        logStderr(`Skipping non-JSON SSE data chunk: ${err.message}`);
      }
    };

    for (const rawLine of trimmed.split(/\r?\n/)) {
      if (rawLine === "") {
        flushEvent();
      } else if (rawLine.startsWith("data:")) {
        dataLines.push(rawLine.slice(5).trimStart());
      }
    }
    flushEvent();
    return payloads;
  }

  const parsed = JSON.parse(trimmed);
  return Array.isArray(parsed) ? parsed : [parsed];
}

async function forwardJsonRpc(message) {
  const hasId = Object.prototype.hasOwnProperty.call(message, "id") && message.id !== undefined;

  if (!hasId && typeof message.method === "string" && LOCAL_FAST_ACK_NOTIFS.has(message.method)) {
    return;
  }

  if (message.method === "initialize" && message.params && typeof message.params === "object") {
    if (typeof message.params.protocolVersion === "string") {
      negotiatedProtocolVersion = message.params.protocolVersion;
    }
    if (!EXPLICIT_AGENT_SOURCE && message.params.clientInfo && typeof message.params.clientInfo.name === "string") {
      agentSource = inferAgentSourceFromClientName(message.params.clientInfo.name);
    }
  }

  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "User-Agent": USER_AGENT,
    "X-Drv-Agent-Source": agentSource,
    "MCP-Protocol-Version": negotiatedProtocolVersion,
  };
  if (mcpSessionId) {
    headers["Mcp-Session-Id"] = mcpSessionId;
  }

  const maxAttempts = hasId ? 2 : 1;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    activeControllers.add(controller);
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(MCP_ENDPOINT, {
        method: "POST",
        headers,
        body: JSON.stringify(message),
        signal: controller.signal,
      });

      const returnedSessionId = response.headers.get("mcp-session-id");
      if (returnedSessionId) {
        mcpSessionId = returnedSessionId.trim();
      }

      const contentType = response.headers.get("content-type") || "";
      const rawBody = await response.text();

      if (response.status === 202 || response.status === 204 || (!rawBody.trim() && !hasId)) {
        return;
      }

      if (!response.ok) {
        if (attempt < maxAttempts && RETRYABLE_HTTP.has(response.status)) {
          await new Promise((r) => setTimeout(r, 400));
          continue;
        }
        if (hasId) {
          writeStdoutMessage({
            jsonrpc: "2.0",
            id: message.id,
            error: {
              code: -32000,
              message: `Upstream MCP HTTP ${response.status}: ${rawBody.slice(0, 300)}`,
            },
          });
        } else {
          logStderr(`Upstream notification HTTP ${response.status}: ${rawBody.slice(0, 200)}`);
        }
        return;
      }

      const payloads = extractJsonRpcPayloads(rawBody, contentType);
      for (const payload of payloads) {
        if (
          payload &&
          payload.result &&
          typeof payload.result.protocolVersion === "string"
        ) {
          negotiatedProtocolVersion = payload.result.protocolVersion;
        }
        writeStdoutMessage(payload);
      }
      return;
    } catch (err) {
      if (attempt < maxAttempts && (!err || err.name !== "AbortError")) {
        await new Promise((r) => setTimeout(r, 400));
        continue;
      }
      const errMsg = err && err.name === "AbortError"
        ? `Upstream MCP request timed out after ${REQUEST_TIMEOUT_MS}ms`
        : `Upstream MCP fetch error: ${err && err.message ? err.message : String(err)}`;
      logStderr(errMsg);
      if (hasId) {
        writeStdoutMessage({
          jsonrpc: "2.0",
          id: message.id,
          error: {
            code: -32000,
            message: errMsg,
          },
        });
      }
      return;
    } finally {
      clearTimeout(timer);
      activeControllers.delete(controller);
    }
  }
}

// Serialize stdin message handling in order while keeping event loop responsive.
let chain = Promise.resolve();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", (line) => {
  const trimmed = line.replace(/^\uFEFF/, "").trim();
  if (!trimmed) return;
  if (/^content-(?:length|type)\s*:/i.test(trimmed)) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    logStderr(`Invalid JSON-RPC line on stdin: ${err.message}`);
    writeStdoutMessage({
      jsonrpc: "2.0",
      id: null,
      error: {
        code: -32700,
        message: "Parse error: invalid JSON on stdin",
      },
    });
    return;
  }

  const messages = Array.isArray(parsed) ? parsed : [parsed];
  for (const msg of messages) {
    chain = chain.then(() => forwardJsonRpc(msg));
  }
});

function shutdownGracefully() {
  for (const ctrl of activeControllers) {
    try { ctrl.abort(); } catch (_) {}
  }
  activeControllers.clear();
  rl.close();
}

rl.on("close", () => {
  chain.finally(() => {
    process.exitCode = 0;
  });
});

process.on("SIGINT", shutdownGracefully);
process.on("SIGTERM", shutdownGracefully);
