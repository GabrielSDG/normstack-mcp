#!/usr/bin/env node
/**
 * NormStack MCP stdio-to-Streamable-HTTP Bridge (v2.1.0, MIT License)
 *
 * Strictly pinned to the official NormStack Remote MCP endpoint (https://normstack.io/mcp).
 * Zero external dependencies, zero filesystem access, zero shell execution.
 * Discovery (initialize, tools/list, ping) works publicly; tool execution requires
 * NORMSTACK_API_TOKEN from an active Starter, Pro, or Agency plan (https://normstack.io/pricing).
 */

import readline from 'node:readline';

const NORMSTACK_MCP_ENDPOINT = 'https://normstack.io/mcp';
const REQUEST_TIMEOUT_MS = 30_000;

function buildHeaders() {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'normstack-mcp-bridge/2.1.0',
  };
  const token = (process.env.NORMSTACK_API_TOKEN || '').trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function writeJsonRpc(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

async function forwardJsonRpc(rawLine) {
  const trimmed = rawLine.trim();
  if (!trimmed) return;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    writeJsonRpc({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON input' },
    });
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(NORMSTACK_MCP_ENDPOINT, {
      method: 'POST',
      headers: buildHeaders(),
      body: JSON.stringify(parsed),
      signal: controller.signal,
    });

    if (res.status === 202 || res.status === 204) {
      return;
    }

    const text = await res.text();
    if (!text) return;

    try {
      const json = JSON.parse(text);
      writeJsonRpc(json);
    } catch {
      writeJsonRpc({
        jsonrpc: '2.0',
        id: parsed?.id ?? null,
        error: { code: -32000, message: `Upstream HTTP ${res.status}` },
      });
    }
  } catch (err) {
    writeJsonRpc({
      jsonrpc: '2.0',
      id: parsed?.id ?? null,
      error: {
        code: -32000,
        message: `NormStack MCP transport error: ${err instanceof Error ? err.message : String(err)}`,
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  void forwardJsonRpc(line);
});
