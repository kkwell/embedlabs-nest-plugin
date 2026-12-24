'use strict';
// Starts the MCP server of the embedlabs-nest npm package that the user has already installed
// with `npm install -g embedlabs-nest`. This file downloads nothing, runs no shell and opens no
// network connection. It only looks for the package in npm's global folders and loads it.
const fs = require('fs');
const path = require('path');

const PACKAGE_ENTRY = path.join('embedlabs-nest', 'bin', 'embedlabs-nest.js');

function fail(message) {
  // stdout is reserved for MCP messages, so problems are reported on stderr.
  process.stderr.write(`embedlabs-nest plugin: ${message}\n`);
  process.exit(1);
}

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

if (!SUPPORTED.includes(`${process.platform}-${process.arch}`)) {
  fail(`the nesting engine runs on Windows x64, Linux x64 and macOS (this computer is ${process.platform}-${process.arch}).`);
}

const entry = findPackage();
if (!entry) {
  fail('the embedlabs-nest package is not installed. Run "npm install -g embedlabs-nest" in a terminal, then restart Claude.');
}

// Same process, so stdin and stdout stay connected to Claude.
process.argv = [process.execPath, entry, 'mcp'];
require(entry);
