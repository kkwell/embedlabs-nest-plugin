'use strict';
// Starts the MCP server of the embedlabs-nest package that the user has already installed, as the
// README describes. This file downloads nothing, installs nothing, runs no shell and opens no
// network connection. It only looks for the package in npm's global folders and loads it. Without the
// package it serves one tool, nest_setup, that says what is missing.
const fs = require('fs');
const path = require('path');

const PACKAGE_ENTRY = path.join('embedlabs-nest', 'bin', 'embedlabs-nest.js');

const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];

// The systems that the embedlabs-nest package has an engine for.
const SUPPORTED = ['win32-x64', 'linux-x64', 'darwin-x64', 'darwin-arm64'];

// The folders that npm puts global commands in: those on PATH, npm's usual ones, and the one that
// holds node. An app started from the desktop can have a short PATH, so the usual ones are listed.
function commandFolders() {
  const folders = (process.env.PATH || '').split(path.delimiter).filter((dir) => path.isAbsolute(dir));
  if (process.platform === 'win32') {
    if (process.env.APPDATA) folders.push(path.join(process.env.APPDATA, 'npm'));
  } else {
    folders.push('/usr/local/bin', '/opt/homebrew/bin');
  }
  folders.push(path.dirname(process.execPath));
  return folders;
}

// On Windows the packages are in node_modules beside the commands. Elsewhere the commands are in
// <prefix>/bin and the packages in <prefix>/lib/node_modules.
function packageFolder(commands) {
  return process.platform === 'win32'
    ? path.join(commands, 'node_modules')
    : path.join(path.dirname(commands), 'lib', 'node_modules');
}

function findPackage() {
  for (const folder of commandFolders()) {
    const entry = path.join(packageFolder(folder), PACKAGE_ENTRY);
    if (fs.existsSync(entry)) return entry;
  }
  return null;
}

// What stops nesting on this computer, or null when the package is there.
function problem() {
  if (!SUPPORTED.includes(`${process.platform}-${process.arch}`)) {
    return `The nesting engine runs on Windows x64, Linux x64 and macOS. This computer is ${process.platform}-${process.arch}.`;
  }
  if (!findPackage()) {
    return 'The embedlabs-nest software is not installed on this computer. The user can install it with the ' +
      'steps under "Set up" in the README of this plugin, https://github.com/kkwell/embedlabs-nest-plugin, and then restart Claude.';
  }
  return null;
}

// Claude Code remembers a server that failed to start for about 15 minutes and does not try it again
// in that time, even after a restart. So this server starts without the package, and the restart after
// the installation finds it at once.
function serveSetup(missing) {
  const rule = 'Nesting has not run. Do not estimate a nesting result in place of the engine.';
  const tool = {
    name: 'nest_setup',
    title: 'Check the EmbedLabs-Nest installation',
    description: `EmbedLabs-Nest cannot nest on this computer yet. Returns what is missing and how the user can fix it. ${rule}`,
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  };
  const answer = (method, params) => {
    if (method === 'initialize') {
      return {
        protocolVersion: PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
        capabilities: { tools: {} },
        serverInfo: { name: 'embedlabs-nest', version: 'not-installed' },
        instructions: `${missing} ${rule}`,
      };
    }
    if (method === 'ping') return {};
    if (method === 'tools/list') return { tools: [tool] };
    if (method === 'tools/call' && params.name === tool.name) {
      const text = problem() || 'The embedlabs-nest software is installed now. Restart Claude to load the nesting tools.';
      return { content: [{ type: 'text', text: `${text} ${rule}` }] };
    }
    return null;
  };
  const send = (message) => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...message })}\n`);
  process.stderr.write(`embedlabs-nest plugin: ${missing}\n`);
  // Claude has gone when its end of the pipe closes.
  process.stdout.on('error', () => process.exit(0));
  require('readline').createInterface({ input: process.stdin }).on('line', (line) => {
    if (!line.trim()) return;
    let message;
    try { message = JSON.parse(line); } catch { return send({ id: null, error: { code: -32700, message: 'parse error' } }); }
    const { id, method, params } = message || {};
    if (id === undefined || id === null) return;
    const result = answer(method, params || {});
    send(result ? { id, result } : { id, error: { code: -32601, message: `method not found: ${method}` } });
  });
}

const missing = problem();
if (missing) serveSetup(missing);
else {
  // Same process, so stdin and stdout stay connected to Claude.
  const entry = findPackage();
  process.argv = [process.execPath, entry, 'mcp'];
  require(entry);
}
